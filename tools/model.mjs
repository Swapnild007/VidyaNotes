import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

export const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const ids = ['ai', 'web', 'excel', 'powerbi', 'tableau', 'python'];
const idPattern = /^[a-z][a-z0-9-]{1,79}$/;
const states = ['planned', 'drafted', 'reviewed', 'published'];
const isText = (v) => typeof v === 'string' && v.trim().length > 0;
const arr = (v) => Array.isArray(v) ? v : [];
const wordCount = (text) => String(text).trim().split(/\s+/u).filter(Boolean).length;
const obj = (v) => v && typeof v === 'object' && !Array.isArray(v);
const date = (s) => /^\d{4}-\d{2}-\d{2}$/.test(s || '') && !Number.isNaN(Date.parse(s));

async function readJSON(rel) {
  return JSON.parse(await fs.readFile(path.join(root, rel), 'utf8'));
}

export async function loadContent() {
  const catalog = await readJSON('content/catalog.json');
  const sources = await readJSON('content/sources.json');
  const lessons = [];
  const files = (await fs.readdir(path.join(root, 'content/lessons'))).filter(x => x.endsWith('.json')).sort();
  for (const file of files) {
    const content = await readJSON('content/lessons/' + file);
    if (!Array.isArray(content)) throw new Error(file + ' must contain an array of lessons');
    lessons.push(...content);
  }
  const blueprint = await fs.readFile(path.join(root, 'CURRICULUM.md'), 'utf8');
  return { catalog, sources, lessons, blueprint };
}

export function roadmapFromBlueprint(blueprint) {
  const section = blueprint.split('## 3. Curriculum map')[1]?.split('## 4.')[0];
  if (!section) throw new Error('CURRICULUM.md is missing its approved curriculum map.');
  return section.split(/^### \d+ — /m).slice(1).map((part, i) => ({
    id: ids[i],
    titles: part.split('\n').filter(line => line.startsWith('- ')).map(line => line.slice(2).trim().replace(/\.+$/, ''))
  }));
}

export function lessonText(lesson) {
  return [
    lesson.title, lesson.introduction,
    ...arr(lesson.sections).flatMap(section => [
      section.title,
      ...arr(section.notes),
      ...arr(section.blocks).map(block => JSON.stringify(block))
    ]),
    ...arr(lesson.summary),
    ...arr(lesson.glossary).map(term => term.term + ' ' + term.definition)
  ].join(' ');
}

