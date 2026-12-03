import { cx } from '../../utils/cx';

/** A row of mutually exclusive choices. `options` is [{ value, label, Icon? }]. */
export default function SegmentedControl({ label, options, value, onChange, className }) {
  return (
    <div className={cx('segmented', className)} role="group" aria-label={label}>
      {options.map(({ value: optionValue, label: optionLabel, Icon }) => (
        <button
          key={optionValue}
          type="button"
          className={cx('segmented__btn', optionValue === value && 'is-active')}
          aria-pressed={optionValue === value}
          onClick={() => onChange(optionValue)}
        >
          {Icon && <Icon aria-hidden="true" />}
          <span>{optionLabel}</span>
        </button>
      ))}
    </div>
  );
}
