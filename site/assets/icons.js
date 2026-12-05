// Original thin-line pictograms. No third-party UI or icon assets.
const paths = {
  menu: '<path d="M4 6h16M4 12h16M4 18h16"/>',
  search: '<circle cx="10.8" cy="10.8" r="6.5"/><path d="m16 16 4 4"/>',
  book: '<path d="M12 6C8.5 3.4 5 3.5 2.5 5v14c3-1.7 6.4-1.5 9.5.8 3.1-2.3 6.5-2.5 9.5-.8V5C19 3.5 15.5 3.4 12 6Zm0 0v13.8"/>',
  library: '<path d="M4 4h4v16H4zM10 4h4v16h-4zM16 5l3-1 4 15-3 1z"/>',
  bookmark: '<path d="M6 3h12a1 1 0 0 1 1 1v17l-7-4.4L5 21V4a1 1 0 0 1 1-1Z"/>',
  bookmarkOn: '<path fill="currentColor" stroke="none" d="M6 3h12a1 1 0 0 1 1 1v17l-7-4.4L5 21V4a1 1 0 0 1 1-1Z"/>',
  sliders: '<path d="M4 6h16M4 12h16M4 18h16"/><circle cx="8" cy="6" r="2" fill="var(--surface, white)"/><circle cx="15" cy="12" r="2" fill="var(--surface, white)"/><circle cx="10" cy="18" r="2" fill="var(--surface, white)"/>',
  chevron: '<path d="m9 6 6 6-6 6"/>',
  down: '<path d="m6 9 6 6 6-6"/>',
  left: '<path d="m14 6-6 6 6 6"/>',
  arrow: '<path d="M4 12h15m-6-6 6 6-6 6"/>',
  close: '<path d="m6 6 12 12M18 6 6 18"/>',
  copy: '<rect x="8" y="8" width="13" height="13" rx="2"/><path d="M16 8V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h3"/>',
  note: '<path d="M5 3h12l3 3v14H5zM9 8h6M9 12h7M9 16h5"/>',
  check: '<path d="m5 12 4 4L19 6"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 6v6l4 2"/>',
  neural: '<circle cx="5" cy="6" r="2.2"/><circle cx="5" cy="18" r="2.2"/><circle cx="12" cy="12" r="2.8"/><circle cx="19" cy="6" r="2.2"/><circle cx="19" cy="18" r="2.2"/><path d="m7 7.6 3 2.5M7 16.4l3-2.5m4-3.9 3-2.4m-3 6.1 3 2.7"/>',
  browser: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 8h18m-11 3-3 3 3 3m4-6 3 3-3 3"/>',
  sheet: '<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M4 8h16M4 13h16M11 8v13M4 17h16"/>',
  bars: '<path d="M3 21h18M6 18v-6h3v6zm5 0V7h3v11zm5 0V3h3v15z" stroke-linejoin="round"/>',
  scatter: '<path d="M4 4v16h16"/><circle cx="8" cy="14" r="1.6"/><circle cx="12" cy="10" r="1.6"/><circle cx="17" cy="7" r="1.6"/><circle cx="14" cy="16" r="1.6"/><circle cx="19" cy="11" r="1.6"/>',
  code: '<path d="m8 5-6 7 6 7m8-14 6 7-6 7m-2-15-4 16"/>',
  list: '<path d="M8 6h12M8 12h12M8 18h12"/><circle cx="4" cy="6" r="1"/><circle cx="4" cy="12" r="1"/><circle cx="4" cy="18" r="1"/>',
  external: '<path d="M13 4h7v7m0-7-9 9M20 14v6H4V4h6"/>',
  download: '<path d="M12 3v12m-5-5 5 5 5-5M4 17v4h16v-4"/>',
  info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5m0-8h.01"/>'
};
export const icon = (name, cls = '') =>
  '<svg class="svg-icon '+cls+'" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">'+(paths[name] || paths.book)+'</svg>';
