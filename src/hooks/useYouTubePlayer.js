import { useEffect, useMemo, useRef } from 'react';
import { loadYouTubeApi } from '../utils/youtube';

/** YT.PlayerState codes mapped to the statuses the app cares about. */
const STATUS_BY_STATE = { '-1': 'loading', 0: 'ended', 1: 'playing', 2: 'paused', 3: 'loading', 5: 'paused' };

/**
 * Mounts one YouTube player inside `hostRef` and keeps it alive for the
 * lifetime of the component; changing `videoId` swaps the video in place
 * instead of recreating the iframe.
 */
export function useYouTubePlayer({ hostRef, videoId, onStatusChange }) {
  const playerRef = useRef(null);
  const isReadyRef = useRef(false);
  const requestedIdRef = useRef(videoId);
  const loadedIdRef = useRef(null);
  const onStatusChangeRef = useRef(onStatusChange);

  useEffect(() => {
    onStatusChangeRef.current = onStatusChange;
  }, [onStatusChange]);

  useEffect(() => {
    const host = hostRef.current;
    // The API replaces its target element with an iframe, so give it a node React doesn't own.
    const target = document.createElement('div');
    host.append(target);
    let cancelled = false;

    loadYouTubeApi()
      .then((YT) => {
        if (cancelled) return;
        loadedIdRef.current = requestedIdRef.current;
        playerRef.current = new YT.Player(target, {
          width: '100%',
          height: '100%',
          videoId: requestedIdRef.current,
          host: 'https://www.youtube-nocookie.com',
          playerVars: { autoplay: 1, playsinline: 1, rel: 0, origin: window.location.origin },
          events: {
            onReady: () => {
              isReadyRef.current = true;
              // A different song may have been requested while the player was booting.
              if (requestedIdRef.current !== loadedIdRef.current) {
                loadedIdRef.current = requestedIdRef.current;
                playerRef.current.loadVideoById(requestedIdRef.current);
              }
            },
            onStateChange: (event) => onStatusChangeRef.current(STATUS_BY_STATE[event.data] ?? 'paused'),
            onError: () => onStatusChangeRef.current('error'),
          },
        });
      })
      .catch(() => {
        if (!cancelled) onStatusChangeRef.current('error');
      });

    return () => {
      cancelled = true;
      isReadyRef.current = false;
      playerRef.current?.destroy();
      playerRef.current = null;
      host.replaceChildren();
    };
  }, [hostRef]);

  useEffect(() => {
    requestedIdRef.current = videoId;
    if (isReadyRef.current && loadedIdRef.current !== videoId) {
      loadedIdRef.current = videoId;
      playerRef.current.loadVideoById(videoId);
    }
  }, [videoId]);

  return useMemo(
    () => ({
      play: () => isReadyRef.current && playerRef.current.playVideo(),
      pause: () => isReadyRef.current && playerRef.current.pauseVideo(),
    }),
    [],
  );
}
