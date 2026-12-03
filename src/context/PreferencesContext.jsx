import { createContext, useCallback, useContext, useMemo } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { DEFAULT_FONT_ID, getFont } from '../config/fonts';
import { clampScaleIndex, DEFAULT_SCALE_INDEX } from '../config/textScale';

const MAX_RECENTS = 8;
const PreferencesContext = createContext(null);

/** Per-device preferences: favourites, recently opened songs, text sizes, Telugu font, lyrics theme, keep-awake. */
export function PreferencesProvider({ children }) {
  const [favorites, setFavorites] = useLocalStorage('songbook:favorites', []);
  const [recents, setRecents] = useLocalStorage('songbook:recents', []);
  const [listScale, setListScale] = useLocalStorage('songbook:list-scale', DEFAULT_SCALE_INDEX);
  const [lyricsScale, setLyricsScale] = useLocalStorage('songbook:lyrics-scale', DEFAULT_SCALE_INDEX);
  const [lyricsFont, setLyricsFont] = useLocalStorage('songbook:lyrics-font', DEFAULT_FONT_ID);
  const [lyricsTheme, setLyricsTheme] = useLocalStorage('songbook:lyrics-theme', 'light');
  const [keepAwake, setKeepAwake] = useLocalStorage('songbook:keep-awake', true);

  const toggleFavorite = useCallback(
    (id) => setFavorites((ids) => (ids.includes(id) ? ids.filter((other) => other !== id) : [...ids, id])),
    [setFavorites],
  );

  const addRecent = useCallback(
    (id) =>
      setRecents((ids) =>
        ids[0] === id ? ids : [id, ...ids.filter((other) => other !== id)].slice(0, MAX_RECENTS),
      ),
    [setRecents],
  );

  const value = useMemo(
    () => ({
      favorites,
      toggleFavorite,
      recents,
      addRecent,
      listScale: clampScaleIndex(listScale),
      setListScale,
      lyricsScale: clampScaleIndex(lyricsScale),
      setLyricsScale,
      lyricsFont: getFont(lyricsFont).id,
      setLyricsFont,
      lyricsTheme: lyricsTheme === 'dark' ? 'dark' : 'light',
      setLyricsTheme,
      keepAwake: Boolean(keepAwake),
      setKeepAwake,
    }),
    [favorites, toggleFavorite, recents, addRecent, listScale, setListScale, lyricsScale, setLyricsScale, lyricsFont, setLyricsFont, lyricsTheme, setLyricsTheme, keepAwake, setKeepAwake],
  );

  return <PreferencesContext value={value}>{children}</PreferencesContext>;
}

export function usePreferences() {
  const context = useContext(PreferencesContext);
  if (!context) throw new Error('usePreferences must be used inside <PreferencesProvider>.');
  return context;
}
