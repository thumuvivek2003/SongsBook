import { LuCirclePlus, LuFileDown, LuHeart, LuHouse } from 'react-icons/lu';
import { ROUTES } from '../utils/routes';

/** Primary destinations, shared by the desktop header and the mobile bottom bar. */
export const NAV_ITEMS = Object.freeze([
  { to: ROUTES.home, label: 'Songs', Icon: LuHouse, end: true },
  { to: ROUTES.favorites, label: 'Favorites', Icon: LuHeart },
  { to: ROUTES.songbook, label: 'PDF', Icon: LuFileDown },
  { to: ROUTES.addSong, label: 'Add Song', Icon: LuCirclePlus },
]);
