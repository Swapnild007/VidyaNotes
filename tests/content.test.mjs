import test from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { loadContent, validateContent, releaseReport, roadmapFromBlueprint } from '../tools/model.mjs';
import { lessonToText, esc, safeRef, createSearchIndex, searchLessons, routeFromHash } from '../site/assets/format.js';
import { normalizeState, createStore } from '../site/assets/state.js';

const data = await loadContent();
test('all six tracks and all approved modules exist in order',()=>{
  assert.deepEqual(data.catalog.tracks.map(t=>t.id),['ai','web','excel','powerbi','tableau','python']);
  assert.equal(data.catalog.tracks.reduce((s,t)=>s+t.modules.length,0),roadmapFromBlueprint(data.blueprint).reduce((s,t)=>s+t.titles.length,0));
  assert.deepEqual(validateContent(data),[]);
});
test('incomplete curriculum cannot publish',()=>{
  const incomplete=structuredClone(data);
  const module=incomplete.catalog.tracks[0].modules[0];
  module.status='drafted';
  assert.equal(releaseReport(incomplete).ready,false);
  const fake=structuredClone(data);
  for(const t of fake.catalog.tracks)for(const m of t.modules){m.status='published';delete m.review;}
  assert.equal(releaseReport(fake).ready,false);
  assert.ok(validateContent(fake).some(x=>x.includes('lacks verified syllabus coverage')));
});
test('missing prerequisite is rejected',()=>{
  const copy=structuredClone(data); copy.lessons[0].prerequisites.push('missing-background');
  assert.ok(validateContent(copy).some(x=>x.includes('Missing internal prerequisite')));
});
test('duplicate prose and unsupported block types are rejected',()=>{
  const copy=structuredClone(data); const p=copy.lessons[0].sections[0].blocks.find(b=>b.type==='paragraph');
  copy.lessons[1].sections[0].blocks.push(p,{type:'quiz',prompt:'not allowed'});
  const errors=validateContent(copy);
  assert.ok(errors.some(x=>x.includes('Duplicated teaching paragraph')));
  assert.ok(errors.some(x=>x.includes('learner-assessment block')));
});
test('roadmap cannot silently drop unimplemented modules',()=>{
  const copy=structuredClone(data); copy.catalog.tracks[0].modules.pop();
  assert.ok(validateContent(copy).some(x=>x.includes('Roadmap coverage differs')));
});
test('copy notes retains every heading, summary, glossary, table, solved example and code output',()=>{
  for (const lesson of data.lessons) {
    for(const mode of ['full','notebook']){
      const text=lessonToText(lesson,mode);
      assert.ok(text.includes(lesson.title)&&text.includes('Summary')&&text.includes('Glossary'));
      for(const section of lesson.sections){
        assert.ok(text.includes(section.title));
        for(const b of section.blocks)if(b.type==='code'){
          assert.ok(text.includes(b.source));
          if(b.output)assert.ok(text.includes(b.output));
        }else if(b.type==='example')assert.ok(text.includes(b.result));
        else if(b.type==='table')assert.ok(text.includes(b.headers.join(' | ')));
        else if(b.type==='diagram')assert.ok(text.includes(b.steps[0].text));
      }
      if(mode==='notebook')for(const s of lesson.sections)for(const n of s.notes)assert.ok(text.includes(n));
    }
  }
});
test('search looks at both note views and sorts title matches first',()=>{
  const index=createSearchIndex(data.catalog.tracks,data.lessons);
  assert.equal(searchLessons(index,'mixed cell references')[0].lesson.id,'excel-references');
  assert.ok(searchLessons(index,'distribution shift').some(x=>x.lesson.id==='ai-reliability-and-ethics'));
  assert.ok(searchLessons(index,'http').some(x=>x.lesson.id==='web-dns-http'));
  assert.deepEqual(searchLessons(index,'<script> no-such-topic-zzzzz'),[]);
});
test('routes are strict local paths; user-controlled text and citation URLs are escaped',()=>{
  assert.deepEqual(routeFromHash('#/read/excel-references'),{kind:'read',id:'excel-references'});
  assert.equal(routeFromHash('#/read/<script>').kind,'missing');
  assert.equal(routeFromHash('#/lab').kind,'missing');
  assert.equal(safeRef('javascript:alert(1)'),'');
  assert.equal(safeRef('https://user:password@example.com'),'');
  assert.equal(esc('<script>"&\'</script>'),'&lt;script&gt;&quot;&amp;&#39;&lt;/script&gt;');
});
test('normalization limits invalid local state and preserves notes without injecting markup',()=>{
  const state=normalizeState({theme:'broken',font:'huge',mode:'quiz',bookmarks:['python-files-tools','python-files-tools','x y'],notes:{'python-files-tools':'<img onerror=alert(1)>'},positions:{'python-files-tools':-10}});
  assert.equal(state.theme,'light');assert.equal(state.mode,'full');assert.equal(state.font,'regular');
  assert.deepEqual(state.bookmarks,['python-files-tools']);assert.equal(state.positions['python-files-tools'],0);
  assert.equal(esc(state.notes['python-files-tools']),'&lt;img onerror=alert(1)&gt;');
});
test('local state survives reopening; merging backup never overwrites existing notes',()=>{
  const disk=new Map();
  const storage={getItem:k=>disk.get(k),setItem:(k,v)=>disk.set(k,v)};
  const s=createStore(storage);s.update(d=>{d.notes['python-files-tools']='local';d.bookmarks.push('python-files-tools');d.positions['python-files-tools']=1240;d.lastRead='python-files-tools';});
  const reopened=createStore(storage);assert.equal(reopened.state.notes['python-files-tools'],'local');assert.equal(reopened.state.positions['python-files-tools'],1240);
  reopened.merge({version:1,bookmarks:['excel-grid'],notes:{'python-files-tools':'incoming','excel-grid':'new'},positions:{'python-files-tools':4}});
  assert.equal(reopened.state.notes['python-files-tools'],'local');assert.equal(reopened.state.notes['excel-grid'],'new');
  assert.ok(reopened.state.bookmarks.includes('excel-grid'));assert.equal(reopened.state.positions['python-files-tools'],1240);
  assert.throws(()=>reopened.merge({version:2}),/supported/);
});
test('storage failure preserves a usable in-memory session',()=>{
  const s=createStore({getItem(){throw Error('blocked')},setItem(){throw Error('blocked')}});
  s.update(d=>d.notes['python-files-tools']='session');
  assert.equal(s.available,false);assert.equal(s.state.notes['python-files-tools'],'session');
});
test('every marked Python demonstration executes and matches the authored output',()=>{
  let count=0;
  for(const lesson of data.lessons)for(const section of lesson.sections)for(const block of section.blocks){
    if(block.type==='code'&&block.verification==='python'){
      const output=execFileSync('python',['-I','-c',block.source],{timeout:2500,encoding:'utf8'}).trimEnd();
      assert.equal(output,block.output.trimEnd(),lesson.id);count++;
    }
  }
  assert.ok(count>=4);
});
test('sample arithmetic for spreadsheet, BI, Tableau, and AI evaluation is independently reconciled',()=>{
  assert.deepEqual([3*20,2*60,1*35],[60,120,35]);
  assert.equal(800*.25,200);
  assert.equal((15.5-9),6.5);
  assert.equal(3*200*(1-.1)+2*150,840);
  assert.deepEqual([100,250,400].map(n=>n*.05),[5,12.5,20]);
  assert.deepEqual([[4,2],[4,3],[5,2],[5,3]].map(([a,b])=>a*b),[8,12,10,15]);
  assert.equal(300+100+150+60,610);assert.equal(100+150+60,310);assert.equal(100+150,250);
  assert.deepEqual([20+40,35,15],[60,35,15]);assert.equal(20+40+35+15,110);
  assert.equal(4*50,200);assert.equal(Math.abs(200-210),10);
  assert.equal((18+72)/100,.9);assert.equal(18/(18+2),.9);assert.equal((18/(18+8)*100).toFixed(1),'69.2');
});

