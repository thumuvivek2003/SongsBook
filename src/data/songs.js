import rawSongs from './songs.json';
import { extractYouTubeId } from '../utils/youtube';

/**
 * Loosens a string for searching Telugu transliterations, where the same word
 * is spelled many ways ("Thara"/"Tara", "Sandhadi"/"Sandadi", "Puttenu"/"Putenu").
 */
export function toSearchKey(text) {
  return text
    .toLowerCase()
    .normalize('NFC')
    .replace(/[^\p{L}\p{M}\p{N}]+/gu, '') // \p{M} keeps Telugu vowel signs, which are not "letters"
    .replace(/h/g, '')
    .replace(/([a-z0-9])\1+/g, '$1');
}

/** Songs enriched with the derived fields the UI needs. `songs.json` stays the single source of truth. */
export const songs = Object.freeze(
  rawSongs.map((song) => {
    const number = String(song.id).padStart(2, '0');
    return Object.freeze({
      ...song,
      number,
      youtubeId: extractYouTubeId(song.youtubeUrl),
      hasLyrics: song.lyrics.length > 0,
      // Findable by number, English spelling, Telugu title, or the opening words of the song.
      searchKey: toSearchKey(`${number} ${song.title} ${song.titleTelugu} ${song.lyrics[0]?.lines.join(' ') ?? ''}`),
    });
  }),
);

const songsById = new Map(songs.map((song) => [song.id, song]));

export const getSongById = (id) => songsById.get(Number(id)) ?? null;

export function getAdjacentSongs(id) {
  const index = songs.findIndex((song) => song.id === id);
  return {
    previous: index > 0 ? songs[index - 1] : null,
    next: index >= 0 && index < songs.length - 1 ? songs[index + 1] : null,
  };
}

/** The next (or previous) song that has a video, wrapping around the list. */
export function getAdjacentVideoSong(id, direction = 1) {
  const index = songs.findIndex((song) => song.id === id);
  for (let step = 1; step < songs.length; step += 1) {
    const candidate = songs[(index + direction * step + songs.length) % songs.length];
    if (candidate.youtubeId) return candidate;
  }
  return null;
}

export function searchSongs(list, query) {
  const key = toSearchKey(query);
  if (!key) return list;
  return list.filter((song) => song.searchKey.includes(key));
}
