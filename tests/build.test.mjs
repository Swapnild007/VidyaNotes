import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import { execFileSync, spawnSync } from 'node:child_process';
import path from 'node:path';
import { root, loadContent, releaseReport } from '../tools/model.mjs';
const expectedReport=releaseReport(await loadContent());
execFileSync(process.execPath,['tools/build.mjs'],{cwd:root,stdio:'pipe'});
const dist=path.join(root,'dist');
const read=(p)=>fs.readFile(path.join(dist,p),'utf8');
const version=JSON.parse(await read('build-info.json')).version;
const releaseDir='assets/releases/'+version;
test('build is static and compatible with a GitHub Pages project subdirectory',async()=>{
  const html=await read('index.html');
  assert.ok(html.includes('src="./'+releaseDir+'/app.js"'));
  assert.ok(html.includes('href="./'+releaseDir+'/app.css"'));
  assert.ok(html.includes('name="vidyanotes-version" content="'+version+'"'));
  assert.equal(await read('release-'+version+'.html'),html);
  assert.equal(await read('latest.html'),html);
  assert.match(html,/Content-Security-Policy/);
  assert.doesNotMatch(html,/(?:src|href)="https?:\/\//);
  await fs.access(path.join(dist,'.nojekyll'));
  const manifest=JSON.parse(await read('manifest.webmanifest'));
  assert.equal(manifest.scope,'./');assert.equal(manifest.start_url,'./');
});
test('all shipped content corresponds to real lessons, not roadmap placeholders',async()=>{
  const js=await read(releaseDir+'/content.js');
  const content=JSON.parse(js.slice('export const DATA = '.length).trim().replace(/;$/,''));
  assert.equal(content.catalog.length,6);
  assert.ok(content.catalog.every(t=>t.modules.every(m=>m.lessons.length>0)));
  assert.equal(content.catalog.reduce((n,t)=>n+t.modules.reduce((a,m)=>a+m.lessons.length,0),0),content.lessons.length);
  const build=JSON.parse(await read('build-info.json'));assert.equal(build.releaseReady,expectedReport.ready);assert.equal(content.releaseReady,expectedReport.ready);
});
test('offline worker precaches only local application assets, including lesson data',async()=>{
  const sw=await read('sw.js');assert.ok(sw.includes(releaseDir+'/content.js'));assert.ok(sw.includes('self.skipWaiting()'));assert.ok(sw.includes("fetch(req,{cache:'no-store'})"));assert.match(sw,/cache\.addAll/);
  assert.doesNotMatch(sw,/https?:\/\//);
  for(const p of ['index.html','assets/logo.svg',...['app.js','app.css','content.js','state.js','format.js','icons.js'].map(x=>releaseDir+'/'+x),'sw.js'])await fs.access(path.join(dist,p));
});
test('unfinished release command is nonzero; CI output advertises release_ready=false',()=>{
  const gated=spawnSync(process.execPath,['tools/release-check.mjs'],{cwd:root,encoding:'utf8'});
  assert.equal(gated.status,expectedReport.ready?0:1);if(!expectedReport.ready)assert.match(gated.stderr,/Publication blocked/);
  const output=execFileSync(process.execPath,['tools/release-check.mjs','--github-output'],{cwd:root,encoding:'utf8'});
  assert.equal(output.trim(),'release_ready='+expectedReport.ready);
});
