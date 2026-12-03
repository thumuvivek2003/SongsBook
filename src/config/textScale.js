/** Font-size multipliers behind the numbered text-size control (level 1, 2, 3…). */
export const TEXT_SCALES = Object.freeze([0.8, 0.9, 1, 1.1, 1.25, 1.4, 1.6, 1.8, 2, 2.3]);
export const DEFAULT_SCALE_INDEX = 2;

export const clampScaleIndex = (index) =>
  Math.min(TEXT_SCALES.length - 1, Math.max(0, Number.isInteger(index) ? index : DEFAULT_SCALE_INDEX));
