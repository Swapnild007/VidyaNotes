const KEY = 'vidyanotes.state.v1';
const object = v => v && typeof v === 'object' && !Array.isArray(v);
const enumOr = (v, choices, fallback) => choices.includes(v) ? v : fallback;
const validPosition = n => Number.isFinite(n) ? Math.max(0, Math.min(1000000, Math.round(n))) : 0;
const isSafeId = id => typeof id === 'string' && /^[a-z][a-z0-9-]{1,79}$/.test(id);
export function normalizeState(input) {
  const src = object(input) ? input : {};
  const notes = Object.create(null);
  const positions = Object.create(null);
  for (const [id,value] of Object.entries(object(src.notes) ? src.notes : {}).slice(0,2000)) {
    if (isSafeId(id) && typeof value === 'string') notes[id] = value.slice(0,120000);
  }
  for (const [id,value] of Object.entries(object(src.positions) ? src.positions : {}).slice(0,2000)) {
    if (isSafeId(id)) positions[id] = validPosition(value);
  }
  return {version:1,
    theme:enumOr(src.theme,['light','paper','dark'],'light'),
    font:enumOr(src.font,['compact','regular','large'],'regular'),
    mode:enumOr(src.mode,['full','notebook'],'full'),
    bookmarks:[...new Set(Array.isArray(src.bookmarks) ? src.bookmarks.filter(isSafeId) : [])].slice(0,2000),
    notes,positions,lastRead:isSafeId(src.lastRead) ? src.lastRead : null
  };
}
export function createStore(storage) {
  let state;
  let available = true;
  try { state = normalizeState(JSON.parse(storage?.getItem(KEY) || '{}')); }
  catch { state=normalizeState({}); available=false; }
  function save() {
    try {
      if (!storage) {available=false; return false;}
      storage.setItem(KEY,JSON.stringify(state));
      available=true;
      return true;
    } catch {available=false; return false;}
  }
  return {
    get state() {return state;},
    get available() {return available;},
    save,
    update(fn) {fn(state); save();},
    merge(imported) {
      if (!object(imported) || imported.version !== 1 || !Array.isArray(imported.bookmarks) || !object(imported.notes) || !object(imported.positions)) throw new Error('Not a supported VidyaNotes backup.');
      const other = normalizeState(imported);
      state = normalizeState({...other,...state,
        lastRead:state.lastRead || other.lastRead,
        bookmarks:[...other.bookmarks,...state.bookmarks],
        notes:{...other.notes,...state.notes},
        positions:{...other.positions,...state.positions}});
      save();
    }
  };
}