test('mathematics foundations worked examples reconcile independently',()=>{
  assert.equal(12-2*(3+1),4);
  assert.equal(18/24,0.75); assert.equal(21/24,0.875);
  assert.equal((21/24-18/24)*100,12.5);
  assert.equal(3*((20-5)/3)+5,20);
  assert.deepEqual([-1,0,3].map(x=>2*x+1),[-1,1,7]);
  assert.equal(3*4+2,14);
  assert.deepEqual([0,1,2,3,4].map(n=>2*2**n),[2,4,8,16,32]);
  assert.equal(2**5,32); assert.ok(Math.abs(0.1*0.1-0.01)<1e-12);
  assert.equal(Math.log10(0.1),-1);
  assert.equal((11-5)/(4-1),2); assert.equal(5-2*1,3);
  assert.equal(Math.hypot(4-1,6-2),5);
  assert.deepEqual([(1+4)/2,(2+6)/2],[2.5,4]);
});

// Independent numerical checks for the Excel syllabus; these are not an Excel runtime.
test('Excel covers every approved module and all example references resolve',()=>{
  const track=data.catalog.tracks.find(t=>t.id==='excel');
  assert.equal(track.modules.length,22);
  assert.ok(track.modules.every(m=>m.lessons.length>0));
  assert.ok(data.lessons.filter(l=>l.track==='excel').length>=25);
});
test('Independent reconciliation of Excel worked examples',()=>{
  const sum=a=>a.reduce((p,c)=>p+c,0);
  const a=[10,20,0];assert.equal(sum(a),30);assert.equal(sum(a)/a.length,10);
  assert.equal(sum([30,40]),70);assert.equal(70/2,35);
  assert.equal('WEST-0042'.split('-')[1],'0042');
  assert.equal((Date.UTC(2026,0,6,3,30)-Date.UTC(2026,0,5,22))/3600000,5.5);
  assert.equal(new Date(Date.UTC(2026,2,0)).getUTCDate(),28);
  assert.equal(new Map([['P01',12],['P02',25],['P03',40]]).get('P02'),25);
  assert.deepEqual([...new Set(['A','B','A','C','B'])].sort().reverse(),['C','B','A']);
  assert.deepEqual(Array.from({length:5},(_,i)=>10+2*i),[10,12,14,16,18]);
  assert.equal((2*10+3*20)/(2+3),16);
  assert.equal(2*10+3*20,80);
  assert.equal(sum([20,35,40,15]),110);
  assert.equal(sum([20,30,30,0]),80);assert.equal(80-30,50);
  assert.equal((400-300)/400,.25);
  assert.equal(sum([2,4,6].map(v=>(v-4)**2))/(3-1),4);
  assert.ok(Math.abs(1000*1.05**2-1102.5)<1e-9);
  assert.equal(400/(20-12),50);
  assert.equal(sum([2,3,4,1]),10);
  assert.equal(2*10+3*10+1*25,75);
  assert.equal(sum([10,20,30]),60);
  assert.equal(2*10+3*20+1*20+1*20,120);
  assert.deepEqual([10,20,30].map(q=>[20,25,30].map(p=>q*(p-15)-200)),[[-150,-100,-50],[-100,0,100],[-50,100,250]]);
  assert.equal(2*10+1*30+3*10+2*30,140);
});

