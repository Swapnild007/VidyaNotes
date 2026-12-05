import { DATA } from './content.js';
import { icon } from './icons.js';
import { esc, safeRef, routeFromHash, lessonToText, createSearchIndex, searchLessons } from './format.js';
import { createStore } from './state.js';

const $ = id => document.getElementById(id);
const main = $('main');
const tracks = new Map(DATA.catalog.map(t => [t.id, t]));
const lessons = new Map(DATA.lessons.map(l => [l.id,l]));
const sources = new Map(DATA.sources.map(s => [s.id,s]));
const searchIndex = createSearchIndex(DATA.catalog, DATA.lessons);
let storage;
try { storage = window.localStorage; } catch {}
const store = createStore(storage);
let currentRoute = {kind:'home'};
let currentLesson = null;
let currentNoteId = null;
let renderGeneration = 0;
let restoring = false;
let scrollTimer;
let notificationTimer;
let searchLimit = 24;

const moduleTitle = module => module.label || module.title;
const trackLessons = track => track.modules.flatMap(m => m.lessons).map(id => lessons.get(id)).filter(Boolean);
const allRoutes = ['#/', '#/saved'];
const courseHref = track => '#/course/' + track.id;
const lessonHref = lesson => '#/read/' + lesson.id;
const digits = n => String(n).padStart(2,'0');
const minutes = l => Math.max(2,Math.ceil(lessonToText(l,'full').split(/\s+/).length/180));
const subjectIcon = (track, large=false) => '<span class="'+(large?'course-icon':'subject-small')+' tone-'+esc(track.color)+'" aria-hidden="true">'+icon(track.icon)+'</span>';
const active = (condition) => condition ? ' active' : '';
const ariaCurrent = condition => condition ? ' aria-current="page"' : '';
const linkClose = ' data-close-route="true"';

function announce(text) {
  const notice = $('notification');
  notice.textContent=text;
  notice.hidden=false;
  clearTimeout(notificationTimer);
  notificationTimer=setTimeout(()=>{notice.hidden=true;},3100);
}

function applyPreferences() {
  document.documentElement.dataset.theme=store.state.theme;
  document.documentElement.dataset.font=store.state.font;
  $('theme-select').value=store.state.theme;
  $('font-select').value=store.state.font;
  $('mode-select').value=store.state.mode;
  document.querySelector('meta[name="theme-color"]').content = store.state.theme==='dark'?'#101c22':store.state.theme==='paper'?'#f3eee2':'#f7f8f5';
}
function dialogOpen(id) {
  for(const other of document.querySelectorAll('dialog[open]')) if (other.id!==id) other.close();
  const dialog=$(id);
  if (!dialog.open) dialog.showModal();
}
function savePosition() {
  if (currentLesson && !restoring) store.update(s => {
    s.positions[currentLesson.id]=Math.max(0,Math.round(window.scrollY));
    s.lastRead=currentLesson.id;
  });
}
function trackForRoute() {
  if(currentRoute.kind==='course')return currentRoute.id;
  if(currentLesson)return currentLesson.track;
  return null;
}

