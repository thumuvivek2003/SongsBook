/** Joins truthy class names: cx('a', isOn && 'b') -> "a b". */
export const cx = (...names) => names.filter(Boolean).join(' ');
