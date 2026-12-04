import { useEffect, useState } from 'react';
import { FaYoutube } from 'react-icons/fa6';
import { LuArrowLeft, LuCheck, LuChevronLeft, LuChevronRight, LuMoon, LuSearchX, LuShare2, LuSmartphone, LuSun } from 'react-icons/lu';
import { Link, Navigate, useParams } from 'react-router-dom';
import LyricsPanel from '../components/lyrics/LyricsPanel';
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
import { isWakeLockSupported, useWakeLock } from '../hooks/useWakeLock';
import { cx } from '../utils/cx';
import { ROUTES, songPath } from '../utils/routes';

export default function SongPage() {
  const { songId } = useParams();
  const song = getSongById(songId);
  // Keyed by song so per-song UI state (sidebar search, "copied" hint) resets on navigation.
  return song ? <SongView key={song.id} song={song} /> : <Navigate to={ROUTES.home} replace />;
}

/**
 * The page is always lyrics-first. The video, when there is one, plays in the
 * floating player at the bottom (see PlayerDock) so it never covers the words.
 */
function SongView({ song }) {
  const { currentSong, isPlaying, play, togglePlayback } = usePlayer();
  const { addRecent, lyricsScale, setLyricsScale, lyricsFont, setLyricsFont, lyricsTheme, setLyricsTheme, keepAwake, setKeepAwake } = usePreferences();
  const [sidebarQuery, setSidebarQuery] = useState('');
  const [isLinkCopied, setIsLinkCopied] = useState(false);

  const isDarkLyrics = lyricsTheme === 'dark';
  const isThisSongLoaded = currentSong?.id === song.id;
  const isThisSongPlaying = isThisSongLoaded && isPlaying;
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

  const handleVideoButton = () => {
    if (isThisSongLoaded) togglePlayback();
    else play(song.id);
  };

  const handleShare = async () => {
    const url = new URL(`${import.meta.env.BASE_URL}${songPath(song.id).slice(1)}`, window.location.origin).href;
    try {
      if (navigator.share) {
        await navigator.share({ title: song.titleTelugu, text: `${song.number}. ${song.titleTelugu} (${song.title}) — ${SITE.name}`, url });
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
        <SearchBar value={sidebarQuery} onChange={setSidebarQuery} />
        <div className="song-sidebar__list">
          <SongList songs={searchSongs(songs, sidebarQuery)} variant="compact" emptyState={<EmptyState icon={LuSearchX} title="No songs found" />} />
        </div>
      </aside>

      <header className="song-appbar">
        <div className="song-appbar__row">
          <Link className="icon-btn" to={ROUTES.home} aria-label="Back to all songs">
            <LuArrowLeft aria-hidden="true" />
          </Link>
          <span className="num-badge num-badge--lg song-appbar__badge" aria-hidden="true">
            {song.number}
          </span>
          <h1 className="song-appbar__title">
            <span className="song-appbar__te" lang="te">
              <span className="song-appbar__num">{song.number}. </span>
              {song.titleTelugu}
            </span>
            <span className="song-appbar__en">{song.title}</span>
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
        </div>

        {/* Reading options: icon-only so they stay out of the way of the lyrics. */}
        <div className="song-tools" role="toolbar" aria-label="Reading options">
          {song.youtubeId && (
            <button
              type="button"
              className={cx('tool-btn', 'tool-btn--video', isThisSongPlaying && 'is-active')}
              aria-pressed={isThisSongPlaying}
              aria-label={isThisSongPlaying ? 'Pause the video' : 'Play the video'}
              title={isThisSongPlaying ? 'Pause the video' : 'Play the video'}
              onClick={handleVideoButton}
            >
              <FaYoutube aria-hidden="true" />
            </button>
          )}

          {isWakeLockSupported && (
            <button
              type="button"
              className={cx('tool-btn', keepAwake && 'is-active')}
              aria-pressed={keepAwake}
              aria-label="Keep the screen on"
              title={keepAwake ? 'Screen stays on while you sing' : 'Screen may turn off'}
              onClick={() => setKeepAwake(!keepAwake)}
            >
              <LuSmartphone aria-hidden="true" />
            </button>
          )}

          <button
            type="button"
            className="tool-btn"
            aria-pressed={isDarkLyrics}
            aria-label="Dark lyrics page"
            title={isDarkLyrics ? 'Switch to light page' : 'Switch to dark page'}
            onClick={() => setLyricsTheme(isDarkLyrics ? 'light' : 'dark')}
          >
            {isDarkLyrics ? <LuSun aria-hidden="true" /> : <LuMoon aria-hidden="true" />}
          </button>

          <TextSizeControl compact label="Lyrics text size" value={lyricsScale} onChange={setLyricsScale} />
          <FontPicker iconOnly id="lyrics-font" value={lyricsFont} onChange={setLyricsFont} />
        </div>
      </header>

      <section className="song-body">
        <LyricsPanel song={song} scaleIndex={lyricsScale} fontId={lyricsFont} theme={lyricsTheme} />

        <FindSongHelp song={song} />

        <nav className="song-pager" aria-label="Previous and next song">
          {previous ? (
            <Link className="song-pager__link" to={songPath(previous.id)}>
              <LuChevronLeft aria-hidden="true" />
              <span>
                <span className="song-pager__hint">Previous</span>
                <span className="song-pager__title" lang="te">
                  {previous.number}. {previous.titleTelugu}
                </span>
              </span>
            </Link>
          ) : (
            <span />
          )}
          {next && (
            <Link className="song-pager__link song-pager__link--next" to={songPath(next.id)}>
              <span>
                <span className="song-pager__hint">Next</span>
                <span className="song-pager__title" lang="te">
                  {next.number}. {next.titleTelugu}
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