function navMarkup() {
  const trackId=trackForRoute();
  return '<nav class="nav-group" aria-label="Learning library">'+
    '<div class="nav-label">LIBRARY</div>'+
    '<a class="nav-link'+active(currentRoute.kind==='home')+'" href="#/"'+ariaCurrent(currentRoute.kind==='home')+linkClose+'>'+icon('library')+'<span>All subjects</span></a>'+
    '<a class="nav-link'+active(currentRoute.kind==='saved')+'" href="#/saved"'+ariaCurrent(currentRoute.kind==='saved')+linkClose+'>'+icon('bookmark')+'<span>Saved readings</span></a>'+
    '<div class="nav-label">SUBJECTS</div>'+
    DATA.catalog.map(track => '<details class="nav-subject"'+(trackId===track.id?' open':'')+'>'+
      '<summary class="subject-summary">'+subjectIcon(track)+'<span>'+esc(track.title)+'</span>'+icon('chevron','chevron')+'</summary>'+
      '<div class="nav-subject-content"><a class="lesson-home'+active(currentRoute.kind==='course'&&trackId===track.id)+'" href="'+courseHref(track)+'"'+ariaCurrent(currentRoute.kind==='course'&&trackId===track.id)+linkClose+'>Course contents</a>'+
      track.modules.map(module => '<details class="nav-module"'+(currentLesson?.module===module.id?' open':'')+'>'+
        '<summary class="module-summary"><span>'+esc(digits(module.order)+' · '+moduleTitle(module))+'</span>'+icon('chevron','chevron')+'</summary>'+
        '<div class="nav-lessons">'+module.lessons.map(id=>lessons.get(id)).filter(Boolean).map(l=>'<a class="nav-lesson'+active(currentLesson?.id===l.id)+'" href="'+lessonHref(l)+'"'+ariaCurrent(currentLesson?.id===l.id)+linkClose+'>'+esc(l.title)+'</a>').join('')+'</div>'+
      '</details>').join('')+'</div></details>').join('')+
    '</nav><div class="nav-footer">Independent study library<br>Read in any order.</div>';
}
function renderNav() {
  const markup=navMarkup();
  $('desktop-navigation').innerHTML=markup;
  $('mobile-navigation').innerHTML=markup;
}
const heroArt = '<svg class="hero-art" viewBox="0 0 218 200" aria-hidden="true" focusable="false"><rect class="art-bg" x="35" y="27" width="153" height="153" rx="76"/><path class="art-line" d="M109 15v12M109 180v12M24 103h13M188 103h14m-26-62 8-8m-151 141 8-8" fill="none" stroke-width="1.5" stroke-linecap="round"/><g transform="rotate(-9 109 103)"><rect class="art-paper" x="52" y="46" width="113" height="128" rx="9" stroke-width="2"/><rect x="60" y="53" width="7" height="112" rx="2" fill="#96bd97"/><path class="art-detail" d="M80 74h59M80 82h44M80 103h65M80 113h56M80 123h65M80 141h27" fill="none" stroke-width="2.2" stroke-linecap="round"/><circle cx="151" cy="151" r="10" fill="#96bd97"/><path d="m147 151 3 3 5-7" fill="none" stroke="#16473f" stroke-width="1.6" stroke-linecap="round"/></g><path d="m163 46 9-9a7 7 0 0 1 10 10l-10 9-14 5z" class="art-paper" stroke-width="2"/><path class="art-detail" d="m163 46 9 10" stroke-width="1.5"/></svg>';
function courseCard(track) {
  const count=trackLessons(track).length;
  return '<a class="course-card tone-'+esc(track.color)+'" href="'+courseHref(track)+'">'+subjectIcon(track,true)+
    '<span class="card-caption">Subject '+digits(DATA.catalog.indexOf(track)+1)+'</span><h3>'+esc(track.title)+'</h3>'+
    '<p>'+esc(track.description)+'</p><div class="card-bottom"><span>'+count+' '+(count===1?'lesson':'lessons')+'</span>'+icon('arrow')+'</div></a>';
}
function footer() {
  return '<p class="status-footer">'+(DATA.releaseReady?'Original notes with academic references. Independent of any institution.':'Development collection · Content review and full syllabus coverage remain in progress.')+' · Library version '+esc(DATA.version.slice(0,10))+'</p>';
}
function renderHome() {
  const last=lessons.get(store.state.lastRead);
  const continueCard=last?'<a class="continue-card" href="'+lessonHref(last)+'">'+subjectIcon(tracks.get(last.track),true)+'<div class="continue-body"><div class="eyebrow">Continue reading</div><strong>'+esc(last.title)+'</strong><small>'+esc(tracks.get(last.track).title)+'</small></div>'+icon('arrow')+'</a>':'';
  return '<div class="page-limit"><section class="hero"><div class="hero-copy"><div class="eyebrow">Independent learning library</div><h1 tabindex="-1">Technical notes.<br>At your own pace.</h1><p>Explore the subjects, understand the concepts, and keep the notes you want to remember.</p></div>'+heroArt+'</section>'+
    continueCard+'<div class="section-head"><div><h2>Explore subjects</h2><p>Choose any lesson, in any order.</p></div></div><div class="course-grid">'+DATA.catalog.map(courseCard).join('')+'</div>'+footer()+'</div>';
}
function breadcrumbs(track, child) {
  return '<nav class="breadcrumbs" aria-label="Breadcrumbs"><a href="#/">Library</a>'+icon('chevron')+
    (child?'<a href="'+courseHref(track)+'">'+esc(track.title)+'</a>'+icon('chevron')+'<span aria-current="page">'+esc(child)+'</span>':'<span aria-current="page">'+esc(track.title)+'</span>')+'</nav>';
}
function courseReference(track) {
  const entries=trackLessons(track).map(lesson=>({
    lesson,
    notes:[...new Set(lesson.sections.flatMap(section=>section.notes))],
    formulas:track.id==='excel'?lesson.sections.flatMap(section=>section.blocks.filter(b=>b.type==='table').flatMap(b=>b.rows.filter(row=>row[0]?.startsWith('=')).map(row=>row.join(' | ')))):[]
  }));
  const text=[track.title+' — Cheat sheet','Reference for currently authored readings; review status remains visible in the library.',...entries.flatMap(({lesson,notes,formulas})=>['',lesson.title,...notes.map(n=>'• '+n),...formulas])].join('\n');
  return {entries,text};
}
function renderCourseReference(track) {
  const {entries}=courseReference(track);
  return '<section class="module-panel" aria-label="Course cheat sheet"><div class="module-panel-head"><h2>Course cheat sheet</h2><span class="count">Quick reference</span></div>'+
  '<details class="course-cheat-sheet"><summary class="course-cheat-toggle"><span class="lesson-name">Open cheat sheet</span>'+icon('chevron')+'</summary>'+
  '<div class="course-cheat-content"><p class="subtle">Quick reference for the currently authored readings. Use the linked lessons for complete explanations and worked examples.</p>'+
  '<button type="button" class="button secondary" id="copy-course-reference">'+icon('copy')+' Copy cheat sheet</button>'+
  entries.map(({lesson,notes,formulas})=>'<section class="course-cheat-entry"><h3><a href="'+lessonHref(lesson)+'">'+esc(lesson.title)+'</a></h3><ul>'+notes.map(n=>'<li>'+esc(n)+'</li>').join('')+'</ul>'+
    (formulas.length?'<pre class="code-pre" tabindex="0" aria-label="Formula reference">'+esc(formulas.join('\n'))+'</pre>':'')+'</section>').join('')+'</div></details></section>';
}

