export const ROUTES = Object.freeze({
  home: '/',
  favorites: '/favorites',
  // Deliberately not "/songbook": the site lives at /SongsBook/, and a browser's address-bar
  // autocomplete would turn that near-identical address into the first thing people open.
  songbook: '/pdf',
  addSong: '/add-song',
  song: '/song/:songId',
});

export const songPath = (id) => `/song/${id}`;
