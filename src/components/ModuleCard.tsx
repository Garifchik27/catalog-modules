'use client';

import Link from 'next/link';
import type { CourseModule } from '@/data/modules';

interface ModuleCardProps {
  module: CourseModule;
  isFavorite: boolean;
  onToggleFavorite: () => void;
}

export default function ModuleCard({
  module,
  isFavorite,
  onToggleFavorite,
}: ModuleCardProps) {
  return (
    <article className="relative flex flex-col gap-3 rounded-xl border bg-white p-5 shadow-sm hover:shadow-md transition">
      <button
        type="button"
        onClick={onToggleFavorite}
        aria-label={isFavorite ? 'Убрать из избранного' : 'Добавить в избранное'}
        title={isFavorite ? 'Убрать из избранного' : 'В избранное'}
        className={
          'absolute top-3 right-3 text-2xl leading-none transition ' +
          (isFavorite ? 'text-amber-500' : 'text-slate-300 hover:text-amber-400')
        }
      >
        {isFavorite ? '★' : '☆'}
      </button>

      <div className="flex flex-wrap gap-2 pr-10">
        <span className="rounded-full bg-indigo-100 px-3 py-1 text-xs font-semibold text-indigo-700">
          {module.track}
        </span>
        <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700">
          {module.level}
        </span>
      </div>

      <h2 className="text-lg font-semibold">
        <Link href={'/modules/' + module.id} className="hover:text-indigo-600">
          {module.title}
        </Link>
      </h2>

      <p className="text-sm text-slate-600 flex-1">{module.shortDesc}</p>

      <p className="text-xs text-slate-500">{module.hours} ч</p>
    </article>
  );
}