function renderCourse(track) {
  if(!track)return renderMissing();
  const course=trackLessons(track);
  const recent=lessons.get(store.state.lastRead);
  const start=(recent?.track===track.id?recent:course[0]);
  return '<div class="page-limit">'+breadcrumbs(track)+'<section class="subject-head tone-'+esc(track.color)+'">'+subjectIcon(track,true)+
    '<div class="subject-intro"><div class="eyebrow">Subject '+digits(DATA.catalog.indexOf(track)+1)+'</div><h1 tabindex="-1">'+esc(track.title)+'</h1><p>'+esc(track.description)+'</p>'+
    (start?'<a class="button primary" href="'+lessonHref(start)+'">'+icon('book')+' '+(recent?.track===track.id?'Continue reading':'Start reading')+icon('arrow')+'</a>':'')+'</div></section>'+
    renderCourseReference(track)+
    '<div class="section-head"><div><h2>Course contents</h2><p>'+course.length+' available readings · Open access</p></div></div>'+
    track.modules.map((module,i)=>'<section class="module-panel" aria-labelledby="m-'+esc(module.id)+'"><div class="module-panel-head"><span class="module-number">'+digits(module.order)+'</span><h2 id="m-'+esc(module.id)+'">'+esc(moduleTitle(module))+'</h2><span class="count">'+module.lessons.length+' '+(module.lessons.length===1?'lesson':'lessons')+'</span></div>'+
      module.lessons.map(id=>lessons.get(id)).filter(Boolean).map((lesson,j)=>'<a class="lesson-row" href="'+lessonHref(lesson)+'"><span class="lesson-no">'+digits(j+1)+'</span><span class="lesson-name">'+esc(lesson.title)+'</span><span class="lesson-meta">~'+minutes(lesson)+' min</span>'+icon('chevron')+'</a>').join('')+'</section>').join('')+footer()+'</div>';
}

