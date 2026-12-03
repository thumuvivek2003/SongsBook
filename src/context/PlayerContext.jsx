import { createContext, useCallback, useContext, useMemo, useRef, useState } from 'react';
import { getAdjacentVideoSong, getSongById } from '../data/songs';

const PlayerContext = createContext(null);

/**
 * Owns *what* is playing. The iframe itself lives in <PlayerDock>, which is
 * mounted once in the app shell — that is what lets a song keep playing while
 * the user browses other pages.
 */
export function PlayerProvider({ children }) {
  const [currentId, setCurrentId] = useState(null);
  /** 'idle' | 'loading' | 'playing' | 'paused' | 'ended' | 'error' */
  const [status, setStatus] = useState('idle');
  const controlsRef = useRef(null);

  const play = useCallback(
    (id) => {
      if (!getSongById(id)?.youtubeId) return;
      if (id === currentId) {
        controlsRef.current?.play();
        return;
      }
      setStatus('loading');
      setCurrentId(id);
    },
    [currentId],
  );

  const togglePlayback = useCallback(() => {
    if (status === 'playing') controlsRef.current?.pause();
    else controlsRef.current?.play();
  }, [status]);

  const skip = useCallback(
    (direction = 1) => {
      const target = getAdjacentVideoSong(currentId, direction);
      if (target) play(target.id);
    },
    [currentId, play],
  );

  const close = useCallback(() => {
    setCurrentId(null);
    setStatus('idle');
  }, []);

  /** Called by <PlayerDock> to expose the real player's play/pause. */
  const registerControls = useCallback((controls) => {
    controlsRef.current = controls;
  }, []);

  const value = useMemo(
    () => ({
      currentSong: getSongById(currentId),
      status,
      isPlaying: status === 'playing',
      play,
      togglePlayback,
      skip,
      close,
      setStatus,
      registerControls,
    }),
    [currentId, status, play, togglePlayback, skip, close, registerControls],
  );

  return <PlayerContext value={value}>{children}</PlayerContext>;
}

export function usePlayer() {
  const context = useContext(PlayerContext);
  if (!context) throw new Error('usePlayer must be used inside <PlayerProvider>.');
  return context;
}
