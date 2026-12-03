import { LuHeart } from 'react-icons/lu';
import { Link } from 'react-router-dom';
import SongList from '../components/songs/SongList';
import EmptyState from '../components/ui/EmptyState';
import TextSizeControl from '../components/ui/TextSizeControl';
import { usePreferences } from '../context/PreferencesContext';
import { songs } from '../data/songs';
import { ROUTES } from '../utils/routes';

export default function FavoritesPage() {
  const { favorites, listScale, setListScale } = usePreferences();
  const favoriteSongs = songs.filter((song) => favorites.includes(song.id));

  return (
    <div className="page">
      <header className="page__header">
        <div>
          <h1 className="page__title">Favorites</h1>
          <p className="page__subtitle">Your go-to carols, one tap away.</p>
        </div>
        <TextSizeControl value={listScale} onChange={setListScale} />
      </header>

      <section className="panel" aria-label="Favorite songs">
        <SongList
          songs={favoriteSongs}
          emptyState={
            <EmptyState icon={LuHeart} title="No favorites yet">
              <p>Tap the heart next to a song to keep it here.</p>
              <Link className="btn btn--gold" to={ROUTES.home}>
                Browse songs
              </Link>
            </EmptyState>
          }
        />
      </section>
    </div>
  );
}