function renderBlock(block,si,bi) {
  switch(block.type) {
    case 'paragraph':return '<p>'+esc(block.text)+'</p>';
    case 'definition':return '<dl class="definition"><dt>'+esc(block.term)+'</dt><dd>'+esc(block.text)+'</dd></dl>';
    case 'diagram':return '<figure class="diagram"><figcaption>'+esc(block.title)+'</figcaption><ol class="flow-steps">'+block.steps.map((s,i)=>'<li><span class="flow-index" aria-hidden="true">'+digits(i+1)+'</span><strong>'+esc(s.title)+'</strong><span>'+esc(s.text)+'</span></li>').join('')+'</ol></figure>';
    case 'table':return '<figure class="data-table"><figcaption>'+esc(block.title)+'</figcaption><div class="table-scroll" tabindex="0" role="region" aria-label="'+esc(block.title)+'"><table><thead><tr>'+block.headers.map(h=>'<th scope="col">'+esc(h)+'</th>').join('')+'</tr></thead><tbody>'+block.rows.map(row=>'<tr>'+row.map(cell=>'<td>'+esc(cell)+'</td>').join('')+'</tr>').join('')+'</tbody></table></div></figure>';
    case 'example':return '<div class="worked"><span class="block-label">Worked example</span><h3>'+esc(block.title)+'</h3><ol>'+block.steps.map(s=>'<li>'+esc(s)+'</li>').join('')+'</ol><p class="result"><strong>Result. </strong>'+esc(block.result)+'</p></div>';
    case 'code':return '<figure class="code-example"><figcaption class="code-header"><strong>'+esc(block.language)+'</strong><button type="button" aria-label="Copy code example" data-copy-code="'+si+':'+bi+'">'+icon('copy')+' Copy</button></figcaption><pre class="code-pre" tabindex="0" aria-label="'+esc(block.language)+' code"><code>'+esc(block.source)+'</code></pre>'+
      (block.output?'<div class="output-box"><strong>Expected output</strong><pre class="output-pre">'+esc(block.output)+'</pre></div>':'')+
      '<p class="code-explanation">'+esc(block.explanation)+'</p></figure>';
    case 'callout':return '<aside class="callout">'+icon('info')+'<div><strong>'+esc(block.title)+'</strong><p>'+esc(block.text)+'</p></div></aside>';
    default:return '';
  }
}
function outline(lesson) {
  return '<div class="toc-list">'+lesson.sections.map((s,i)=>'<button type="button" data-scroll-target="section-'+i+'"><span>'+digits(i+1)+'.</span>'+esc(s.title)+'</button>').join('')+
    '<button type="button" data-scroll-target="summary">Summary</button><button type="button" data-scroll-target="glossary">Glossary</button></div>';
}
function chapterLink(lesson,direction,track) {
  const prev=direction==='previous';
  const h=lesson?lessonHref(lesson):courseHref(track);
  const label=lesson?(prev?'Previous lesson':'Next lesson'):'Course contents';
  return '<a class="chapter-link '+(prev?'previous':'next')+'" href="'+h+'">'+(prev?icon('left'):'')+'<div><span>'+label+'</span><strong>'+esc(lesson?.title || track.title)+'</strong></div>'+(!prev?icon('arrow'):'')+'</a>';
}
function renderReader(lesson) {
  const track=tracks.get(lesson.track);
  const course=trackLessons(track);
  const mod=track.modules.find(m=>m.id===lesson.module);
  const at=course.findIndex(l=>l.id===lesson.id);
  const mode=store.state.mode;
  const notebook=mode==='notebook';
  const bookmarked=store.state.bookmarks.includes(lesson.id);
  const related=lesson.prerequisites.map(id=>lessons.get(id)).filter(Boolean);
  const refs=lesson.references.map(ref=>({ref,source:sources.get(ref.id)})).filter(x=>x.source && safeRef(x.source.url));
  return '<div class="reader-grid"><div class="reader-column">'+breadcrumbs(track,mod?moduleTitle(mod):lesson.level)+
    '<header class="reader-header"><div class="eyebrow">Lesson '+digits(at+1)+' / '+digits(course.length)+'</div><h1 tabindex="-1">'+esc(lesson.title)+'</h1><div class="reader-meta"><span>'+esc(lesson.level)+'</span><span>'+icon('clock')+' Approx. '+minutes(lesson)+' min read</span><span>'+icon('book')+' '+esc(moduleTitle(mod))+'</span></div>'+
    '<div class="reader-toolbar"><div class="segmented" role="group" aria-label="Reading mode"><button type="button" data-mode="full" aria-pressed="'+(!notebook)+'">Detailed study</button><button type="button" data-mode="notebook" aria-pressed="'+notebook+'">Notebook</button></div>'+
    '<div class="reader-actions"><button class="button secondary" type="button" id="copy-lesson">'+icon('copy')+' '+(notebook?'Copy notebook':'Copy notes')+'</button><button class="icon-button'+active(bookmarked)+'" type="button" id="bookmark-lesson" aria-label="'+(bookmarked?'Remove bookmark':'Bookmark lesson')+'" aria-pressed="'+bookmarked+'">'+icon(bookmarked?'bookmarkOn':'bookmark')+'</button><button class="icon-button" type="button" id="open-notes" aria-label="Open personal notes" aria-haspopup="dialog">'+icon('note')+'</button></div></div></header>'+
    '<details class="mobile-outline"><summary>'+icon('list')+'Chapter contents '+icon('down')+'</summary>'+outline(lesson)+'</details>'+
    '<article class="reader-article"><p class="intro">'+esc(lesson.introduction)+'</p>'+
    (related.length?'<div class="prerequisite-list"><strong>Useful background</strong><p>Optional. You can read this lesson without opening them.</p>'+related.map(l=>'<a href="'+lessonHref(l)+'">'+esc(l.title)+' '+icon('chevron')+'</a>').join('')+'</div>':'')+
    lesson.sections.map((s,si)=>'<section class="reader-section" id="section-'+si+'"><h2><span class="section-number">'+digits(si+1)+'</span>'+esc(s.title)+'</h2>'+
      (notebook?'<ul class="notebook-notes">'+s.notes.map(n=>'<li>'+esc(n)+'</li>').join('')+'</ul>':'')+
      s.blocks.map((b,bi)=>notebook&&b.type==='paragraph'?'':renderBlock(b,si,bi)).join('')+'</section>').join('')+
    '<section class="reader-section" id="summary"><h2>Summary</h2><ul>'+lesson.summary.map(s=>'<li>'+esc(s)+'</li>').join('')+'</ul></section>'+
    '<section class="reader-section" id="glossary"><h2>Glossary</h2><dl class="glossary">'+lesson.glossary.map(g=>'<dt>'+esc(g.term)+'</dt><dd>'+esc(g.definition)+'</dd>').join('')+'</dl></section>'+
    '<details class="references"><summary>'+icon('book')+'Academic references (optional) '+icon('down')+'</summary><p>These are attribution and verification references. The essential explanation is included in the notes.</p><ul>'+refs.map(({ref,source})=>'<li><a href="'+esc(safeRef(source.url))+'" target="_blank" rel="noopener noreferrer">'+esc(source.title)+' '+icon('external')+'</a><br>'+esc(ref.topic)+' <small> · consulted '+esc(source.consulted)+'</small></li>').join('')+'</ul></details>'+
    '</article><nav class="chapter-next-prev" aria-label="Adjacent lessons">'+chapterLink(course[at-1],'previous',track)+chapterLink(course[at+1],'next',track)+'</nav></div>'+
    '<aside class="chapter-toc" aria-label="Chapter contents"><div class="toc-title">In this lesson</div>'+outline(lesson)+'</aside></div>';
}
function renderSaved() {
  const list=store.state.bookmarks.map(id=>lessons.get(id)).filter(Boolean);
  const notes=Object.entries(store.state.notes).filter(([id,n])=>lessons.has(id)&&n.trim()).map(([id,n])=>({lesson:lessons.get(id),note:n}));
  return '<div class="page-limit"><header class="saved-heading"><div class="eyebrow">Your reading library</div><h1 tabindex="-1">Saved readings</h1><p>Bookmarks and your personal notes are kept on this device.</p></header>'+
    '<div class="section-head"><h2>Bookmarks</h2></div>'+
    (list.length?list.map(l=>'<div class="saved-card">'+subjectIcon(tracks.get(l.track))+'<div class="saved-copy"><a href="'+lessonHref(l)+'">'+esc(l.title)+'</a><small>'+esc(tracks.get(l.track).title)+'</small></div><button type="button" class="icon-button" aria-label="Remove bookmark for '+esc(l.title)+'" data-remove-bookmark="'+esc(l.id)+'">'+icon('bookmarkOn')+'</button></div>').join(''):'<div class="empty-state"><p>Bookmark a lesson to keep it here for future reference.</p><a class="button secondary" href="#/">Browse subjects '+icon('arrow')+'</a></div>')+
    '<div class="section-head"><h2>Personal notes</h2></div>'+
    (notes.length?notes.map(({lesson,note})=>'<div class="saved-card">'+subjectIcon(tracks.get(lesson.track))+'<div class="saved-copy"><a href="'+lessonHref(lesson)+'">'+esc(lesson.title)+'</a><p>'+esc(note.length>240?note.slice(0,240)+'…':note)+'</p></div><button type="button" class="icon-button" data-edit-note="'+esc(lesson.id)+'" aria-label="Edit personal notes for '+esc(lesson.title)+'">'+icon('note')+'</button></div>').join(''):'<div class="empty-state">Your personal notes will appear here when you add them while reading.</div>')+'</div>';
}
function renderMissing() {
  return '<section class="notfound page-limit"><h1 tabindex="-1">Reading not found</h1><p>The requested reading is not available in this collection.</p><a class="button primary" href="#/">Return to the library '+icon('arrow')+'</a></section>';
}
function readerAnchor() {
  let anchor=null;
  for(const section of main.querySelectorAll('.reader-section')) {
    if(section.getBoundingClientRect().top<=Math.max(100,document.querySelector('.topbar').offsetHeight+24)) anchor=section.id;
  }
  return anchor;
}
function render({focus=false,restore=true,anchor=null,keepScroll=false}={}) {
  const oldScroll=window.scrollY;
  clearTimeout(scrollTimer);
  restoring=true;
  const nonce=++renderGeneration;
  currentRoute=routeFromHash(window.location.hash);
  currentLesson=currentRoute.kind==='read'?lessons.get(currentRoute.id) || null:null;
  main.classList.toggle('reader-main',Boolean(currentLesson));
  if (currentLesson) {
    main.innerHTML=renderReader(currentLesson);
    store.update(s=>{s.lastRead=currentLesson.id;});
    document.title=currentLesson.title+' — VidyaNotes';
  } else if (currentRoute.kind==='home') {
    main.innerHTML=renderHome();document.title='VidyaNotes — Learning library';
  } else if (currentRoute.kind==='course') {
    main.innerHTML=renderCourse(tracks.get(currentRoute.id));
    document.title=(tracks.get(currentRoute.id)?.title || 'Reading not found')+' — VidyaNotes';
  } else if(currentRoute.kind==='saved'){
    main.innerHTML=renderSaved();document.title='Saved readings — VidyaNotes';
  } else {
    main.innerHTML=renderMissing();document.title='Reading not found — VidyaNotes';
  }
  renderNav();
  applyPreferences();
  if(focus)main.querySelector('h1')?.focus({preventScroll:true});
  requestAnimationFrame(()=>{
    if(nonce!==renderGeneration)return;
    if(anchor && $(anchor))$(anchor).scrollIntoView({block:'start'});
    else window.scrollTo(0, keepScroll?oldScroll:restore&&currentLesson?(store.state.positions[currentLesson.id]||0):0);
    requestAnimationFrame(()=>{if(nonce===renderGeneration)restoring=false;});
  });
}
async function copyText(text,label) {
  try {
    if(!navigator.clipboard?.writeText)throw new Error('Clipboard unavailable');
    await navigator.clipboard.writeText(text);
    announce(label);
  } catch {
    dialogOpen('copy-dialog');
    const area=$('copy-text');
    area.value=text;
    area.focus();area.select();
  }
}
function setMode(mode) {
  if(!['full','notebook'].includes(mode)||store.state.mode===mode)return;
  const anchor=readerAnchor();
  store.update(s=>{s.mode=mode;});
  if(currentLesson)render({restore:false,anchor,keepScroll:!anchor});
  else applyPreferences();
}
function toggleBookmark(id) {
  const was=store.state.bookmarks.includes(id);
  store.update(s=>{s.bookmarks=was?s.bookmarks.filter(x=>x!==id):[...s.bookmarks,id];});
  if(currentLesson?.id===id){
    const button=$('bookmark-lesson');
    button.classList.toggle('active',!was);
    button.setAttribute('aria-pressed',String(!was));
    button.setAttribute('aria-label',was?'Bookmark lesson':'Remove bookmark');
    button.innerHTML=icon(was?'bookmark':'bookmarkOn');
  } else if(currentRoute.kind==='saved')render({keepScroll:true,restore:false});
  announce(store.available?(was?'Bookmark removed.':'Saved to your readings.'):'Browser storage unavailable. Change kept for this session.');
}
function openNote(id) {
  const lesson=lessons.get(id);
  if(!lesson)return;
  currentNoteId=id;
  $('note-label').textContent='Notes for '+lesson.title;
  $('note-input').value=store.state.notes[id]||'';
  dialogOpen('notes-dialog');
}
function renderSearch(reset=false) {
  if(reset) searchLimit=24;
  const query=$('search-input').value.trim();
  const results=$('search-results');
  if(!query){results.innerHTML='<p class="search-feedback">Search across lesson titles, explanations, definitions, examples and formulas.</p>';return;}
  const matches=searchLessons(searchIndex,query,Infinity);
  results.innerHTML='<p class="search-feedback">'+matches.length+' matching '+(matches.length===1?'lesson':'lessons')+'</p>'+
    (matches.length?matches.slice(0,searchLimit).map(x=>'<a class="search-result" href="'+lessonHref(x.lesson)+'"'+linkClose+'>'+subjectIcon(x.track)+'<span class="search-result-content"><strong>'+esc(x.lesson.title)+'</strong><small>'+esc(x.track.title)+' · '+esc(moduleTitle(x.module))+'</small></span>'+icon('chevron')+'</a>').join(''):'<p class="search-feedback">No matching notes. Try a shorter topic or a different term.</p>')+
    (matches.length>searchLimit?'<button class="button secondary" type="button" id="more-results">Show more results</button>':'');
}
function openSearch() {
  dialogOpen('search-dialog');
  renderSearch(true);
  $('search-input').focus();$('search-input').select();
}
function exportBackup() {
  const blob=new Blob([JSON.stringify(store.state,null,2)],{type:'application/json'});
  const url=URL.createObjectURL(blob);
  const a=document.createElement('a');
  a.href=url;a.download='vidyanotes-reading-backup.json';document.body.append(a);a.click();a.remove();
  setTimeout(()=>URL.revokeObjectURL(url),1500);
  announce('Your reading backup has been prepared.');
}
async function importBackup(file) {
  if(!file)return;
  if(file.size>2_000_000){announce('Backup exceeds the 2 MB import limit.');return;}
  try {
    store.merge(JSON.parse(await file.text()));
    applyPreferences();
    if(currentRoute.kind==='saved'||currentRoute.kind==='home')render({keepScroll:true,restore:false});
    announce(store.available?'Reading backup merged. Existing notes preserved.':'Backup merged for this session only; browser storage is unavailable.');
  } catch {announce('This file is not a valid VidyaNotes reading backup.');}
  $('import-backup').value='';
}

