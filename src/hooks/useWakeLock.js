import { useEffect } from 'react';

export const isWakeLockSupported = typeof navigator !== 'undefined' && 'wakeLock' in navigator;

/** Keeps the screen on while `enabled` — the phone must not sleep mid-carol. */
export function useWakeLock(enabled) {
  useEffect(() => {
    if (!enabled || !isWakeLockSupported) return undefined;

    let sentinel = null;
    let cancelled = false;

    const acquire = async () => {
      if (document.visibilityState !== 'visible') return;
      try {
        const lock = await navigator.wakeLock.request('screen');
        if (cancelled) lock.release();
        else sentinel = lock;
      } catch {
        // The browser refused (e.g. battery saver). Nothing to do.
      }
    };

    acquire();
    // The lock is dropped whenever the tab is hidden, so take it again on return.
    document.addEventListener('visibilitychange', acquire);

    return () => {
      cancelled = true;
      document.removeEventListener('visibilitychange', acquire);
      sentinel?.release().catch(() => {});
    };
  }, [enabled]);
}
