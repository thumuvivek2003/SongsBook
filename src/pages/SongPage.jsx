import { useEffect, useState } from 'react';
import { LuArrowLeft, LuCheck, LuChevronLeft, LuChevronRight, LuFileText, LuSearchX, LuMoon, LuShare2, LuSmartphone, LuSun, LuVideo } from 'react-icons/lu';
import { Link, Navigate, useParams, useSearchParams } from 'react-router-dom';
import LyricsPanel from '../components/lyrics/LyricsPanel';
import VideoPoster from '../components/player/VideoPoster';
import FindSongHelp from '../components/songs/FindSongHelp';
import SearchBar from '../components/songs/SearchBar';
import SongList from '../components/songs/SongList';
import EmptyState from '../components/ui/EmptyState';
import FavoriteButton from '../components/ui/FavoriteButton';
import FontPicker from '../components/ui/FontPicker';
import TextSizeControl from '../components/ui/TextSizeControl';
import { SITE } from '../config/site';
import { usePlayer } from '../context/PlayerContext';
import { usePreferences } from '../context/PreferencesContext';
import { getAdjacentSongs, getSongById, searchSongs, songs } from '../data/songs';
import { usePlayerPlacement } from '../hooks/usePlayerPlacement';
import { isWakeLockSupported, useWakeLock } from '../hooks/useWakeLock';
import { cx } from '../utils/cx';
import { LYRICS_ONLY, ROUTES, songPath, VIEW_PARAM } from '../utils/routes';

export default function SongPage() {
  const { songId } = useParams();
  const song = getSongById(songId);
  // Keyed by song so per-song UI state (sidebar search, "copied" hint) resets on navigation.
  return song ? <SongView key={song.id} song={song} /> : <Navigate to={ROUTES.home} replace />;
}

