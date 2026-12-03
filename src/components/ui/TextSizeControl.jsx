import { DEFAULT_SCALE_INDEX, TEXT_SCALES } from '../../config/textScale';
import { cx } from '../../utils/cx';

/**
 * A−  [level]  A+ stepper. `value` is an index into TEXT_SCALES and is shown
 * as a level number, so singers can tell each other "use size 6".
 * Tapping the number returns to the default size.
 */
export default function TextSizeControl({ value, onChange, label = 'Text size', compact = false }) {
  const level = value + 1;
  const levels = TEXT_SCALES.length;

  return (
    <div className={cx('text-size', compact && 'text-size--compact')} role="group" aria-label={label}>
      {!compact && (
        <span className="text-size__label" aria-hidden="true">
          {label}
        </span>
      )}
      <button type="button" className="text-size__btn text-size__btn--down" onClick={() => onChange(value - 1)} disabled={value <= 0} aria-label="Smaller text">
        A−
      </button>
      <button
        type="button"
        className="text-size__value"
        onClick={() => onChange(DEFAULT_SCALE_INDEX)}
        aria-label={`${label}: level ${level} of ${levels}. Tap to reset.`}
        title="Tap to reset"
      >
        {level}
      </button>
      <button type="button" className="text-size__btn text-size__btn--up" onClick={() => onChange(value + 1)} disabled={value >= levels - 1} aria-label="Larger text">
        A+
      </button>
    </div>
  );
}
