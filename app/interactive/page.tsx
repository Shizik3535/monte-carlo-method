'use client';

import dynamic from 'next/dynamic';
import { MousePointerClick } from 'lucide-react';

const InteractiveCanvas = dynamic(
  () => import('@/components/Interactive/InteractiveCanvas'),
  { ssr: false }
);

export default function InteractivePage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="mb-10">
        <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-violet-200 bg-violet-50 px-4 py-1.5 text-sm font-medium text-violet-700 dark:border-violet-800 dark:bg-violet-950/50 dark:text-violet-300">
          <MousePointerClick className="h-4 w-4" />
          Интерактивный режим
        </div>
        <h1 className="mb-4 text-3xl font-bold text-slate-900 sm:text-4xl dark:text-white">
          Вычисление площади
        </h1>
        <p className="max-w-3xl text-lg text-slate-600 dark:text-slate-400">
          Загрузите изображение или рисуйте на холсте. Задайте опорную область и
          целевую фигуру, затем запустите симуляцию Монте-Карло для вычисления площади.
        </p>
      </div>

      {/* Instructions */}
      <div className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
        {[
          {
            step: '1',
            title: 'Нарисуйте опорную область',
            desc: 'Выберите «Опорная» и нарисуйте прямоугольник или другую фигуру с известной площадью.',
          },
          {
            step: '2',
            title: 'Нарисуйте целевую фигуру',
            desc: 'Переключитесь на «Целевая» и нарисуйте фигуру, площадь которой хотите вычислить.',
          },
          {
            step: '3',
            title: 'Запустите симуляцию',
            desc: 'Нажмите «Старт» и наблюдайте, как точки заполняют область и вычисляется площадь.',
          },
        ].map((item) => (
          <div
            key={item.step}
            className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-700 dark:bg-slate-800"
          >
            <div className="mb-2 flex h-7 w-7 items-center justify-center rounded-full bg-violet-100 text-xs font-bold text-violet-700 dark:bg-violet-900/50 dark:text-violet-300">
              {item.step}
            </div>
            <h3 className="mb-1 text-sm font-semibold text-slate-900 dark:text-white">
              {item.title}
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">{item.desc}</p>
          </div>
        ))}
      </div>

      <InteractiveCanvas />
    </div>
  );
}