function SongView({ song }) {
  const [searchParams, setSearchParams] = useSearchParams();
  const { play } = usePlayer();
  const { addRecent, lyricsScale, setLyricsScale, lyricsFont, setLyricsFont, lyricsTheme, setLyricsTheme, keepAwake, setKeepAwake } = usePreferences();
  const placement = usePlayerPlacement();
  const [sidebarQuery, setSidebarQuery] = useState('');
  const [isLinkCopied, setIsLinkCopied] = useState(false);

  const isLyricsOnly = searchParams.get(VIEW_PARAM) === LYRICS_ONLY;
  const isDarkLyrics = lyricsTheme === 'dark';
  const { previous, next } = getAdjacentSongs(song.id);

  useWakeLock(keepAwake);

  useEffect(() => {
    addRecent(song.id);
  }, [song.id, addRecent]);

  useEffect(() => {
    document.title = `${song.number}. ${song.title} · ${SITE.name}`;
    return () => {
      document.title = `${SITE.name} · ${SITE.tagline}`;
    };
  }, [song]);

  const setLyricsOnly = (lyricsOnly) =>
    setSearchParams(lyricsOnly ? { [VIEW_PARAM]: LYRICS_ONLY } : {}, { replace: true });

  const handlePlay = () => {
    play(song.id);
    setLyricsOnly(false);
  };

  const handleShare = async () => {
    const url = new URL(`${import.meta.env.BASE_URL}${songPath(song.id).slice(1)}`, window.location.origin).href;
    try {
      if (navigator.share) {
        await navigator.share({ title: song.title, text: `${song.number}. ${song.title} — ${SITE.name}`, url });
      } else {
        await navigator.clipboard.writeText(url);
        setIsLinkCopied(true);
        window.setTimeout(() => setIsLinkCopied(false), 2500);
      }
    } catch {
      // Share sheet dismissed or clipboard blocked — nothing to report.
    }
  };

  return (
    <>
      <aside className="song-sidebar panel" aria-label="All songs">
        <SearchBar value={sidebarQuery} onChange={setSidebarQuery} placeholder="Search songs…" />
        <div className="song-sidebar__list">
          <SongList
            songs={searchSongs(songs, sidebarQuery)}
            variant="compact"
            lyricsOnlyLinks={isLyricsOnly}
            emptyState={<EmptyState icon={LuSearchX} title="No songs found" />}
          />
        </div>
      </aside>

      <header className="song-appbar">
        <Link className="icon-btn" to={ROUTES.home} aria-label="Back to all songs">
          <LuArrowLeft aria-hidden="true" />
        </Link>
        <span className="num-badge num-badge--lg song-appbar__badge" aria-hidden="true">
          {song.number}
        </span>
        <h1 className="song-appbar__title">
          <span className="song-appbar__num">{song.number}. </span>
          {song.title}
        </h1>
        <div className="song-appbar__actions">
          <FavoriteButton song={song} />
          <button type="button" className="icon-btn" onClick={handleShare} aria-label="Share this song">
            {isLinkCopied ? <LuCheck aria-hidden="true" /> : <LuShare2 aria-hidden="true" />}
          </button>
          <span className="visually-hidden" role="status">
            {isLinkCopied ? 'Link copied' : ''}
          </span>
        </div>
      </header>

      {!isLyricsOnly && placement !== 'docked' && <VideoPoster song={song} onPlay={handlePlay} />}

      <section className="song-body">
        <div className="song-toolbar">
          <div className="segmented" role="group" aria-label="View">
            <button type="button" className={cx('segmented__btn', !isLyricsOnly && 'is-active')} aria-pressed={!isLyricsOnly} onClick={() => setLyricsOnly(false)}>
              <LuVideo aria-hidden="true" />
              <span>Video + Lyrics</span>
            </button>
            <button type="button" className={cx('segmented__btn', isLyricsOnly && 'is-active')} aria-pressed={isLyricsOnly} onClick={() => setLyricsOnly(true)}>
              <LuFileText aria-hidden="true" />
              <span>Lyrics only</span>
            </button>
          </div>

          <div className="song-toolbar__tools">
            {isWakeLockSupported && (
              <button
                type="button"
                className={cx('pill', keepAwake ? 'pill--gold' : 'pill--ghost')}
                aria-pressed={keepAwake}
                onClick={() => setKeepAwake(!keepAwake)}
                title="Stop the screen from turning off while you sing"
              >
                <LuSmartphone aria-hidden="true" />
                <span>Screen on</span>
              </button>
            )}
            <button
              type="button"
              className="pill pill--ghost"
              aria-pressed={isDarkLyrics}
              onClick={() => setLyricsTheme(isDarkLyrics ? 'light' : 'dark')}
              title="Switch the lyrics between a light and a dark page"
            >
              {isDarkLyrics ? <LuSun aria-hidden="true" /> : <LuMoon aria-hidden="true" />}
              <span>{isDarkLyrics ? 'Light page' : 'Dark page'}</span>
            </button>
            <FontPicker id="lyrics-font" value={lyricsFont} onChange={setLyricsFont} />
            <TextSizeControl value={lyricsScale} onChange={setLyricsScale} />
          </div>
        </div>

        <LyricsPanel song={song} scaleIndex={lyricsScale} fontId={lyricsFont} theme={lyricsTheme} />

        <FindSongHelp song={song} />

        <nav className="song-pager" aria-label="Previous and next song">
          {previous ? (
            <Link className="song-pager__link" to={songPath(previous.id, { lyricsOnly: isLyricsOnly })}>
              <LuChevronLeft aria-hidden="true" />
              <span>
                <span className="song-pager__hint">Previous</span>
                <span className="song-pager__title">
                  {previous.number}. {previous.title}
                </span>
              </span>
            </Link>
          ) : (
            <span />
          )}
          {next && (
            <Link className="song-pager__link song-pager__link--next" to={songPath(next.id, { lyricsOnly: isLyricsOnly })}>
              <span>
                <span className="song-pager__hint">Next</span>
                <span className="song-pager__title">
                  {next.number}. {next.title}
                </span>
              </span>
              <LuChevronRight aria-hidden="true" />
            </Link>
          )}
        </nav>
      </section>
    </>
  );
}
