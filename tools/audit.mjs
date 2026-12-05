import fs from 'node:fs/promises';
import path from 'node:path';
import { root, loadContent, validateContent, releaseReport } from './model.mjs';
import { esc, safeRef, routeFromHash } from '../site/assets/format.js';

const read=(p)=>fs.readFile(path.join(root,p),'utf8');
const data=await loadContent();
const pkg=JSON.parse(await read('package.json'));
const html=await read('site/index.html');
const app=await read('site/assets/app.js');
const css=await read('site/assets/app.css');
const state=await read('site/assets/state.js');
const worker=await read('dist/sw.js');
const built=JSON.parse(await read('dist/build-info.json'));
const workflow=await read('.github/workflows/verify-and-pages.yml');
const assets=await fs.readdir(path.join(root,'site/assets'));
const runtime=(await Promise.all(assets.filter(x=>x.endsWith('.js')).map(x=>read('site/assets/'+x)))).join('\n');

const report=releaseReport(data);
const checks=[
 ['Complete approved roadmap is tracked without silent removal',validateContent(data).length===0],
 ['No runtime package dependencies or remote module imports',Object.keys(pkg.dependencies||{}).length===0 && !/(?:import|from)\s*['"]https?:/i.test(runtime)],
 ['Learning resources are fully local by default',!/(?:src|href)=["']https?:\/\//i.test(html)&&!/@import|url\(\s*['"]?https?:/i.test(css)&&!/(?:fetch|XMLHttpRequest|WebSocket|EventSource)\s*\(/.test(runtime)],
 ['No dynamic code execution in learner interface',!/\beval\s*\(|\bnew\s+Function\s*\(|document\.write\s*\(/.test(runtime)],
 ['CSP blocks inline scripts, objects and external connections',html.includes("script-src 'self'")&&html.includes("connect-src 'self'")&&html.includes("object-src 'none'")&&!html.includes('unsafe-inline')&&!html.includes('unsafe-eval')],
 ['Escaping and external reference URL validation',esc('<img>')==='&lt;img&gt;'&&safeRef('javascript:alert(1)')===''&&app.includes('rel="noopener noreferrer"')],
 ['Local data namespaced; backup merges preserve existing data',state.includes("'vidyanotes.state.v1'")&&state.includes('notes:{...other.notes,...state.notes}')],
 ['No learner-facing quiz, lab, exam, or authentication routes',['#/lab','#/quiz','#/practice','#/exam','#/login'].every(h=>routeFromHash(h).kind==='missing')],
 ['Topic links and prerequisites resolve to existing internal lessons',data.lessons.every(l=>l.prerequisites.every(id=>data.lessons.some(x=>x.id===id)))],
 ['GitHub Pages-only publication workflow',workflow.includes('actions/deploy-pages@')&&workflow.includes('github-pages')&&!/vercel|netlify/.test(workflow)],
 ['Actions pinned to full revision SHA',Array.from(workflow.matchAll(/uses:\s+([^\s#]+)/g)).every(m=>/@[0-9a-f]{40}$/.test(m[1]))],
 ['Least privilege checkout and deployment scope',workflow.includes('persist-credentials: false')&&/^permissions:\s*\n\s+contents: read/m.test(workflow)&&workflow.includes('pages: write')&&workflow.includes("github.ref == 'refs/heads/main'")&&!workflow.includes('pull_request_target')],
 ['Release status and package gate enforce coverage and review',built.releaseReady===report.ready&&workflow.includes("needs.verify.outputs.release_ready == 'true'")&&workflow.includes('npm run release:check')],
 ['Offline cache restricts resources to same origin and project scope',worker.includes('url.origin !== self.location.origin')&&worker.includes('self.registration.scope')&&worker.includes('assets/releases/')&&worker.includes('/content.js')&&worker.includes('self.skipWaiting()')&&worker.includes("fetch(req,{cache:'no-store'})")]
];
let failures=0;
for(const [i,[name,pass]] of checks.entries()){console.log(String(i+1).padStart(2,'0')+' '+(pass?'PASS':'FAIL')+' '+name);if(!pass)failures++;}
console.log((checks.length-failures)+'/'+checks.length+' baseline checks passed; not a substitute for a full penetration test or editorial review.');
if(failures)process.exitCode=1;
