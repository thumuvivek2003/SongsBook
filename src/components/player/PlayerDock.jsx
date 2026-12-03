import { useEffect, useRef } from 'react';
import { FaPause, FaPlay } from 'react-icons/fa6';
import { LuSkipForward, LuX } from 'react-icons/lu';
import { Link } from 'react-router-dom';
import { usePlayer } from '../../context/PlayerContext';
import { usePlayerPlacement } from '../../hooks/usePlayerPlacement';
import { useYouTubePlayer } from '../../hooks/useYouTubePlayer';
import { cx } from '../../utils/cx';
import { songPath } from '../../utils/routes';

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
  const isMini = usePlayerPlacement() === 'mini';
  const hostRef = useRef(null);
  const controls = useYouTubePlayer({ hostRef, videoId: song.youtubeId, onStatusChange: setStatus });

  useEffect(() => {
    registerControls(controls);
    return () => registerControls(null);
  }, [controls, registerControls]);

  return (
    <section className={cx('player', isMini ? 'player--mini' : 'player--docked')} aria-label="Video player">
      <div className="player__stage">
        <div className="player__frame" ref={hostRef} />
        {status === 'error' && (
          <p className="player__error" role="alert">
            This video can’t be played right now. Check your connection and try again.
          </p>
        )}
      </div>

      {isMini && (
        <div className="player__meta">
          <Link className="player__title" to={songPath(song.id)}>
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
      )}
    </section>
  );
}
