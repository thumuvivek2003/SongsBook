/**
 * Telugu typefaces offered for lyrics (on screen and in the PDF). All are
 * open-licensed Google Fonts, bundled with the app so they work offline.
 *
 * `scale` evens out their very different natural sizes, so switching fonts
 * doesn't make the text jump bigger or smaller.
 */
export const TELUGU_FONTS = Object.freeze([
  { id: 'noto-sans', label: 'Noto Sans Telugu', hint: 'Clean, modern', family: "'Noto Sans Telugu Variable'", scale: 1 },
  { id: 'mallanna', label: 'Mallanna', hint: 'Friendly, rounded', family: "'Mallanna'", scale: 1.12 },
  { id: 'suranna', label: 'Suranna', hint: 'Classic book style', family: "'Suranna'", scale: 1.16 },
  { id: 'mandali', label: 'Mandali', hint: 'Easy reading', family: "'Mandali'", scale: 1.08 },
  { id: 'ramabhadra', label: 'Ramabhadra', hint: 'Bold, for far reading', family: "'Ramabhadra'", scale: 1.16 },
  { id: 'ntr', label: 'NTR', hint: 'Narrow, saves space', family: "'NTR'", scale: 1.2 },
  { id: 'gurajada', label: 'Gurajada', hint: 'Elegant, compact', family: "'Gurajada'", scale: 1.2 },
  { id: 'noto-serif', label: 'Noto Serif Telugu', hint: 'Traditional serif', family: "'Noto Serif Telugu Variable'", scale: 1 },
  { id: 'anek', label: 'Anek Telugu', hint: 'Sharp, contemporary', family: "'Anek Telugu Variable'", scale: 1.04 },
]);

export const DEFAULT_FONT_ID = TELUGU_FONTS[0].id;

export const getFont = (id) => TELUGU_FONTS.find((font) => font.id === id) ?? TELUGU_FONTS[0];

/** Full CSS font stack for a font: the choice, then safe fallbacks for Telugu and Latin. */
export const fontStack = (font) => `${font.family}, 'Noto Sans Telugu Variable', 'Inter Variable', sans-serif`;
