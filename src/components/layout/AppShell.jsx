import { useEffect, useLayoutEffect, useRef } from 'react';
import { Outlet, useLocation, useMatch, useNavigationType } from 'react-router-dom';
import { usePlayer } from '../../context/PlayerContext';
import { getSongById } from '../../data/songs';
import { cx } from '../../utils/cx';
import { ROUTES } from '../../utils/routes';
import PlayerDock from '../player/PlayerDock';
import Backdrop from './Backdrop';
import BottomNav from './BottomNav';
import Footer from './Footer';
import Header from './Header';

/** Pages that are long lists: returning to them should resume where the reader left off. */
const LIST_PAGES = new Set([ROUTES.home, ROUTES.favorites]);

/** Last scroll offset per path, for this visit. */
const scrollPositions = new Map();

/**
 * Opening a song starts at the top; coming back to a list (or pressing the
 * browser's Back) returns to the exact spot, so nobody has to scroll down to
 * song 10 again.
 */
function useScrollMemory(pathname) {
  const navigationType = useNavigationType();
  const currentPathRef = useRef(pathname);

  useEffect(() => {
    window.history.scrollRestoration = 'manual'; // we restore positions ourselves
    const remember = () => scrollPositions.set(currentPathRef.current, window.scrollY);
    window.addEventListener('scroll', remember, { passive: true });
    return () => window.removeEventListener('scroll', remember);
  }, []);

  useLayoutEffect(() => {
    const shouldResume = LIST_PAGES.has(pathname) || navigationType === 'POP';
    const target = shouldResume ? (scrollPositions.get(pathname) ?? 0) : 0;
    currentPathRef.current = pathname;
    window.scrollTo(0, target);
    // Only the path matters: switching view or filter on the same page must not jump.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname]);
}

/**
 * The frame every page renders into. <PlayerDock> is mounted here, outside the
 * routed pages, so navigating never unmounts the video.
 */
export default function AppShell() {
  const { pathname } = useLocation();
  const songMatch = useMatch(ROUTES.song);
  const isSongRoute = Boolean(songMatch);
  const { currentSong } = usePlayer();
  // Mirrors PlayerDock: playing, or an open song whose video is ready to play.
  const hasPlayer = Boolean(currentSong) || Boolean(getSongById(songMatch?.params.songId)?.youtubeId);

  useScrollMemory(pathname);

  return (
    <div className={cx('shell', isSongRoute && 'shell--song', hasPlayer && 'shell--mini-player')}>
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
