import { useMatch, useSearchParams } from 'react-router-dom';
import { usePlayer } from '../context/PlayerContext';
import { LYRICS_ONLY, ROUTES, VIEW_PARAM } from '../utils/routes';

/**
 * Where the single, persistent video player should sit right now:
 *  - 'docked' — inside the page of the song that is playing
 *  - 'mini'   — floating, so the song keeps playing while browsing elsewhere
 *  - 'none'   — nothing is playing
 */
export function usePlayerPlacement() {
  const { currentSong } = usePlayer();
  const songMatch = useMatch(ROUTES.song);
  const [searchParams] = useSearchParams();

  if (!currentSong) return 'none';
  const isOnPlayingSong = Number(songMatch?.params.songId) === currentSong.id;
  const isLyricsOnly = searchParams.get(VIEW_PARAM) === LYRICS_ONLY;
  return isOnPlayingSong && !isLyricsOnly ? 'docked' : 'mini';
}
