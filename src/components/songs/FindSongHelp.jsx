import { FaGoogle, FaYoutube } from 'react-icons/fa6';
import { LuExternalLink } from 'react-icons/lu';
import { getGoogleSearchUrl, getYouTubeSearchUrl } from '../../utils/youtube';

/**
 * Escape hatch for when our video or lyrics are wrong or missing: one tap
 * opens a ready-made search in a new tab so the singer can pick the right one.
 */
export default function FindSongHelp({ song }) {
  return (
    <aside className="find-help" aria-label="Search for this song elsewhere">
      <div>
        <p className="find-help__title">Not the right video or lyrics?</p>
        <p className="find-help__text">
          Search for <span lang="te">“{song.titleTelugu}”</span> yourself — it opens in a new tab.
        </p>
      </div>
      <div className="find-help__actions">
        <a className="pill pill--red" href={getYouTubeSearchUrl(song)} target="_blank" rel="noreferrer">
          <FaYoutube aria-hidden="true" />
          <span>Search YouTube</span>
          <LuExternalLink className="find-help__out" aria-hidden="true" />
        </a>
        <a className="pill pill--ghost" href={getGoogleSearchUrl(song)} target="_blank" rel="noreferrer">
          <FaGoogle aria-hidden="true" />
          <span>Search Google</span>
          <LuExternalLink className="find-help__out" aria-hidden="true" />
        </a>
      </div>
    </aside>
  );
}
