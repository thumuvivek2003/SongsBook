const VIDEO_ID = /^[\w-]{11}$/;

/** Accepts a bare video id or any common YouTube URL shape; returns the id or null. */
export function extractYouTubeId(input) {
  const value = input?.trim();
  if (!value) return null;
  if (VIDEO_ID.test(value)) return value;

  try {
    const url = new URL(value);
    const host = url.hostname.replace(/^(www|m|music)\./, '');
    let id = null;
    if (host === 'youtu.be') {
      id = url.pathname.split('/')[1];
    } else if (host === 'youtube.com' || host === 'youtube-nocookie.com') {
      id = url.searchParams.get('v') ?? url.pathname.match(/^\/(?:embed|shorts|live)\/([\w-]{11})/)?.[1];
    }
    return id && VIDEO_ID.test(id) ? id : null;
  } catch {
    return null;
  }
}

export const getYouTubeThumbnail = (videoId) => `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`;

/** Telugu words find Telugu songs far more reliably than an English spelling of them. */
const searchTerms = (song) => song.titleTelugu || song.title;

export const getYouTubeSearchUrl = (song) =>
  `https://www.youtube.com/results?search_query=${encodeURIComponent(`${searchTerms(song)} Telugu Christmas song`)}`;

export const getGoogleSearchUrl = (song) =>
  `https://www.google.com/search?q=${encodeURIComponent(`${searchTerms(song)} Telugu Christmas song lyrics`)}`;

let apiPromise = null;

/** Loads the YouTube IFrame Player API once and resolves with the global `YT` object. */
export function loadYouTubeApi() {
  if (window.YT?.Player) return Promise.resolve(window.YT);
  if (apiPromise) return apiPromise;

  apiPromise = new Promise((resolve, reject) => {
    const previousCallback = window.onYouTubeIframeAPIReady;
    window.onYouTubeIframeAPIReady = () => {
      previousCallback?.();
      resolve(window.YT);
    };

    const script = document.createElement('script');
    script.src = 'https://www.youtube.com/iframe_api';
    script.async = true;
    script.onerror = () => {
      apiPromise = null; // allow a retry once the network is back
      script.remove();
      reject(new Error('Could not load the YouTube player.'));
    };
    document.head.append(script);
  });
  return apiPromise;
}