// Global controls use native buttons, links, and modal dialogs.
$('open-menu').innerHTML=icon('menu');
$('search-icon').innerHTML=icon('search');
$('saved-shortcut').innerHTML=icon('bookmark');
$('open-settings').innerHTML=icon('sliders');
for(const el of document.querySelectorAll('.close-dialog'))el.innerHTML=icon('close');

$('open-menu').addEventListener('click',()=>dialogOpen('menu-dialog'));
$('open-search').addEventListener('click',openSearch);
$('open-settings').addEventListener('click',()=>{applyPreferences();dialogOpen('settings-dialog');});
$('search-input').addEventListener('input',()=>renderSearch(true));
$('note-input').addEventListener('input',()=>{
  if(currentNoteId)store.update(s=>{s.notes[currentNoteId]=$('note-input').value.slice(0,120000);});
  $('notes-dialog').querySelector('.subtle').textContent=store.available?'Changes save locally as you type.':'Browser storage unavailable. Notes are kept for this session only.';
});
$('notes-dialog').addEventListener('close',()=>{
  currentNoteId=null;
  if(currentRoute.kind==='saved')render({restore:false,keepScroll:true});
});
$('theme-select').addEventListener('change',e=>{store.update(s=>{s.theme=e.target.value;});applyPreferences();});
$('font-select').addEventListener('change',e=>{store.update(s=>{s.font=e.target.value;});applyPreferences();});
$('mode-select').addEventListener('change',e=>setMode(e.target.value));
$('export-backup').addEventListener('click',exportBackup);
$('import-backup').addEventListener('change',e=>importBackup(e.target.files?.[0]));
$('trigger-import')?.addEventListener('click',()=>$('import-backup').click());
$('skip-link').addEventListener('click',e=>{e.preventDefault();main.focus();main.scrollIntoView({block:'start'});});
document.addEventListener('keydown',e=>{
  if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){
    e.preventDefault();openSearch();
  }
});
document.addEventListener('click',e=>{
  if(!(e.target instanceof Element))return;
  const close=e.target.closest('.close-dialog');
  if(close){close.closest('dialog')?.close();return;}
  const route=e.target.closest('a[data-close-route]');
  if(route){route.closest('dialog')?.close();return;}
  const button=e.target.closest('button');
  if(!button)return;
  if(button.dataset.mode){setMode(button.dataset.mode);return;}
  if(button.dataset.scrollTarget){const target=$(button.dataset.scrollTarget);target?.scrollIntoView({block:'start'});return;}
  if(button.dataset.copyCode && currentLesson){
    const [si,bi]=button.dataset.copyCode.split(':').map(Number);
    const block=currentLesson.sections[si]?.blocks[bi];
    if(block?.type==='code')copyText(block.source,'Code copied.');
    return;
  }
  if(button.id==='check-library-updates'){checkLibraryUpdate(true);return;}
  if(button.id==='copy-course-reference'&&currentRoute.kind==='course'){
    const track=tracks.get(currentRoute.id);
    if(track)copyText(courseReference(track).text,'Cheat sheet copied.');
    return;
  }
  if(button.id==='copy-lesson'&&currentLesson){copyText(lessonToText(currentLesson,store.state.mode),'Notes copied.');return;}
  if(button.id==='bookmark-lesson'&&currentLesson){toggleBookmark(currentLesson.id);return;}
  if(button.id==='open-notes'&&currentLesson){openNote(currentLesson.id);return;}
  if(button.dataset.removeBookmark){toggleBookmark(button.dataset.removeBookmark);return;}
  if(button.dataset.editNote){openNote(button.dataset.editNote);return;}
  if(button.id==='more-results'){searchLimit+=24;renderSearch();}
});
window.addEventListener('hashchange',()=>{savePosition();render({focus:true});});
window.addEventListener('scroll',()=>{
  if(!currentLesson||restoring)return;
  clearTimeout(scrollTimer);scrollTimer=setTimeout(savePosition,140);
},{passive:true});
window.addEventListener('pagehide',savePosition);
window.addEventListener('beforeunload',savePosition);
render();

