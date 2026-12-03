import { FaPlay, FaYoutube } from 'react-icons/fa6';
import { LuExternalLink } from 'react-icons/lu';
import { getYouTubeSearchUrl, getYouTubeThumbnail } from '../../utils/youtube';

/** Stands in the video slot until this song's video is the one playing. */
export default function VideoPoster({ song, onPlay }) {
  if (!song.youtubeId) {
    return (
      <div className="video-poster video-poster--empty">
        <FaYoutube className="video-poster__logo" aria-hidden="true" />
        <p>The video for this song hasn’t been added yet.</p>
        <a className="pill pill--ghost" href={getYouTubeSearchUrl(song.title)} target="_blank" rel="noreferrer">
          <LuExternalLink aria-hidden="true" />
          <span>Search on YouTube</span>
        </a>
      </div>
    );
  }

  return (
    <button type="button" className="video-poster" onClick={onPlay} aria-label={`Play video: ${song.title}`}>
      <img className="video-poster__image" src={getYouTubeThumbnail(song.youtubeId)} alt="" loading="lazy" />
      <span className="video-poster__play">
        <FaPlay aria-hidden="true" />
      </span>
      <span className="video-poster__hint">Play video</span>
    </button>
  );
}
