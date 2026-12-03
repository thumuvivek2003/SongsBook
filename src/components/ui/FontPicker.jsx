import { LuType } from 'react-icons/lu';
import { fontStack, getFont, TELUGU_FONTS } from '../../config/fonts';
import { cx } from '../../utils/cx';

/**
 * Chooses the Telugu typeface. The control previews the selected font on itself.
 * `iconOnly` shows just a round icon button; tapping it opens the same native list.
 */
export default function FontPicker({ value, onChange, id = 'font-picker', iconOnly = false }) {
  return (
    <label className={cx('font-picker', iconOnly && 'font-picker--icon')} htmlFor={id} title="Telugu font">
      <LuType aria-hidden="true" />
      <span className="visually-hidden">Telugu font</span>
      <select id={id} value={value} onChange={(event) => onChange(event.target.value)} style={{ fontFamily: fontStack(getFont(value)) }}>
        {TELUGU_FONTS.map((font) => (
          <option key={font.id} value={font.id}>
            {font.label} — {font.hint}
          </option>
        ))}
      </select>
    </label>
  );
}
