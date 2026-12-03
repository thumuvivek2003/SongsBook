import { useEffect, useRef, useState } from 'react';
import { FaPause, FaPlay } from 'react-icons/fa6';
import { LuGripVertical, LuSkipForward, LuX } from 'react-icons/lu';
import { Link } from 'react-router-dom';
import { usePlayer } from '../../context/PlayerContext';
import { clampVideoScale, MIN_VIDEO_SCALE, usePreferences } from '../../context/PreferencesContext';
import { usePlayerPlacement } from '../../hooks/usePlayerPlacement';
import { useYouTubePlayer } from '../../hooks/useYouTubePlayer';
import { cx } from '../../utils/cx';
import { songPath } from '../../utils/routes';

const SCREEN_EDGE_GAP = 8;
const clamp = (value, min, max) => Math.min(max, Math.max(min, value));

/**
 * The one and only video player. It never moves in the DOM (moving an iframe
 * reloads it); CSS alone switches it between "docked" in the song page and a
 * floating mini player everywhere else.
 */
export default function PlayerDock() {
  const { currentSong } = usePlayer();
  return currentSong ? <ActivePlayer song={currentSong} /> : null;
}

function ActivePlayer({ song }) {
  const { status, isPlaying, togglePlayback, skip, close, setStatus, registerControls } = usePlayer();
  const { videoScale, setVideoScale } = usePreferences();
  const isMini = usePlayerPlacement() === 'mini';

  const sectionRef = useRef(null);
  const hostRef = useRef(null);
  const gestureRef = useRef(null);
  const [scale, setScale] = useState(videoScale); // docked video size, 0.4–1
  const [offset, setOffset] = useState({ x: 0, y: 0 }); // where the mini player was dragged to
  // While dragging, the video iframe must not swallow the pointer (it is a separate document).
  const [isGesturing, setIsGesturing] = useState(false);

  const controls = useYouTubePlayer({ hostRef, videoId: song.youtubeId, onStatusChange: setStatus });

  useEffect(() => {
    registerControls(controls);
    return () => registerControls(null);
  }, [controls, registerControls]);

  /* ----- Docked: drag the handle under the video to resize it ----- */
  const handleResizeStart = (event) => {
    event.currentTarget.setPointerCapture(event.pointerId);
    const fullHeight = (sectionRef.current.offsetWidth * 9) / 16;
    gestureRef.current = { kind: 'resize', startY: event.clientY, startScale: scale, fullHeight };
    setIsGesturing(true);
  };

  const handleResizeMove = (event) => {
    const gesture = gestureRef.current;
    if (gesture?.kind !== 'resize') return;
    // Kept on the gesture too: the release handler may run before this state update renders.
    gesture.scale = clampVideoScale(gesture.startScale + (event.clientY - gesture.startY) / gesture.fullHeight);
    setScale(gesture.scale);
  };

  const handleResizeEnd = () => {
    const gesture = gestureRef.current;
    if (gesture?.kind !== 'resize') return;
    gestureRef.current = null;
    setIsGesturing(false);
    setVideoScale(gesture.scale ?? gesture.startScale); // remember the size for next time
  };

  const handleResizeKey = (event) => {
    const step = { ArrowUp: -0.1, ArrowLeft: -0.1, ArrowDown: 0.1, ArrowRight: 0.1 }[event.key];
    if (!step) return;
    event.preventDefault();
    const next = clampVideoScale(scale + step);
    setScale(next);
    setVideoScale(next);
  };

  /* ----- Mini: drag the grip to move the player out of the way ----- */
  const handleMoveStart = (event) => {
    event.currentTarget.setPointerCapture(event.pointerId);
    setIsGesturing(true);
    gestureRef.current = {
      kind: 'move',
      startX: event.clientX,
      startY: event.clientY,
      startOffset: offset,
      rect: sectionRef.current.getBoundingClientRect(),
    };
  };

  const handleMove = (event) => {
    const gesture = gestureRef.current;
    if (gesture?.kind !== 'move') return;
    const { rect, startOffset } = gesture;
    // Keep the whole player on screen.
    const dx = clamp(event.clientX - gesture.startX, SCREEN_EDGE_GAP - rect.left, window.innerWidth - SCREEN_EDGE_GAP - rect.right);
    const dy = clamp(event.clientY - gesture.startY, SCREEN_EDGE_GAP - rect.top, window.innerHeight - SCREEN_EDGE_GAP - rect.bottom);
    setOffset({ x: startOffset.x + dx, y: startOffset.y + dy });
  };

  const handleMoveEnd = () => {
    gestureRef.current = null;
    setIsGesturing(false);
  };

  const style = isMini ? { transform: `translate(${offset.x}px, ${offset.y}px)` } : { '--video-scale': scale };

  return (
    <section ref={sectionRef} className={cx('player', isMini ? 'player--mini' : 'player--docked', isGesturing && 'is-gesturing')} style={style} aria-label="Video player">
      <div className="player__stage">
        <div className="player__frame" ref={hostRef} />
        {status === 'error' && (
          <p className="player__error" role="alert">
            This video can’t be played right now. Check your connection and try again.
          </p>
        )}
      </div>

      {isMini ? (
        <div className="player__meta">
          <button
            type="button"
            className="player__grip"
            onPointerDown={handleMoveStart}
            onPointerMove={handleMove}
            onPointerUp={handleMoveEnd}
            onPointerCancel={handleMoveEnd}
            aria-label="Drag to move the player"
            title="Drag to move"
          >
            <LuGripVertical aria-hidden="true" />
          </button>
          <Link className="player__title" to={songPath(song.id, { lyricsOnly: false })}>
            <span className="player__eyebrow">{isPlaying ? 'Now playing' : 'Paused'}</span>
            <span className="player__name">
              {song.number}. {song.title}
            </span>
          </Link>
          <div className="player__controls">
            <button type="button" className="icon-btn icon-btn--gold" onClick={togglePlayback} aria-label={isPlaying ? 'Pause' : 'Play'}>
              {isPlaying ? <FaPause aria-hidden="true" /> : <FaPlay aria-hidden="true" />}
            </button>
            <button type="button" className="icon-btn" onClick={() => skip(1)} aria-label="Next video">
              <LuSkipForward aria-hidden="true" />
            </button>
            <button type="button" className="icon-btn" onClick={close} aria-label="Close player">
              <LuX aria-hidden="true" />
            </button>
          </div>
        </div>
      ) : (
        <div
          className="player__resize"
          role="slider"
          tabIndex={0}
          aria-label="Video size"
          aria-orientation="vertical"
          aria-valuemin={Math.round(MIN_VIDEO_SCALE * 100)}
          aria-valuemax={100}
          aria-valuenow={Math.round(scale * 100)}
          aria-valuetext={`${Math.round(scale * 100)} percent`}
          title="Drag to resize the video"
          onPointerDown={handleResizeStart}
          onPointerMove={handleResizeMove}
          onPointerUp={handleResizeEnd}
          onPointerCancel={handleResizeEnd}
          onKeyDown={handleResizeKey}
        />
      )}
    </section>
  );
}
