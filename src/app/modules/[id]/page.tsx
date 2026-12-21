import Link from 'next/link';
import { COURSE_MODULES } from '@/data/modules';

export default async function ModulePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const module = COURSE_MODULES.find(m => m.id === Number(id));

  if (!module) {
    return (
      <div className="max-w-2xl">
        <h1 className="text-2xl font-bold mb-4">Модуль не найден</h1>
        <p className="mb-4 text-slate-700">
          Модуль с ID «{id}» не существует в каталоге.
        </p>
        <Link href="/" className="text-indigo-600 hover:underline">
          ← Назад к каталогу
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-2xl">
      <Link
        href="/"
        className="mb-4 inline-block text-indigo-600 hover:underline"
      >
        ← Назад к каталогу
      </Link>

      <div className="rounded-xl border bg-white p-6">
        <div className="mb-3 flex flex-wrap gap-2">
          <span className="rounded-full bg-indigo-100 px-3 py-1 text-xs font-semibold text-indigo-700">
            {module.track}
          </span>
          <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700">
            {module.level}
          </span>
          <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700">
            {module.hours} ч
          </span>
        </div>

        <h1 className="mb-3 text-2xl font-bold">{module.title}</h1>
        <p className="mb-4 text-slate-700">{module.fullDesc}</p>

        <h2 className="mb-2 text-lg font-semibold">Темы</h2>
        <ul className="list-disc space-y-1 pl-5 text-slate-700">
          {module.topics.map(t => (
            <li key={t}>{t}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}
