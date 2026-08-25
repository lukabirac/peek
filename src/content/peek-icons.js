/**
 * Peek — icon set.
 * 16×16 on a 16-unit grid, 1.6 stroke, round caps/joins: close to the
 * SF-Symbols weight Arc's chrome uses, so the toolbar reads as native.
 */
globalThis.__PEEK__ = globalThis.__PEEK__ || {};

const wrap = (d) =>
  `<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" ` +
  `stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;

globalThis.__PEEK__.ICONS = {
  close: wrap('<path d="M4.3 4.3l7.4 7.4M11.7 4.3l-7.4 7.4"/>'),

  /* Two offset sheets — copy the current Peek URL. */
  copy: wrap(
    '<rect x="5.2" y="5.2" width="7.8" height="7.8" rx="1.7"/>' +
      '<path d="M10.8 5.2V4.7A1.7 1.7 0 0 0 9.1 3H4.7A1.7 1.7 0 0 0 3 4.7v4.4a1.7 1.7 0 0 0 1.7 1.7h.5"/>'
  ),

  check: wrap('<path d="m3.4 8.2 2.8 2.8 6.4-6.4"/>'),

  /* Four corner brackets — the expand glyph Arc uses for "make this a tab". */
  promote: wrap(
    '<path d="M6.1 2.6H2.6v3.5"/><path d="M9.9 2.6h3.5v3.5"/>' +
      '<path d="M6.1 13.4H2.6V9.9"/><path d="M9.9 13.4h3.5V9.9"/>'
  ),

  /* A pane divided down the middle. */
  split: wrap(
    '<rect x="2.2" y="3.2" width="11.6" height="9.6" rx="2.1"/><path d="M8 3.2v9.6"/>'
  ),

  peek: wrap(
    '<rect x="1.6" y="3.4" width="12.8" height="9.2" rx="2.2"/>' +
      '<path d="M4.6 1.6h6.8"/>'
  ),
};
