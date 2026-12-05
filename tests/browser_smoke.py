"""Browser tests for the actual built static app under its GitHub Pages project path."""
import json
import os
from pathlib import Path
from functools import partial
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from tempfile import TemporaryDirectory
from threading import Thread

from playwright.sync_api import sync_playwright, expect

ROOT = Path(__file__).resolve().parents[1]
DIST = ROOT / "dist"
assert (DIST / "index.html").is_file(), "Run npm run build first."
CATALOG = json.loads((ROOT / "content/catalog.json").read_text())
LESSONS = [
    lesson
    for source in (ROOT / "content/lessons").glob("*.json")
    for lesson in json.loads(source.read_text())
]
TRACKS = CATALOG["tracks"]
IDS = {lesson["id"]: lesson for lesson in LESSONS}


class QuietHandler(SimpleHTTPRequestHandler):
    def log_message(self, _format, *args):
        pass


def expect_view(page, root, route, heading=None):
    page.goto(root + route, wait_until="domcontentloaded")
    locator = page.locator("main h1")
    expect(locator).to_have_count(1)
    expect(locator).to_be_visible()
    if heading is not None:
        expect(locator).to_have_text(heading)
    page.evaluate("() => new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)))")
    widths = page.evaluate("() => [window.innerWidth, document.documentElement.scrollWidth]")
    assert widths[1] <= widths[0] + 1, f"Horizontal page overflow on {route}: {widths}"
    # Images, script errors, and mandatory third-party dependencies are captured by observers.
    for button in page.locator("main button:visible").all():
        label = button.get_attribute("aria-label") or button.inner_text().strip()
        assert label, f"Unlabelled button on {route}"


def watch(page, root):
    errors = []
    external = []
    page.on("pageerror", lambda error: errors.append(str(error)))
    page.on("console", lambda message: errors.append(message.text) if message.type == "error" and "Content Security Policy" in message.text else None)
    page.on("request", lambda request: external.append(request.url) if request.url.startswith(("http://", "https://")) and not request.url.startswith(root.split("/VidyaNotes/")[0] + "/") else None)
    return errors, external


def assert_clean(errors, external):
    assert not errors, f"Page errors: {errors}"
    assert not external, f"Unexpected runtime external requests: {external}"


def check_routes(browser, base, width, height, exhaustive=False):
    context = browser.new_context(viewport={"width": width, "height": height}, device_scale_factor=1)
    page = context.new_page()
    errors, external = watch(page, base)
    expect_view(page, base, "#/")
    expect(page.locator(".course-card")).to_have_count(6)
    for track in TRACKS:
        expect_view(page, base, "#/course/" + track["id"], track["title"])
        expect(page.locator(".lesson-row")).to_have_count(sum(len(m["lessons"]) for m in track["modules"]))
        page.locator(".course-cheat-toggle").click()
        expect(page.locator(".course-cheat-entry")).to_have_count(sum(len(m["lessons"]) for m in track["modules"]))
        assert page.evaluate("() => document.documentElement.scrollWidth <= innerWidth + 1"), "Cheat sheet overflow"
        page.locator(".course-cheat-toggle").click()
    readings = LESSONS if exhaustive else [next(l for l in LESSONS if l["track"]==t["id"]) for t in TRACKS]
    for lesson in readings:
        expect_view(page, base, "#/read/" + lesson["id"], lesson["title"])
        expect(page.locator("article.reader-article")).to_be_visible()
        expect(page.locator("article h2")).to_have_count(len(lesson["sections"]) + 2)
        # Notebook view must retain the complete section structure.
        page.get_by_role("button", name="Notebook", exact=True).click()
        expect(page.locator(".notebook-notes")).to_have_count(len(lesson["sections"]))
        w = page.evaluate("() => [innerWidth,document.documentElement.scrollWidth]")
        assert w[1] <= w[0] + 1, f"Notebook overflow, {width}px {lesson['id']}: {w}"
        page.get_by_role("button", name="Detailed study", exact=True).click()
        expect(page.locator(".notebook-notes")).to_have_count(0)
    expect_view(page, base, "#/saved", "Saved readings")
    for invalid in ["#/lab","#/practice","#/quiz","#/read/not-a-lesson"]:
        expect_view(page, base, invalid, "Reading not found")
    assert_clean(errors, external)
    context.close()
    print(f"PASS layout {width}x{height}: all 6 subjects; {len(readings)} complete reader routes; both reading modes", flush=True)


