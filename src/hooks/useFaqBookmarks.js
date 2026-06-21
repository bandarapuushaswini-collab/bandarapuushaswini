/**
 * useFaqBookmarks.js
 * ------------------
 * Custom React hook that manages FAQ bookmark (favourite) state.
 * Bookmarks are stored in localStorage so they persist across sessions.
 *
 * Each FAQ item is uniquely identified by a composite key:
 *   `${categoryId}-${questionIndex}`
 *
 * Exported API:
 *   - bookmarks   : Set<string>  — currently bookmarked keys
 *   - isBookmarked : (key) => boolean
 *   - toggleBookmark : (key) => void
 *   - clearAll     : () => void
 */

import { useState, useCallback, useEffect } from 'react';

// The key used to persist bookmarks in localStorage
const STORAGE_KEY = 'faq_bookmarks_v1';

/**
 * Load existing bookmarks from localStorage.
 * Returns an empty Set if nothing is stored or parsing fails.
 */
function loadFromStorage() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return new Set();
    const parsed = JSON.parse(raw);
    // Ensure the stored value is an array before converting to Set
    return Array.isArray(parsed) ? new Set(parsed) : new Set();
  } catch {
    return new Set();
  }
}

/**
 * Persist the current bookmark Set to localStorage.
 */
function saveToStorage(set) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify([...set]));
  } catch (err) {
    console.warn('useFaqBookmarks: could not write to localStorage', err);
  }
}

export function useFaqBookmarks() {
  // Initialise state lazily from localStorage
  const [bookmarks, setBookmarks] = useState(() => loadFromStorage());

  // Whenever bookmarks change, persist them to localStorage
  useEffect(() => {
    saveToStorage(bookmarks);
  }, [bookmarks]);

  /** Returns true if the given key is currently bookmarked */
  const isBookmarked = useCallback(
    (key) => bookmarks.has(key),
    [bookmarks]
  );

  /**
   * Toggle the bookmark state for a given key.
   * Because Set is a reference type we must create a new Set to trigger
   * React's state diffing and cause a re-render.
   */
  const toggleBookmark = useCallback((key) => {
    setBookmarks((prev) => {
      const next = new Set(prev);
      if (next.has(key)) {
        next.delete(key);
      } else {
        next.add(key);
      }
      return next;
    });
  }, []);

  /** Remove all bookmarks (useful for a "Clear Favourites" button) */
  const clearAll = useCallback(() => {
    setBookmarks(new Set());
  }, []);

  return { bookmarks, isBookmarked, toggleBookmark, clearAll };
}
