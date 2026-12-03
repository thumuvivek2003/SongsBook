/** Font-size multipliers offered by the A− / A / A+ control. */
export const TEXT_SCALES = Object.freeze([0.85, 1, 1.15, 1.3, 1.5, 1.75, 2]);
export const DEFAULT_SCALE_INDEX = 1;

export const clampScaleIndex = (index) =>
  Math.min(TEXT_SCALES.length - 1, Math.max(0, Number.isInteger(index) ? index : DEFAULT_SCALE_INDEX));
