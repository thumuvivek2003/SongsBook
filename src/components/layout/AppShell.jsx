import { useEffect } from 'react';
import { Outlet, useLocation, useMatch } from 'react-router-dom';
import { usePlayerPlacement } from '../../hooks/usePlayerPlacement';
import { cx } from '../../utils/cx';
import { ROUTES } from '../../utils/routes';
import PlayerDock from '../player/PlayerDock';
import Backdrop from './Backdrop';
import BottomNav from './BottomNav';
import Footer from './Footer';
import Header from './Header';

/**
 * The frame every page renders into. <PlayerDock> is mounted here, outside the
 * routed pages, so navigating never unmounts the video.
 */
export default function AppShell() {
  const { pathname } = useLocation();
  const isSongRoute = Boolean(useMatch(ROUTES.song));
  const placement = usePlayerPlacement();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <div className={cx('shell', isSongRoute && 'shell--song', placement === 'mini' && 'shell--mini-player')}>
      <Backdrop />
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Header />
      <main id="main" className={cx('shell__main', isSongRoute && 'shell__main--song')}>
        <Outlet />
        <PlayerDock />
      </main>
      <Footer />
      <BottomNav />
    </div>
  );
}
