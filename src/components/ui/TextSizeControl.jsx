import { DEFAULT_SCALE_INDEX, TEXT_SCALES } from '../../config/textScale';

/** A− / A / A+ stepper. `value` is an index into TEXT_SCALES. */
export default function TextSizeControl({ value, onChange, label = 'Text size' }) {
  const isSmallest = value <= 0;
  const isLargest = value >= TEXT_SCALES.length - 1;

  return (
    <div className="text-size" role="group" aria-label={label}>
      <span className="text-size__label" aria-hidden="true">
        {label}
      </span>
      <button type="button" className="text-size__btn text-size__btn--down" onClick={() => onChange(value - 1)} disabled={isSmallest} aria-label="Smaller text">
        A−
      </button>
      <button type="button" className="text-size__btn" onClick={() => onChange(DEFAULT_SCALE_INDEX)} disabled={value === DEFAULT_SCALE_INDEX} aria-label="Reset text size">
        A
      </button>
      <button type="button" className="text-size__btn text-size__btn--up" onClick={() => onChange(value + 1)} disabled={isLargest} aria-label="Larger text">
        A+
      </button>
    </div>
  );
}