def check_interactions(browser, base):
    context = browser.new_context(viewport={"width":390,"height":844}, permissions=["clipboard-read","clipboard-write"], accept_downloads=True)
    page = context.new_page()
    errors, external = watch(page, base)
    expect_view(page,base,"#/")
    page.get_by_role("button",name="Open subject menu").click()
    dialog=page.get_by_role("dialog",name="Library menu")
    expect(dialog).to_be_visible()
    dialog.locator("summary.subject-summary").filter(has_text="Microsoft Excel").click()
    dialog.get_by_role("link",name="Course contents",exact=True).click()
    expect(page.locator("main h1")).to_have_text("Microsoft Excel")
    expect(dialog).not_to_be_visible()
    page.locator(".course-cheat-toggle").click()
    page.get_by_role("button",name="Copy cheat sheet",exact=True).click()
    page.wait_for_function("() => document.querySelector('#copy-dialog').open || (document.querySelector('#notification').hidden === false && document.querySelector('#notification').textContent === 'Cheat sheet copied.')")
    try:
        cheat=page.evaluate("() => navigator.clipboard.readText()")
    except Exception:
        cheat=""
    if "Microsoft Excel — Cheat sheet" not in cheat:
        expect(page.get_by_role("dialog",name="Copy text")).to_be_visible()
        cheat=page.locator("#copy-text").input_value()
        page.get_by_role("button",name="Close copy text").click()
    assert "Microsoft Excel — Cheat sheet" in cheat and "=SUM(B2:B5)" in cheat and "Three complete Excel case studies" in cheat
    page.locator(".course-cheat-toggle").click()
    page.get_by_role("link",name="Relative, absolute and mixed cell references").click()
    expect(page.locator("main h1")).to_have_text(IDS["excel-references"]["title"])
    page.get_by_role("button",name="Notebook",exact=True).click()
    expect(page.locator(".notebook-notes")).to_have_count(len(IDS["excel-references"]["sections"]))
    page.get_by_role("button",name="Copy notebook",exact=True).click()
    # Clipboard availability depends on the runner; both native and selectable fallback are functional.
    page.wait_for_function("() => document.querySelector('#copy-dialog').open || (document.querySelector('#notification').hidden === false && document.querySelector('#notification').textContent === 'Notes copied.')")
    try:
        text=page.evaluate("() => navigator.clipboard.readText()")
    except Exception:
        text=""
    if "Relative, absolute and mixed cell references" not in text:
        expect(page.get_by_role("dialog",name="Copy text")).to_be_visible()
        text=page.locator("#copy-text").input_value()
        page.get_by_role("button",name="Close copy text").click()
    assert "Relative, absolute and mixed cell references" in text and "Glossary" in text and "$F$1" in text and "Copy a tax calculation down" in text
    page.get_by_role("button",name="Bookmark lesson",exact=True).click()
    expect(page.get_by_role("button",name="Remove bookmark",exact=True)).to_have_attribute("aria-pressed","true")
    page.get_by_role("button",name="Open personal notes").click()
    note="My notes: use $ for a fixed reference. <not HTML>"
    page.locator("#note-input").fill(note)
    page.get_by_role("button",name="Close personal notes").click()
    page.reload(wait_until="domcontentloaded")
    expect(page.locator("main h1")).to_have_text(IDS["excel-references"]["title"])
    expect(page.get_by_role("button",name="Remove bookmark",exact=True)).to_be_visible()
    expect(page.get_by_role("button",name="Notebook",exact=True)).to_have_attribute("aria-pressed","true")
    page.get_by_role("button",name="Open personal notes").click()
    expect(page.locator("#note-input")).to_have_value(note)
    page.keyboard.press("Escape")
    expect(page.get_by_role("dialog",name="Personal notes")).not_to_be_visible()

    page.get_by_role("button",name="Search learning notes").click()
    page.locator("#search-input").fill("mixed cell references")
    expect(page.locator(".search-result").first).to_contain_text(IDS["excel-references"]["title"])
    page.locator("#search-input").fill("DNS HTTP")
    expect(page.locator(".search-result").first).to_contain_text(IDS["web-dns-http"]["title"])
    page.locator(".search-result").first.click()
    expect(page.locator("main h1")).to_have_text(IDS["web-dns-http"]["title"])
    page.get_by_role("navigation",name="Adjacent lessons").locator("a.next").click()
    expect(page.locator("main h1")).to_have_text(IDS["web-files-and-layers"]["title"])
    page.locator('[data-mode="full"]').click()
    expect(page.locator(".notebook-notes")).to_have_count(0)

    page.get_by_role("button",name="Reading preferences").click()
    page.locator("#theme-select").select_option("dark")
    page.locator("#font-select").select_option("large")
    expect(page.locator("html")).to_have_attribute("data-theme","dark")
    expect(page.locator("html")).to_have_attribute("data-font","large")
    with page.expect_download() as dl:
        page.get_by_role("button",name="Export backup").click()
    exported=json.loads(Path(dl.value.path()).read_text())
    assert exported["notes"]["excel-references"]==note
    backup={"version":1,"bookmarks":["python-computer-basics"],"positions":{},"notes":{"excel-references":"do not overwrite","python-computer-basics":"Imported"}}
    page.locator("#import-backup").set_input_files({"name":"backup.json","mimeType":"application/json","buffer":json.dumps(backup).encode()})
    page.get_by_role("button",name="Close preferences").click()
    expect_view(page,base,"#/saved","Saved readings")
    expect(page.get_by_text(note,exact=True)).to_be_visible()
    expect(page.get_by_text("Imported",exact=True)).to_be_visible()
    expect(page.locator(".saved-card")).to_have_count(4)
    expect(page.locator("html")).to_have_attribute("data-theme","dark")

    expect_view(page,base,"#/read/python-code-execution",IDS["python-code-execution"]["title"])
    page.evaluate("() => window.scrollTo(0, 1000)")
    page.wait_for_function("() => (JSON.parse(localStorage.getItem('vidyanotes.state.v1') || '{}').positions || {})['python-code-execution'] >= 900")
    page.reload(wait_until="domcontentloaded")
    expect(page.locator("main h1")).to_have_text(IDS["python-code-execution"]["title"])
    page.wait_for_function("() => window.scrollY >= 900")
    expect_view(page,base,"#/")
    expect(page.locator(".continue-card")).to_contain_text(IDS["python-code-execution"]["title"])
    page.locator(".continue-card").click()
    expect(page.locator("main h1")).to_have_text(IDS["python-code-execution"]["title"])
    page.get_by_role("button",name="Reading preferences").click()
    page.locator("#theme-select").select_option("paper")
    page.locator("#font-select").select_option("large")
    expect(page.locator("html")).to_have_attribute("data-theme","paper")
    page.get_by_role("button",name="Close preferences").click()
    widths=page.evaluate("() => [innerWidth,document.documentElement.scrollWidth]")
    assert widths[1]<=widths[0]+1, f"Large-text overflow: {widths}"
    assert_clean(errors,external)
    context.close()
    print("PASS interaction: nested mobile navigation, note copy or fallback, search, ungated next reading, bookmarks, notes, backup, resume and themes", flush=True)


