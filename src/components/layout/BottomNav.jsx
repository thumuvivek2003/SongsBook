import { NavLink } from 'react-router-dom';
import { NAV_ITEMS } from '../../config/navigation';
import { cx } from '../../utils/cx';

/** Thumb-reach navigation for phones. */
export default function BottomNav() {
  return (
    <nav className="bottom-nav" aria-label="Main">
      {NAV_ITEMS.map(({ to, label, Icon, end }) => (
        <NavLink key={to} to={to} end={end} className={({ isActive }) => cx('bottom-nav__item', isActive && 'is-active')}>
          <Icon aria-hidden="true" />
          <span>{label}</span>
        </NavLink>
      ))}
    </nav>
  );
}
