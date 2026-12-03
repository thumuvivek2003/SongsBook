import { TEXT_SCALES } from '../../config/textScale';
import { usePreferences } from '../../context/PreferencesContext';
import { cx } from '../../utils/cx';
import SongRow from './SongRow';

/**
 * @param {'full' | 'compact'} variant  `compact` is the narrow sidebar version.
 * @param {boolean} lyricsOnlyLinks     Whether rows open the full-lyrics view.
 */
export default function SongList({ songs, variant = 'full', lyricsOnlyLinks = true, emptyState = null }) {
  const { listScale } = usePreferences();

  if (songs.length === 0) return emptyState;

  return (
    <ol
      className={cx('song-list', `song-list--${variant}`)}
      style={{ '--text-scale': TEXT_SCALES[listScale], '--rows': Math.ceil(songs.length / 2) }}
    >
      {songs.map((song) => (
        <SongRow key={song.id} song={song} lyricsOnlyLinks={lyricsOnlyLinks} />
      ))}
    </ol>
  );
}