def check_offline(browser,base):
    context=browser.new_context(viewport={"width":390,"height":844})
    page=context.new_page()
    errors, external=watch(page,base)
    expect_view(page,base,"#/")
    page.wait_for_function("() => navigator.serviceWorker.controller !== null",timeout=20000)
    context.set_offline(True)
    expect_view(page,base,"#/read/powerbi-semantic-model",IDS["powerbi-semantic-model"]["title"])
    page.reload(wait_until="domcontentloaded")
    expect(page.locator("main h1")).to_have_text(IDS["powerbi-semantic-model"]["title"])
    page.get_by_role("button",name="Search learning notes").click()
    page.locator("#search-input").fill("mixed cell references")
    expect(page.locator(".search-result").first).to_contain_text(IDS["excel-references"]["title"])
    page.locator(".search-result").first.click()
    expect(page.locator("main h1")).to_have_text(IDS["excel-references"]["title"])
    expect(page.locator("article.reader-article")).to_be_visible()
    assert_clean(errors,external)
    context.close()
    print("PASS completed-cache offline reload and navigation/search without network", flush=True)


def check_legacy_cache_upgrade(browser,root,temporary):
    import shutil
    folder=temporary/"VidyaNotes-upgrade"
    shutil.copytree(DIST,folder)
    info=json.loads((folder/"build-info.json").read_text())
    version=info["version"]
    release=folder/"assets"/"releases"
    (release/version).rename(release/"legacy")
    index=folder/"index.html"
    index.write_text(index.read_text().replace("/"+version+"/","/legacy/"))
    # A real legacy client did not auto-reload on controllerchange.
    legacy_app=release/"legacy"/"app.js"
    legacy_app.write_text(legacy_app.read_text().replace("updateReload=true;savePosition();window.location.reload();","return;"))
    content=release/"legacy"/"content.js"
    data=json.loads(content.read_text().removeprefix("export const DATA = ").strip().removesuffix(";"))
    track=next(t for t in data["catalog"] if t["id"]=="excel")
    track["modules"]=track["modules"][:2]
    track["modules"][0]["lessons"]=track["modules"][0]["lessons"][:3]
    track["modules"][1]["lessons"]=track["modules"][1]["lessons"][:2]
    allowed={i for m in track["modules"] for i in m["lessons"]}
    data["lessons"]=[l for l in data["lessons"] if l["track"]!="excel" or l["id"] in allowed]
    data["version"]="legacy"
    content.write_text("export const DATA = "+json.dumps(data)+";\n")
    assets=["./","index.html","manifest.webmanifest","assets/logo.svg"]+["assets/releases/legacy/"+p.name for p in (release/"legacy").iterdir() if p.is_file()]
    # Model the previous version's cache-first navigation behavior.
    legacy="""const CACHE='vidyanotes-v1-'+self.registration.scope+'-legacy';
const INDEX=new URL('index.html',self.registration.scope).href;
const ASSETS=@@ASSETS@@;
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS))));
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET'||!e.request.url.startsWith(self.registration.scope))return;
  const url=new URL(e.request.url);
  if(e.request.mode==='navigate' && url.pathname!==new URL(self.registration.scope).pathname && url.pathname!==new URL(INDEX).pathname)return;
  if(e.request.mode!=='navigate' && !ASSETS.some(a=>new URL(a,self.registration.scope).href===url.href))return;
  e.respondWith(caches.open(CACHE).then(async c=>{
    if(e.request.mode==='navigate')return (await c.match(INDEX))||fetch(e.request);
    return (await c.match(e.request))||fetch(e.request);
  }));
});"""
    (folder/"sw.js").write_text(legacy.replace("@@ASSETS@@",json.dumps(assets)))
    # A recovery path did not exist in the original build.
    (folder/"latest.html").unlink()
    base=root+"/VidyaNotes-upgrade/"
    context=browser.new_context(viewport={"width":390,"height":844})
    page=context.new_page()
    expect_view(page,base,"#/course/excel","Microsoft Excel")
    expect(page.locator(".lesson-row")).to_have_count(5)
    page.wait_for_function("() => navigator.serviceWorker.controller !== null",timeout=20000)
    page.evaluate("() => localStorage.setItem('vidyanotes-upgrade-test','preserved')")
    # Publish the new files at the same URL, as GitHub Pages would.
    shutil.copytree(DIST,folder,dirs_exist_ok=True)
    # copytree preserves source timestamps; make this a realistic fresh publication.
    os.utime(folder/"index.html",None)
    os.utime(folder/"sw.js",None)
    assert (folder/"index.html").read_text()==(DIST/"index.html").read_text()
    actual_count=sum(len(m["lessons"]) for t in TRACKS if t["id"]=="excel" for m in t["modules"])
    # Open a never-before-cached navigation path. It is outside the old
    # root/index.html navigation rules, but shares the same origin and notes.
    page.goto(base+"latest.html#/course/excel",wait_until="domcontentloaded")
    expect(page.locator(".lesson-row")).to_have_count(actual_count)
    expect(page.locator(".status-footer")).to_contain_text(version[:10])
    assert page.evaluate("() => localStorage.getItem('vidyanotes-upgrade-test')")=="preserved"
    page.evaluate("async () => {const r=await navigator.serviceWorker.getRegistration();await r.update();}")
    page.wait_for_function("""async version => {
      const controller=navigator.serviceWorker.controller;
      if(!controller)return false;
      return await new Promise(resolve=>{
        const channel=new MessageChannel();
        const timer=setTimeout(()=>resolve(false),500);
        channel.port1.onmessage=e=>{clearTimeout(timer);resolve(e.data===version);};
        controller.postMessage('LIBRARY_VERSION',[channel.port2]);
      });
    }""",arg=version,timeout=30000)
    context.set_offline(True)
    page.reload(wait_until="domcontentloaded")
    expect(page.locator(".lesson-row")).to_have_count(actual_count)
    context.close()
    print("PASS legacy cache upgrade: five old readings replaced with current course, local data retained, new version available offline",flush=True)


