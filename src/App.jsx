import { Navigate, Route, Routes } from 'react-router-dom';
import AppShell from './components/layout/AppShell';
import AddSongPage from './pages/AddSongPage';
import FavoritesPage from './pages/FavoritesPage';
import HomePage from './pages/HomePage';
import SongbookPage from './pages/SongbookPage';
import SongPage from './pages/SongPage';
import { ROUTES } from './utils/routes';

export default function App() {
  return (
    <Routes>
      <Route element={<AppShell />}>
        <Route path={ROUTES.home} element={<HomePage />} />
        <Route path={ROUTES.song} element={<SongPage />} />
        <Route path={ROUTES.favorites} element={<FavoritesPage />} />
        <Route path={ROUTES.songbook} element={<SongbookPage />} />
        <Route path={ROUTES.addSong} element={<AddSongPage />} />
        <Route path="*" element={<Navigate to={ROUTES.home} replace />} />
      </Route>
    </Routes>
  );
}
