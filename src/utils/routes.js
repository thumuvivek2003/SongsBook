export const ROUTES = Object.freeze({
  home: '/',
  favorites: '/favorites',
  songbook: '/songbook',
  addSong: '/add-song',
  song: '/song/:songId',
});

export const VIEW_PARAM = 'view';
export const LYRICS_ONLY = 'lyrics';

/** Path to a song. `lyricsOnly` opens the full-lyrics view, which never docks the video. */
export const songPath = (id, { lyricsOnly = false } = {}) =>
  `/song/${id}${lyricsOnly ? `?${VIEW_PARAM}=${LYRICS_ONLY}` : ''}`;
