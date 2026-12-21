'use client';

import { useMemo, useState } from 'react';
import ModuleCard from './ModuleCard';
import { type CourseModule, type ModuleTrack } from '@/data/modules';
import { useFavorites } from '@/hooks/useFavorites';

type TrackFilter = 'Все' | ModuleTrack;
type SortOrder = 'asc' | 'desc';

interface CatalogClientProps {
  modules: CourseModule[];
}

const TRACKS: TrackFilter[] = ['Все', 'Frontend', 'Backend', 'Инструменты'];

export default function CatalogClient({ modules }: CatalogClientProps) {
  const [search, setSearch] = useState('');
  const [track, setTrack] = useState<TrackFilter>('Все');
  const [sort, setSort] = useState<SortOrder>('asc');
  const [onlyFavorites, setOnlyFavorites] = useState(false);

  const { favorites, toggle, isFavorite } = useFavorites();

  const filtered = useMemo(() => {
    let items = modules.slice();

    const q = search.trim().toLowerCase();
    if (q) items = items.filter(m => m.title.toLowerCase().includes(q));

    if (track !== 'Все') items = items.filter(m => m.track === track);

    if (onlyFavorites) items = items.filter(m => favorites.includes(m.id));

    items.sort((a, b) =>
      sort === 'asc' ? a.hours - b.hours : b.hours - a.hours
    );

    return items;
  }, [modules, search, track, sort, onlyFavorites, favorites]);

  return (
    <>
      <div className="mb-6 grid gap-4 rounded-xl border bg-white p-4 sm:grid-cols-2 lg:grid-cols-4">
        <input
          type="search"
          value={search}
          onChange={e => setSearch(e.target.value)}
          placeholder="Поиск по названию…"
          className="rounded-lg border px-3 py-2 outline-none focus:ring-2 focus:ring-indigo-400"
        />

        <select
          value={track}
          onChange={e => setTrack(e.target.value as TrackFilter)}
          className="rounded-lg border px-3 py-2"
        >
          {TRACKS.map(t => (
            <option key={t} value={t}>{t}</option>
          ))}
        </select>

        <select
          value={sort}
          onChange={e => setSort(e.target.value as SortOrder)}
          className="rounded-lg border px-3 py-2"
        >
          <option value="asc">Часы: по возрастанию</option>
          <option value="desc">Часы: по убыванию</option>
        </select>

        <label className="flex items-center gap-2 rounded-lg border px-3 py-2 cursor-pointer select-none">
          <input
            type="checkbox"
            checked={onlyFavorites}
            onChange={e => setOnlyFavorites(e.target.checked)}
          />
          <span className="text-sm">Только избранное ({favorites.length})</span>
        </label>
      </div>

      {filtered.length === 0 ? (
        <p className="rounded-xl border bg-white p-8 text-center text-slate-600">
          Модули не найдены
        </p>
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map(m => (
            <ModuleCard
              key={m.id}
              module={m}
              isFavorite={isFavorite(m.id)}
              onToggleFavorite={() => toggle(m.id)}
            />
          ))}
        </div>
      )}
    </>
  );
}