function offlineMessage(text){$('offline-status').textContent=text;}
let libraryRegistration=null;
let lastUpdateCheck=0;
let updateReload=false;
let hadController='serviceWorker' in navigator && Boolean(navigator.serviceWorker.controller);
async function checkLibraryUpdate(manual=false){
  if(!libraryRegistration){
    if(manual)announce('Update checking is not available in this browser.');
    return;
  }
  if(!manual&&Date.now()-lastUpdateCheck<60000)return;
  lastUpdateCheck=Date.now();
  try{
    await libraryRegistration.update();
    if(manual)announce('Checked for library updates. New releases load automatically.');
  }catch{
    if(manual)announce('Unable to check for updates. Your cached readings remain available.');
  }
}
if('serviceWorker' in navigator && window.isSecureContext){
  navigator.serviceWorker.addEventListener('controllerchange',()=>{
    if(!hadController){hadController=true;return;}
    if(updateReload)return;
    updateReload=true;savePosition();window.location.reload();
  });
  navigator.serviceWorker.register('./sw.js',{scope:'./',updateViaCache:'none'}).then(reg=>{
    libraryRegistration=reg;return navigator.serviceWorker.ready;
  }).then(()=>{
    offlineMessage('Reading content is available offline after caching. Library updates are checked online.');
    checkLibraryUpdate();
  }).catch(()=>offlineMessage('Offline caching is not available in this browser.'));
  window.addEventListener('focus',()=>checkLibraryUpdate());
  document.addEventListener('visibilitychange',()=>{if(!document.hidden)checkLibraryUpdate();});
}else offlineMessage('Offline caching is unavailable in this browser or connection context.');
