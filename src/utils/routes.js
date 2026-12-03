export const ROUTES = Object.freeze({
  home: '/',
  favorites: '/favorites',
  // Deliberately not "/songbook": the site lives at /SongsBook/, and a browser's address-bar
  // autocomplete would turn that near-identical address into the first thing people open.
  songbook: '/pdf',
  addSong: '/add-song',
  song: '/song/:songId',
});

export const VIEW_PARAM = 'view';
export const VIDEO_VIEW = 'video';

/**
 * Path to a song. Lyrics-only is the default view (fast, no data use while
 * carolling); pass `lyricsOnly: false` to open the video above the lyrics.
 */
export const songPath = (id, { lyricsOnly = true } = {}) =>
  `/song/${id}${lyricsOnly ? '' : `?${VIEW_PARAM}=${VIDEO_VIEW}`}`;

/** True unless the URL explicitly asks for the video view. */
export const isLyricsOnlyView = (searchParams) => searchParams.get(VIEW_PARAM) !== VIDEO_VIEW;
