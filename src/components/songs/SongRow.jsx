import { FaYoutube } from 'react-icons/fa6';
import { LuFileText, LuSearch } from 'react-icons/lu';
import { Link, useMatch, useNavigate } from 'react-router-dom';
import { usePlayer } from '../../context/PlayerContext';
import { cx } from '../../utils/cx';
import { ROUTES, songPath } from '../../utils/routes';
import { getYouTubeSearchUrl } from '../../utils/youtube';
import FavoriteButton from '../ui/FavoriteButton';

/**
 * One song in a list, titled in Telugu with the English spelling underneath.
 * Tapping the row opens the lyrics; the red button also starts the video in
 * the bottom player. Opening lyrics never interrupts whatever is playing.
 */
export default function SongRow({ song }) {
  const { currentSong, isPlaying, play } = usePlayer();
  const navigate = useNavigate();
  const openSongMatch = useMatch(ROUTES.song);

  const isOpen = Number(openSongMatch?.params.songId) === song.id;
  const isNowPlaying = currentSong?.id === song.id && isPlaying;

  const handlePlayVideo = () => {
    play(song.id);
    navigate(songPath(song.id));
  };

  return (
    <li className={cx('song-row', isOpen && 'is-open', isNowPlaying && 'is-playing')}>
      <span className="num-badge" aria-hidden="true">
        {isNowPlaying ? (
          <span className="equalizer">
            <i />
            <i />
            <i />
          </span>
        ) : (
          song.number
        )}
      </span>

      <Link className="song-row__title" to={songPath(song.id)} aria-current={isOpen ? 'page' : undefined}>
        <span className="visually-hidden">Song {song.id}: </span>
        <span className="song-row__te" lang="te">
          {song.titleTelugu}
        </span>
        <span className="song-row__en">{song.title}</span>
        {isNowPlaying && <span className="visually-hidden"> (now playing)</span>}
      </Link>

      <div className="song-row__actions">
        <Link className="pill pill--ghost song-row__lyrics" to={songPath(song.id)} tabIndex={-1} aria-hidden="true">
          <LuFileText aria-hidden="true" />
          <span>Lyrics</span>
        </Link>
        {song.youtubeId ? (
          <button type="button" className="pill pill--red song-row__video" onClick={handlePlayVideo} aria-label={`Play video: ${song.title}`}>
            <FaYoutube aria-hidden="true" />
            <span>Video</span>
          </button>
        ) : (
          <a
            className="pill pill--ghost song-row__video"
            href={getYouTubeSearchUrl(song)}
            target="_blank"
            rel="noreferrer"
            aria-label={`Search YouTube for ${song.title}`}
            title="Video not added yet — search on YouTube"
          >
            <LuSearch aria-hidden="true" />
            <span>Find</span>
          </a>
        )}
        <FavoriteButton song={song} />
      </div>
    </li>
  );
}