test('Excel detailed readings retain substantive explanatory depth',()=>{
  const excel=data.lessons.filter(l=>l.track==='excel');
  assert.ok(excel.length>=25);
  for(const lesson of excel){
    const prose=lesson.sections.flatMap(s=>s.blocks.filter(b=>b.type==='paragraph').map(b=>b.text)).join(' ');
    assert.ok(prose.trim().split(/\s+/u).length>=500,lesson.id+' lacks explanatory depth');
    assert.ok(lesson.sections.length>=7,lesson.id+' lacks sectional development');
  }
});
test('expanded Excel figures reconcile independently',()=>{
  assert.equal(3*10+2*40+4*15,170);assert.equal(3*10+3*40+4*15,210);
  assert.equal(1234.5*2,2469);assert.equal(2*150+3*80,540);
  assert.equal(5*40*.9*1.05,189);assert.ok(Math.abs(6*40*.9*1.05-226.8)<1e-9);
  assert.deepEqual([2,4,6].map(q=>[10,15,20].map(p=>q*p)),[[20,30,40],[40,60,80],[60,90,120]]);
  assert.equal((20+240)/10,26);assert.equal(120+90-70,140);
  assert.equal(50+60+10+30,150);assert.equal(150+25,175);
  assert.equal((2500-1900)/2500,.24);
  const vals=[2,4,4,6,8,12];assert.equal(vals.reduce((a,b)=>a+b,0)/vals.length,6);assert.equal(vals.reduce((a,b)=>a+(b-6)**2,0)/5,12.8);
  assert.equal((5*10+3*25)/8,15.625);assert.equal(65*8-400,120);
  assert.deepEqual([40,50,60].map(q=>[18,20,22].map(p=>q*(p-12)-400)),[[-160,-80,0],[-100,0,100],[-40,80,200]]);
});
