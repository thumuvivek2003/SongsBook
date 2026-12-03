import { useEffect, useState } from 'react';

function read(storageName, key, fallback) {
  try {
    const stored = window[storageName].getItem(key);
    return stored === null ? fallback : JSON.parse(stored);
  } catch {
    return fallback; // private mode, blocked storage, or corrupt value
  }
}

function usePersistentState(storageName, key, initialValue) {
  const [value, setValue] = useState(() => read(storageName, key, initialValue));

  useEffect(() => {
    try {
      window[storageName].setItem(key, JSON.stringify(value));
    } catch {
      // Storage is full or blocked: keep working with in-memory state.
    }
  }, [storageName, key, value]);

  return [value, setValue];
}

/** `useState` that is remembered on this device, and still works when storage is unavailable. */
export const useLocalStorage = (key, initialValue) => usePersistentState('localStorage', key, initialValue);

/** `useState` that lasts for this browser tab only — for "where was I?" state such as a list filter. */
export const useSessionStorage = (key, initialValue) => usePersistentState('sessionStorage', key, initialValue);
