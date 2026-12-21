'use client';

import { useEffect, useState } from 'react';

const STORAGE_KEY = 'favoriteModuleIds';

export function useFavorites() {
  const [favorites, setFavorites] = useState<number[]>([]);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed: unknown = JSON.parse(raw);
        if (Array.isArray(parsed)) {
          setFavorites(parsed.filter((x): x is number => typeof x === 'number'));
        }
      }
    } catch {}
    setReady(true);
  }, []);

  useEffect(() => {
    if (ready) localStorage.setItem(STORAGE_KEY, JSON.stringify(favorites));
  }, [favorites, ready]);

  const toggle = (id: number) =>
    setFavorites(prev =>
      prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]
    );

  return {
    favorites,
    toggle,
    isFavorite: (id: number) => favorites.includes(id),
  };
}
