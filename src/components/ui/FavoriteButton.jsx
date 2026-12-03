import { FaHeart, FaRegHeart } from 'react-icons/fa6';
import { usePreferences } from '../../context/PreferencesContext';
import { cx } from '../../utils/cx';

export default function FavoriteButton({ song, className }) {
  const { favorites, toggleFavorite } = usePreferences();
  const isFavorite = favorites.includes(song.id);

  return (
    <button
      type="button"
      className={cx('icon-btn', 'favorite-btn', isFavorite && 'is-active', className)}
      onClick={() => toggleFavorite(song.id)}
      aria-pressed={isFavorite}
      aria-label={`${isFavorite ? 'Remove from' : 'Add to'} favorites: ${song.title}`}
    >
      {isFavorite ? <FaHeart aria-hidden="true" /> : <FaRegHeart aria-hidden="true" />}
    </button>
  );
}
