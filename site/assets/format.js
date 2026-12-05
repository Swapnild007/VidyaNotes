export const esc = value => String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

export function safeRef(url) {
  try {
    const parsed = new URL(url);
    if (parsed.protocol === 'https:' && !parsed.username && !parsed.password) return parsed.href;
  } catch {}
  return '';
}

export function routeFromHash(hash) {
  if (!hash || hash === '#' || hash === '#/') return { kind: 'home' };
  if (hash === '#/saved') return { kind: 'saved' };
  const match = /^#\/(course|read)\/([a-z][a-z0-9-]{1,79})$/.exec(hash);
  return match ? {kind: match[1], id: match[2]} : {kind:'missing'};
}

const listing = list => list.map(x => '- ' + x).join('\n');
export function blockText(block) {
  switch (block.type) {
    case 'paragraph': return block.text;
    case 'definition': return block.term + ': ' + block.text;
    case 'diagram': return block.title + '\n' + block.steps.map((s,i) => (i+1) + '. ' + s.title + ' — ' + s.text).join('\n');
    case 'table': return block.title + '\n' + [block.headers, ...block.rows].map(r => r.join(' | ')).join('\n');
    case 'example': return block.title + '\n' + block.steps.map((s,i) => (i+1) + '. ' + s).join('\n') + '\nResult: ' + block.result;
    case 'code': return block.language.toUpperCase() + '\n' + block.source + (block.output ? '\nExpected output:\n' + block.output : '') + '\n' + block.explanation;
    case 'callout': return block.title + ': ' + block.text;
    default: return '';
  }
}

export function lessonToText(lesson, mode = 'notebook') {
  const parts = [lesson.title, lesson.introduction];
  for (const [i, section] of lesson.sections.entries()) {
    parts.push((i+1) + '. ' + section.title);
    if (mode === 'notebook') parts.push(listing(section.notes));
    for (const block of section.blocks) {
      if (mode === 'notebook' && block.type === 'paragraph') continue;
      parts.push(blockText(block));
    }
  }
  parts.push('Summary', listing(lesson.summary), 'Glossary', lesson.glossary.map(g => g.term + ' — ' + g.definition).join('\n'));
  return parts.join('\n\n');
}

const normalized = (s) => String(s || '').normalize('NFKD').toLowerCase().replace(/\p{Mark}/gu,'').replace(/[^\p{L}\p{N}]+/gu, ' ').trim();
export function createSearchIndex(catalog, lessons) {
  const byTrack = new Map(catalog.map(t => [t.id,t]));
  return lessons.map(lesson => {
    const track = byTrack.get(lesson.track);
    const module = track?.modules.find(m => m.id === lesson.module);
    return {lesson,track,module,title:normalized(lesson.title),subject:normalized(track?.title),
      content:normalized(lessonToText(lesson,'full') + ' ' + lessonToText(lesson,'notebook') + ' ' + module?.title)};
  });
}
export function searchLessons(index, query, limit=30) {
  const tokens = [...new Set(normalized(query).split(/\s+/).filter(Boolean))].slice(0,12);
  if (!tokens.length) return [];
  return index.map(entry => {
    let score = 0;
    for (const token of tokens) {
      if (entry.title.includes(token)) score += 8;
      else if (entry.subject.includes(token)) score += 4;
      else if (entry.content.includes(token)) score += 1;
      else return null;
    }
    return {score,entry};
  }).filter(Boolean).sort((a,b) => b.score-a.score || a.entry.lesson.title.localeCompare(b.entry.lesson.title)).slice(0,limit).map(x => x.entry);
}
