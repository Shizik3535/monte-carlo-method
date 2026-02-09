'use client';

import dynamic from 'next/dynamic';
import { FlaskConical } from 'lucide-react';

const PracticeSimulation = dynamic(
  () => import('@/components/Practice/PracticeSimulation'),
  { ssr: false }
);

export default function PracticePage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="mb-10">
        <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-4 py-1.5 text-sm font-medium text-emerald-700 dark:border-emerald-800 dark:bg-emerald-950/50 dark:text-emerald-300">
          <FlaskConical className="h-4 w-4" />
          Практическая часть
        </div>
        <h1 className="mb-4 text-3xl font-bold text-slate-900 sm:text-4xl dark:text-white">
          Пошаговая демонстрация
        </h1>
        <p className="max-w-3xl text-lg text-slate-600 dark:text-slate-400">
          Используйте пресеты или нарисуйте собственные фигуры. Запустите симуляцию
          и наблюдайте, как метод Монте-Карло вычисляет площадь целевой фигуры.
        </p>
      </div>

      {/* Instruction banner */}
      <div className="mb-8 rounded-xl border border-emerald-200 bg-emerald-50 p-4 dark:border-emerald-800 dark:bg-emerald-950/30">
        <p className="text-sm text-emerald-700 dark:text-emerald-300">
          <strong>Как это работает:</strong> Опорная область (оранжевая граница) имеет
          известную площадь. Случайные точки генерируются только внутри неё. Отношение точек,
          попавших в целевую фигуру (синяя граница), к общему числу точек даёт оценку площади.
          Используйте пресеты справа или нарисуйте произвольные фигуры инструментами на панели.
        </p>
      </div>

      <PracticeSimulation />
    </div>
  );
}
