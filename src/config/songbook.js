/** Options for the printable PDF songbook. Lengths are in millimetres unless noted. */
export const PAGE_SIZES = Object.freeze({
  A4: { label: 'A4', width: 210, height: 297 },
  A5: { label: 'A5', width: 148, height: 210 },
});

export const PAGE_MARGIN = 8;

export const DENSITIES = Object.freeze([
  { value: 'comfortable', label: 'Roomy' },
  { value: 'compact', label: 'Compact' },
  { value: 'tight', label: 'Tightest' },
]);

export const COLUMN_OPTIONS = Object.freeze([1, 2, 3].map((count) => ({ value: count, label: String(count) })));

/** Lyrics size in points. */
export const FONT_SIZE = Object.freeze({ min: 6, max: 16, step: 0.5 });

export const DEFAULT_SETTINGS = Object.freeze({
  pageSize: 'A4',
  columns: 2,
  density: 'compact',
  fontSize: 9,
  showHeading: true,
  includeWithoutLyrics: true,
});

const MM_TO_PX = 96 / 25.4;
export const mmToPx = (mm) => mm * MM_TO_PX;