export function validateContent(data) {
  const errors = [];
  const check = (condition, message) => { if (!condition) errors.push(message); };
  const { catalog, lessons, sources, blueprint } = data;
  const tracks = arr(catalog?.tracks);
  check(catalog?.schemaVersion === 1, 'Unsupported catalog schema.');
  check(tracks.length === ids.length && tracks.every((t,i) => t.id === ids[i]), 'All six subject families must exist in order.');
  const roadmap = roadmapFromBlueprint(blueprint);
  check(roadmap.length === ids.length, 'Approved roadmap must contain all six families.');
  const modules = new Map();
  for (const [ti, track] of tracks.entries()) {
    check(isText(track.title) && isText(track.description) && idPattern.test(track.icon || '') && idPattern.test(track.color || ''), 'Missing track metadata: ' + track.id);
    const expected = roadmap[ti]?.titles || [];
    check(arr(track.modules).length === expected.length, 'Roadmap coverage differs: ' + track.id);
    for (const [i, module] of arr(track.modules).entries()) {
      const key = track.id + '-' + String(i + 1).padStart(2, '0');
      check(module.id === key && !modules.has(module.id), 'Invalid/duplicate module ID: ' + module.id);
      check(module.order === i + 1 && module.title === expected[i], 'Module differs from approved blueprint: ' + key);
      check(states.includes(module.status), 'Unknown module status: ' + key);
      check(Array.isArray(module.lessons) && new Set(module.lessons).size === module.lessons.length, 'Invalid lesson references in ' + key);
      check(module.status === 'planned' ? arr(module.lessons).length === 0 : arr(module.lessons).length > 0, 'Module status misrepresents content: ' + key);
      modules.set(module.id, { ...module, track: track.id });
    }
  }
  const sourceMap = new Map();
  for (const source of arr(sources)) {
    check(isText(source.id) && !sourceMap.has(source.id), 'Invalid or repeated source ID: ' + source.id);
    let validUrl = false;
    try { const u = new URL(source.url); validUrl = u.protocol === 'https:' && !u.username && !u.password; } catch {}
    check(validUrl && isText(source.title) && isText(source.scope) && date(source.consulted), 'Invalid reference metadata: ' + source.id);
    sourceMap.set(source.id, source);
  }
  const lessonMap = new Map();
  const intros = new Set();
  const paragraphSet = new Set();
  const permittedBlocks = ['paragraph','definition','diagram','table','example','code','callout'];
  for (const lesson of arr(lessons)) {
    const prefix = lesson.id + ': ';
    const module = modules.get(lesson.module);
    check(idPattern.test(lesson.id || '') && !lessonMap.has(lesson.id), prefix + 'Invalid or duplicate lesson ID.');
    check(module && module.track === lesson.track && module.lessons.includes(lesson.id), prefix + 'Lesson not registered in correct module.');
    check(isText(lesson.title) && isText(lesson.level) && wordCount(lesson.introduction) >= 20, prefix + 'Missing substantive introduction.');
    check(!intros.has(lesson.introduction), prefix + 'Repeated introduction.');
    intros.add(lesson.introduction);
    check(Array.isArray(lesson.prerequisites) && new Set(lesson.prerequisites).size === lesson.prerequisites.length, prefix + 'Invalid prerequisites.');
    check(arr(lesson.sections).length >= 3, prefix + 'Fewer than three substantive sections.');
    check(arr(lesson.summary).length >= 3 && arr(lesson.summary).every(isText), prefix + 'Missing summary.');
    check(arr(lesson.glossary).length >= 3 && arr(lesson.glossary).every(g => isText(g.term) && isText(g.definition)), prefix + 'Incomplete glossary.');
    check(arr(lesson.references).length > 0 && arr(lesson.references).every(r => sourceMap.has(r.id) && isText(r.topic)), prefix + 'Missing lesson-level sources.');
    check(['drafted','reviewed','published'].includes(lesson.review?.status), prefix + 'Invalid review state.');
    check(['pending','passed'].includes(lesson.review?.technicalReview) && ['pending','passed'].includes(lesson.review?.editorialReview), prefix + 'Missing review decisions.');
    const has = new Set();
    let prose = wordCount(lesson.introduction);
    for (const section of arr(lesson.sections)) {
      check(isText(section.title) && arr(section.notes).length > 0 && arr(section.notes).every(isText), prefix + 'Missing notebook notes.');
      check(arr(section.blocks).length > 0, prefix + 'Empty section.');
      for (const block of arr(section.blocks)) {
        has.add(block.type);
        check(obj(block) && permittedBlocks.includes(block.type), prefix + 'Unexpected or learner-assessment block.');
        switch (block.type) {
          case 'paragraph':
            check(isText(block.text) && wordCount(block.text) >= 12, prefix + 'Trivial explanation.');
            check(block.text !== lesson.introduction && !paragraphSet.has(block.text), prefix + 'Duplicated teaching paragraph.');
            paragraphSet.add(block.text);
            prose += wordCount(block.text);
            break;
          case 'definition': check(isText(block.term) && isText(block.text), prefix + 'Invalid definition.'); prose += wordCount(block.text); break;
          case 'diagram':
            check(isText(block.title) && arr(block.steps).length >= 2 && arr(block.steps).every(s => isText(s.title) && isText(s.text)), prefix + 'Incomplete diagram/text alternative.');
            break;
          case 'table':
            check(isText(block.title) && arr(block.headers).length >= 2 && arr(block.headers).every(isText) && arr(block.rows).length > 0 && arr(block.rows).every(r => Array.isArray(r) && r.length === block.headers.length && r.every(isText)), prefix + 'Invalid table.');
            break;
          case 'example':
            check(isText(block.title) && arr(block.steps).length >= 2 && arr(block.steps).every(isText) && isText(block.result), prefix + 'Unsolved example.');
            prose += arr(block.steps).reduce((n,s) => n+wordCount(s), 0) + wordCount(block.result);
            break;
          case 'code':
            check(idPattern.test(block.language || '') && isText(block.source) && typeof block.output === 'string' && isText(block.explanation), prefix + 'Incomplete code example.');
            check(!block.verification || block.verification === 'python', prefix + 'Unknown code verification kind.');
            prose += wordCount(block.explanation);
            break;
          case 'callout':
            check(isText(block.title) && isText(block.text), prefix + 'Incomplete explanation callout.');
            prose += wordCount(block.text);
            break;
        }
      }
    }
    check(prose >= 220, prefix + 'Explanatory depth is insufficient for a real lesson.');
    check(has.has('table') || has.has('diagram'), prefix + 'Missing explanatory visual structure.');
    check(has.has('example') || has.has('code'), prefix + 'Missing solved demonstration.');
    check(has.has('callout'), prefix + 'Missing limitations/common mistakes.');
    lessonMap.set(lesson.id, lesson);
  }
  for (const module of modules.values()) {
    check(arr(module.lessons).every(id => lessonMap.has(id)), 'Missing authored lesson in ' + module.id);
    if (module.status === 'published') {
      check(module.review?.scopeValidated === true && isText(module.review?.reviewer) && date(module.review?.date) && isText(module.review?.evidence), 'Published module lacks verified syllabus coverage: ' + module.id);
      check(module.lessons.every(id => lessonMap.get(id)?.review?.status === 'published'), 'Published module contains unpublished lesson: ' + module.id);
    }
  }
  for (const lesson of arr(lessons)) {
    check(arr(lesson.prerequisites).every(id => id !== lesson.id && lessonMap.has(id)), 'Missing internal prerequisite: ' + lesson.id);
  }
  const active = new Set(), visited = new Set();
  function visit(id) {
    if (active.has(id)) { errors.push('Circular prerequisite: ' + id); return; }
    if (visited.has(id)) return;
    active.add(id);
    for (const p of arr(lessonMap.get(id)?.prerequisites)) visit(p);
    active.delete(id); visited.add(id);
  }
  for (const id of lessonMap.keys()) visit(id);
  return errors;
}

export function releaseReport(data) {
  const modules = data.catalog.tracks.flatMap(t => t.modules);
  const errors = validateContent(data);
  const unfinishedModules = modules.filter(m => m.status !== 'published');
  const unfinishedLessons = data.lessons.filter(l =>
    l.review?.status !== 'published' || l.review?.editorialReview !== 'passed' ||
    l.review?.technicalReview !== 'passed' || !isText(l.review?.reviewer) ||
    !date(l.review?.date) || !isText(l.review?.evidence));
  return {
    ready: errors.length === 0 && unfinishedModules.length === 0 && unfinishedLessons.length === 0,
    modules: modules.length,
    authoredModules: modules.filter(m => m.lessons.length > 0).length,
    lessons: data.lessons.length,
    publishedModules: modules.filter(m => m.status === 'published').length,
    reviewedLessons: data.lessons.length - unfinishedLessons.length,
    unfinishedModules: unfinishedModules.map(m => m.id),
    unfinishedLessons: unfinishedLessons.map(l => l.id),
    errors
  };
}

export function assertContent(data) {
  const problems = validateContent(data);
  if (problems.length) throw new Error('Content validation failed:\n' + problems.join('\n'));
}
