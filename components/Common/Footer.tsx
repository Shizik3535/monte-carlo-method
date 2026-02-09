import { Dice5 } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-950">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
          <div className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-400">
            <Dice5 className="h-4 w-4 text-blue-600" />
            <span>Метод Монте-Карло — образовательный проект</span>
          </div>
          <p className="text-sm text-slate-500 dark:text-slate-500">
            Вычисление площади методом случайных точек
          </p>
        </div>
      </div>
    </footer>
  );
}
