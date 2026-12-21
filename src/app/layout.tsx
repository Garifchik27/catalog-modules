import type { Metadata } from 'next';
import Link from 'next/link';
import './globals.css';

export const metadata: Metadata = {
  title: 'Каталог модулей',
  description: 'Практическое задание: каталог учебных модулей',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ru">
      <body className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
        <header className="border-b bg-white">
          <nav className="max-w-6xl mx-auto flex items-center justify-between px-4 py-4">
            <Link href="/" className="text-xl font-bold">
              Каталог модулей
            </Link>
            <div className="flex gap-6 text-sm font-medium">
              <Link href="/" className="hover:text-indigo-600">
                Главная
              </Link>
              <Link href="/about" className="hover:text-indigo-600">
                О проекте
              </Link>
            </div>
          </nav>
        </header>

        <main className="flex-1 max-w-6xl mx-auto w-full px-4 py-8">
          {children}
        </main>

        <footer className="border-t bg-white px-4 py-4 text-center text-sm text-slate-600">
          Гарифов Андрей Андреевич · Группа 01-23 ИСИП ОФ 9 · Поток 09:00
        </footer>
      </body>
    </html>
  );
}
