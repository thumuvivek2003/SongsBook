import { FaStar } from 'react-icons/fa6';
import { Link, NavLink } from 'react-router-dom';
import { NAV_ITEMS } from '../../config/navigation';
import { SITE } from '../../config/site';
import { cx } from '../../utils/cx';
import { ROUTES } from '../../utils/routes';

/** Desktop top bar. On phones the bottom bar takes over (see BottomNav). */
export default function Header() {
  return (
    <header className="header">
      <Link className="header__brand" to={ROUTES.home}>
        <FaStar className="header__star" aria-hidden="true" />
        <span>
          <span className="header__name">{SITE.name}</span>
          <span className="header__tagline">{SITE.tagline}</span>
        </span>
      </Link>
      <nav className="header__nav" aria-label="Main">
        {NAV_ITEMS.map(({ to, label, Icon, end }) => (
          <NavLink key={to} to={to} end={end} className={({ isActive }) => cx('pill', isActive ? 'pill--gold' : 'pill--ghost')}>
            <Icon aria-hidden="true" />
            <span>{label}</span>
          </NavLink>
        ))}
      </nav>
    </header>
  );
}
