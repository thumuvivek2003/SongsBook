import { LuType } from 'react-icons/lu';
import { fontStack, getFont, TELUGU_FONTS } from '../../config/fonts';

/** Chooses the Telugu typeface. The control previews the selected font on itself. */
export default function FontPicker({ value, onChange, id = 'font-picker' }) {
  return (
    <label className="font-picker" htmlFor={id}>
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
