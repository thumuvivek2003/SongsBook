import { useMemo } from 'react';
import { LuCirclePlus, LuClock, LuFileDown, LuMusic, LuSearchX, LuVideo } from 'react-icons/lu';
import { Link } from 'react-router-dom';
import garland from '../assets/images/bells-garland.webp';
import pineCorner from '../assets/images/pine-corner.webp';
import logoSmall from '../assets/images/songbook-logo-360.webp';
import logo from '../assets/images/songbook-logo.webp';
import SearchBar from '../components/songs/SearchBar';
import SongList from '../components/songs/SongList';
import EmptyState from '../components/ui/EmptyState';
import TextSizeControl from '../components/ui/TextSizeControl';
import { SITE } from '../config/site';
import { usePreferences } from '../context/PreferencesContext';
import { getSongById, searchSongs, songs } from '../data/songs';
import { useSessionStorage } from '../hooks/useLocalStorage';
import { cx } from '../utils/cx';
import { ROUTES } from '../utils/routes';

const videoSongs = songs.filter((song) => song.youtubeId);

export default function HomePage() {
  const { recents, listScale, setListScale } = usePreferences();
  // Kept for the tab's lifetime so coming back from a song shows the same list, not a reset one.
  const [query, setQuery] = useSessionStorage('songbook:home-query', '');
  const [filter, setFilter] = useSessionStorage('songbook:home-filter', 'all');

  const recentSongs = useMemo(() => recents.map(getSongById).filter(Boolean), [recents]);

  const filters = [
    { id: 'all', label: 'All Songs', Icon: LuMusic, list: songs },
    { id: 'video', label: 'With Video', Icon: LuVideo, list: videoSongs },
    { id: 'recent', label: 'Recent', Icon: LuClock, list: recentSongs },
  ];
  const activeFilter = filters.find((option) => option.id === filter) ?? filters[0];
  const visibleSongs = searchSongs(activeFilter.list, query);

  return (
    <div className="page home">
      <section className="hero">
        <img className="hero__corner hero__corner--left" src={pineCorner} alt="" aria-hidden="true" />
        <img className="hero__corner hero__corner--right" src={pineCorner} alt="" aria-hidden="true" />
        <h1 className="hero__heading">
          <img
            className="hero__logo"
            src={logo}
            srcSet={`${logoSmall} 360w, ${logo} 720w`}
            sizes="(min-width: 520px) 300px, 58vw"
            width="720"
            height="713"
            alt={SITE.name}
          />
        </h1>
        <p className="hero__tagline">{SITE.tagline}</p>
        <p className="hero__meta">{songs.length} Songs · Lyrics · Video · Sing Together</p>
        <img className="hero__garland" src={garland} width="640" height="133" alt="" aria-hidden="true" />
      </section>

      <div className="home__toolbar">
        <SearchBar value={query} onChange={setQuery} />
        <div className="home__filters">
          <div className="chips" role="group" aria-label="Filter songs">
            {filters.map(({ id, label, Icon, list }) => (
              <button
                key={id}
                type="button"
                className={cx('pill', id === activeFilter.id ? 'pill--red' : 'pill--ghost')}
                aria-pressed={id === activeFilter.id}
                onClick={() => setFilter(id)}
              >
                <Icon aria-hidden="true" />
                <span>
                  {label} ({list.length})
                </span>
              </button>
            ))}
          </div>
          <TextSizeControl value={listScale} onChange={setListScale} />
        </div>
      </div>

      <section className="panel" aria-label="Songs">
        <SongList
          songs={visibleSongs}
          emptyState={
            query ? (
              <EmptyState icon={LuSearchX} title={`No songs match “${query}”`}>
                Try a shorter word or the song number.
              </EmptyState>
            ) : (
              <EmptyState icon={LuClock} title="Nothing here yet">
                Songs you open will show up here for quick access.
              </EmptyState>
            )
          }
        />
      </section>

      <div className="home__cta">
        <Link className="btn btn--gold" to={ROUTES.songbook}>
          <LuFileDown aria-hidden="true" />
          <span>Download PDF</span>
        </Link>
        <Link className="btn btn--green" to={ROUTES.addSong}>
          <LuCirclePlus aria-hidden="true" />
          <span>Suggest a Song</span>
        </Link>
      </div>
    </div>
  );
}
