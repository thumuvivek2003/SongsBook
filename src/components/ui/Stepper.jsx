import { LuMinus, LuPlus } from 'react-icons/lu';

/** − value + control for a bounded number. */
export default function Stepper({ label, value, onChange, min, max, step = 1, format = String }) {
  const clamp = (next) => Math.min(max, Math.max(min, Math.round(next / step) * step));

  return (
    <div className="stepper" role="group" aria-label={label}>
      <button type="button" className="stepper__btn" onClick={() => onChange(clamp(value - step))} disabled={value <= min} aria-label={`Decrease ${label}`}>
        <LuMinus aria-hidden="true" />
      </button>
      <output className="stepper__value" aria-live="polite">
        {format(value)}
      </output>
      <button type="button" className="stepper__btn" onClick={() => onChange(clamp(value + step))} disabled={value >= max} aria-label={`Increase ${label}`}>
        <LuPlus aria-hidden="true" />
      </button>
    </div>
  );
}