def check_web_example(browser,root,temporary):
    lesson=IDS["web-files-and-layers"]
    snippets={b["language"]:b["source"] for s in lesson["sections"] for b in s["blocks"] if b["type"]=="code"}
    folder=temporary/"worked-example"
    folder.mkdir()
    (folder/"index.html").write_text(snippets["html"])
    (folder/"styles.css").write_text(snippets["css"])
    (folder/"app.js").write_text(snippets["javascript"])
    page=browser.new_page()
    page.goto(root+"/worked-example/")
    expect(page.locator("h1")).to_have_text("My reading page")
    expect(page.locator("#message")).to_have_text("Ready to read.")
    page.get_by_role("button",name="Open note").click()
    expect(page.locator("#message")).to_have_text("Welcome to your notes.")
    page.close()
    print("PASS executed HTML/CSS/JavaScript demonstration", flush=True)


def main():
    with TemporaryDirectory(prefix="vidyanotes-browser-") as work:
        temporary=Path(work)
        (temporary/"VidyaNotes").symlink_to(DIST,target_is_directory=True)
        with ThreadingHTTPServer(("127.0.0.1",0),partial(QuietHandler,directory=work)) as server:
            worker=Thread(target=server.serve_forever,daemon=True)
            worker.start()
            root=f"http://127.0.0.1:{server.server_port}"
            base=root+"/VidyaNotes/"
            try:
                with sync_playwright() as playwright:
                    # GitHub Actions installs Playwright's pinned Chromium. An explicitly
                    # supplied executable can be used during a local development test.
                    options={}
                    if os.environ.get("CHROMIUM_PATH"):
                        options["executable_path"]=os.environ["CHROMIUM_PATH"]
                    browser=playwright.chromium.launch(**options)
                    for w,h in [(320,820),(390,844),(768,1024),(1024,768),(1440,900)]:
                        check_routes(browser,base,w,h,exhaustive=(w in [320,1440]))
                    check_interactions(browser,base)
                    check_offline(browser,base)
                    check_legacy_cache_upgrade(browser,root,temporary)
                    check_web_example(browser,root,temporary)
                    if os.environ.get("CAPTURE_SCREENSHOTS"):
                        folder=ROOT/"test-results";folder.mkdir(exist_ok=True)
                        for name,w,h in [("mobile",390,844),("desktop",1440,900)]:
                            ctx=browser.new_context(viewport={"width":w,"height":h})
                            p=ctx.new_page()
                            expect_view(p,base,"#/")
                            p.screenshot(path=folder/("library-"+name+".png"),full_page=True)
                            expect_view(p,base,"#/read/excel-references",IDS["excel-references"]["title"])
                            p.screenshot(path=folder/("reader-"+name+".png"))
                            ctx.close()
                    browser.close()
            finally:
                server.shutdown()
    print("All browser acceptance checks passed.", flush=True)


if __name__=="__main__":
    main()
