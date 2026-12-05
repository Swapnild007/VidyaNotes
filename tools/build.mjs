import fs from 'node:fs/promises';
import path from 'node:path';
import { createHash } from 'node:crypto';
import { root, loadContent, assertContent, releaseReport } from './model.mjs';

const data = await loadContent();
assertContent(data);
const report = releaseReport(data);
const dist = path.join(root, 'dist');
const site = path.join(root, 'site');
const assets = await fs.readdir(path.join(site, 'assets'));
const hash = createHash('sha256');
for (const file of [...(await fs.readdir(site)).filter(x => x !== 'assets').sort(), ...assets.sort().map(x => 'assets/' + x)]) {
  hash.update(file); hash.update(await fs.readFile(path.join(site, file)));
}
hash.update(JSON.stringify(data.catalog));
hash.update(JSON.stringify(data.lessons));
hash.update(JSON.stringify(data.sources));
hash.update(data.blueprint);
hash.update(await fs.readFile(path.join(root,'tools/build.mjs')));
hash.update(await fs.readFile(path.join(root,'tools/model.mjs')));
const version = hash.digest('hex').slice(0, 16);

// Build only within the known project directory; no operational or system files are copied.
await fs.rm(dist, { recursive: true, force: true });
await fs.cp(site, dist, { recursive: true });
const appData = {
  catalog: data.catalog.tracks.map(track => ({
    ...track,
    // Never use planned topics as fake lessons. The full roadmap stays in the repository.
    modules: track.modules.filter(m => m.lessons.length > 0)
  })),
  lessons: data.lessons, sources: data.sources, version,
  releaseReady: report.ready
};
// Release-specific paths keep HTML and its JS modules/content coherent across updates.
const releaseDir = 'assets/releases/' + version;
await fs.mkdir(path.join(dist, releaseDir), {recursive:true});
for (const asset of assets) await fs.copyFile(path.join(site,'assets',asset),path.join(dist,releaseDir,asset));
await fs.writeFile(path.join(dist,releaseDir,'content.js'), 'export const DATA = ' + JSON.stringify(appData) + ';\n');
const indexPath=path.join(dist,'index.html');
const indexHtml=(await fs.readFile(indexPath,'utf8')).replaceAll('./assets/app.js','./'+releaseDir+'/app.js').replaceAll('./assets/app.css','./'+releaseDir+'/app.css').replace('<head>','<head>\n  <meta name="vidyanotes-version" content="'+version+'">');
const shellFile='release-'+version+'.html';
await fs.writeFile(indexPath,indexHtml);
// Stable recovery entry: legacy workers only intercepted root/index.html.
await fs.writeFile(path.join(dist,'latest.html'),indexHtml);
await fs.writeFile(path.join(dist,shellFile),indexHtml);
await fs.writeFile(path.join(dist, '.nojekyll'), '');
const staticFiles = [shellFile,'manifest.webmanifest','assets/logo.svg', ...assets.map(f=>releaseDir+'/'+f), releaseDir+'/content.js'];
const sw = `const VERSION = ${JSON.stringify(version)};
const PREFIX = 'vidyanotes-v1-' + self.registration.scope;
const CACHE = PREFIX + '-' + VERSION;
const INDEX = new URL('index.html', self.registration.scope).href;
const LATEST = new URL('latest.html', self.registration.scope).href;
const SHELL = new URL(${JSON.stringify('release-'+version+'.html')},self.registration.scope).href;
const ASSETS = ${JSON.stringify(staticFiles)};
self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE);
    // Force a fresh install; an HTTP-cached legacy shell is not a valid new release.
    await cache.addAll(ASSETS.map(asset => new Request(new URL(asset,self.registration.scope),{cache:'reload'})));
    await self.skipWaiting();
  })());
});
self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(key => key.startsWith(PREFIX + '-') && key !== CACHE).map(key => caches.delete(key)));
    await self.clients.claim();
  })());
});
self.addEventListener('message', event => {
  if(event.data==='LIBRARY_VERSION'&&event.ports[0])event.ports[0].postMessage(VERSION);
});
self.addEventListener('fetch', event => {
  const req = event.request;
  const url = new URL(req.url);
  if (req.method !== 'GET' || url.origin !== self.location.origin || !url.href.startsWith(self.registration.scope)) return;
  if (req.mode === 'navigate') {
    if (url.pathname !== new URL(self.registration.scope).pathname && url.pathname !== new URL(INDEX).pathname && url.pathname !== new URL(LATEST).pathname) return;
    event.respondWith((async () => {
      const cache = await caches.open(CACHE);
      // Online navigation checks the server. Keep the installed shell as an
      // atomic offline snapshot instead of mixing it with a newer release.
      try {
        const response = await fetch(req,{cache:'no-store'});
        if (response.ok && (await response.clone().text()).includes('name="vidyanotes-version" content="'+VERSION+'"')) return response;
      } catch {}
      return await cache.match(SHELL) || Response.error();
    })());
    return;
  }
  const known = ASSETS.some(asset => new URL(asset, self.registration.scope).href === url.href);
  if (!known) return;
  event.respondWith((async () => {
    const cache = await caches.open(CACHE);
    return await cache.match(req) || await fetch(req);
  })());
});\n`;
await fs.writeFile(path.join(dist, 'sw.js'), sw);
await fs.writeFile(path.join(dist, 'build-info.json'), JSON.stringify({version, releaseReady: report.ready, modules: report.modules, authoredModules: report.authoredModules, lessons: report.lessons}, null, 2));
console.log('Built VidyaNotes ' + version + ' with ' + report.lessons + ' authored lessons. Release ready: ' + report.ready);
