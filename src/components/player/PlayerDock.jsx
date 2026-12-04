import { useEffect, useRef, useState } from 'react';
import { FaPause, FaPlay } from 'react-icons/fa6';
import { LuGripVertical, LuMaximize2, LuMinimize2, LuSkipForward, LuX } from 'react-icons/lu';
import { Link, useMatch } from 'react-router-dom';
import { usePlayer } from '../../context/PlayerContext';
import { getSongById } from '../../data/songs';
import { useYouTubePlayer } from '../../hooks/useYouTubePlayer';
import { cx } from '../../utils/cx';
import { ROUTES, songPath } from '../../utils/routes';
import { getYouTubeThumbnail } from '../../utils/youtube';

const SCREEN_EDGE_GAP = 8;
const clamp = (value, min, max) => Math.min(max, Math.max(min, value));

/**
 * The floating player at the bottom of the screen. Lyrics always keep the
 * page; the video lives here so it never pushes the words down.
 *
 *  - Something is playing  → the live player (survives page changes, because
 *    this component is mounted once in the app shell).
 *  - Nothing is playing, but the open song has a video → the same bar in a
 *    "paused" state, ready to start with one tap.
 */
export default function PlayerDock() {
  const { currentSong } = usePlayer();
  const songMatch = useMatch(ROUTES.song);

  if (currentSong) return <ActivePlayer song={currentSong} />;

  const openSong = getSongById(songMatch?.params.songId);
  return openSong?.youtubeId ? <ReadyPlayer song={openSong} /> : null;
}

/** Looks like a paused player, but loads nothing from YouTube until it is tapped. */
function ReadyPlayer({ song }) {
  const { play } = usePlayer();
  const start = () => play(song.id);

  return (
    <section className="player player--mini player--ready" aria-label="Video player">
      <button type="button" className="player__stage player__poster" onClick={start} aria-label={`Play video: ${song.title}`}>
        <img src={getYouTubeThumbnail(song.youtubeId)} alt="" loading="lazy" />
      </button>
      <div className="player__meta">
        <button type="button" className="player__title" onClick={start}>
          <span className="player__eyebrow">Video · tap to play</span>
          <span className="player__name" lang="te">
            {song.number}. {song.titleTelugu}
          </span>
        </button>
        <div className="player__controls">
          <button type="button" className="icon-btn icon-btn--gold" onClick={start} aria-label="Play">
            <FaPlay aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
}

function ActivePlayer({ song }) {
  const { status, isPlaying, togglePlayback, skip, close, setStatus, registerControls } = usePlayer();

  const sectionRef = useRef(null);
  const hostRef = useRef(null);
  const gestureRef = useRef(null);
  const [isLarge, setIsLarge] = useState(false);
  const [offset, setOffset] = useState({ x: 0, y: 0 }); // where the player was dragged to
  // While dragging, the video iframe must not swallow the pointer (it is a separate document).
  const [isDragging, setIsDragging] = useState(false);

  const controls = useYouTubePlayer({ hostRef, videoId: song.youtubeId, onStatusChange: setStatus });

  useEffect(() => {
    registerControls(controls);
    return () => registerControls(null);
  }, [controls, registerControls]);

  const handleDragStart = (event) => {
    event.currentTarget.setPointerCapture(event.pointerId);
    gestureRef.current = {
      startX: event.clientX,
      startY: event.clientY,
      startOffset: offset,
      rect: sectionRef.current.getBoundingClientRect(),
    };
    setIsDragging(true);
  };

  const handleDrag = (event) => {
    const gesture = gestureRef.current;
    if (!gesture) return;
    const { rect, startOffset } = gesture;
    // Keep the whole player on screen.
    const dx = clamp(event.clientX - gesture.startX, SCREEN_EDGE_GAP - rect.left, window.innerWidth - SCREEN_EDGE_GAP - rect.right);
    const dy = clamp(event.clientY - gesture.startY, SCREEN_EDGE_GAP - rect.top, window.innerHeight - SCREEN_EDGE_GAP - rect.bottom);
    setOffset({ x: startOffset.x + dx, y: startOffset.y + dy });
  };

  const handleDragEnd = () => {
    gestureRef.current = null;
    setIsDragging(false);
  };

  const toggleSize = () => {
    setIsLarge((large) => !large);
    setOffset({ x: 0, y: 0 }); // a resized player goes back to its home corner so it can't end up off-screen
  };

  return (
    <section
      ref={sectionRef}
      className={cx('player', 'player--mini', isLarge && 'player--large', isDragging && 'is-dragging')}
      style={{ transform: `translate(${offset.x}px, ${offset.y}px)` }}
      aria-label="Video player"
    >
      <div className="player__stage">
        <div className="player__frame" ref={hostRef} />
        {status === 'error' && (
          <p className="player__error" role="alert">
            This video can’t be played right now. Check your connection and try again.
          </p>
        )}
      </div>

      <div className="player__meta">
        <button
          type="button"
          className="player__grip"
          onPointerDown={handleDragStart}
          onPointerMove={handleDrag}
          onPointerUp={handleDragEnd}
          onPointerCancel={handleDragEnd}
          aria-label="Drag to move the player"
          title="Drag to move"
        >
          <LuGripVertical aria-hidden="true" />
        </button>
        <Link className="player__title" to={songPath(song.id)}>
          <span className="player__eyebrow">{isPlaying ? 'Now playing' : 'Paused'}</span>
          <span className="player__name" lang="te">
            {song.number}. {song.titleTelugu}
          </span>
        </Link>
        <div className="player__controls">
          <button type="button" className="icon-btn icon-btn--gold" onClick={togglePlayback} aria-label={isPlaying ? 'Pause' : 'Play'}>
            {isPlaying ? <FaPause aria-hidden="true" /> : <FaPlay aria-hidden="true" />}
          </button>
          <button type="button" className="icon-btn player__next" onClick={() => skip(1)} aria-label="Next video">
            <LuSkipForward aria-hidden="true" />
          </button>
          <button type="button" className="icon-btn" onClick={toggleSize} aria-pressed={isLarge} aria-label={isLarge ? 'Make the video smaller' : 'Make the video bigger'}>
            {isLarge ? <LuMinimize2 aria-hidden="true" /> : <LuMaximize2 aria-hidden="true" />}
          </button>
          <button type="button" className="icon-btn" onClick={close} aria-label="Close player">
            <LuX aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
}
