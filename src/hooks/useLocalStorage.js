import { useEffect, useState } from 'react';

function read(key, fallback) {
  try {
    const stored = window.localStorage.getItem(key);
    return stored === null ? fallback : JSON.parse(stored);
  } catch {
    return fallback; // private mode, blocked storage, or corrupt value
  }
}

/** `useState` that persists to localStorage and still works when storage is unavailable. */
export function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(() => read(key, initialValue));

  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // Storage is full or blocked: keep working with in-memory state.
    }
  }, [key, value]);

  return [value, setValue];
}
