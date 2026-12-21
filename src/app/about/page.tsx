import Link from 'next/link';

export default function AboutPage() {
  return (
    <div className="max-w-2xl">
      <h1 className="text-2xl font-bold mb-4">О проекте</h1>

      <p className="mb-4 text-slate-700">
        Учебный каталог модулей курса, выполненный на Next.js (App Router) +
        TypeScript + Tailwind CSS.
      </p>

      <p className="mb-4 text-slate-700">
        Реализовано: живой поиск, фильтр по направлению, сортировка по часам,
        страница модуля с обработкой несуществующих ID, избранное с сохранением
        в localStorage.
      </p>

      <div className="rounded-lg border bg-white p-4 mb-4 space-y-1">
        <p><strong>ФИО:</strong> Гарифов Андрей Андреевич</p>
        <p><strong>Группа:</strong> 01-23 ИСИП ОФ 9</p>
        <p><strong>Поток:</strong> 09:00</p>
      </div>

      <Link href="/" className="text-indigo-600 hover:underline">
        ← На главную
      </Link>
    </div>
  );
}
