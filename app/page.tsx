import Link from 'next/link';
import { BookOpen, FlaskConical, MousePointerClick, ArrowRight, Dice5, Target, BarChart3 } from 'lucide-react';

const features = [
  {
    icon: BookOpen,
    title: 'Теоретическая часть',
    description:
      'Изучите математические основы метода Монте-Карло, концепции вероятности и примеры реального применения.',
    href: '/theory',
    color: 'from-blue-500 to-cyan-500',
    bgColor: 'bg-blue-50 dark:bg-blue-950/30',
  },
  {
    icon: FlaskConical,
    title: 'Практическая часть',
    description:
      'Пошаговые демонстрации вычисления площади с предопределёнными фигурами и визуализацией в реальном времени.',
    href: '/practice',
    color: 'from-emerald-500 to-teal-500',
    bgColor: 'bg-emerald-50 dark:bg-emerald-950/30',
  },
  {
    icon: MousePointerClick,
    title: 'Интерактивный режим',
    description:
      'Загрузите изображение, нарисуйте фигуры и вычислите площадь с помощью собственной симуляции Монте-Карло.',
    href: '/interactive',
    color: 'from-violet-500 to-purple-500',
    bgColor: 'bg-violet-50 dark:bg-violet-950/30',
  },
];

const stats = [
  { icon: Dice5, label: 'Случайные точки', value: 'До 100 000+' },
  { icon: Target, label: 'Точность', value: '< 1% ошибки' },
  { icon: BarChart3, label: 'Графики', value: 'В реальном времени' },
];

export default function Home() {
  return (
    <div className="relative">
      {/* Hero */}
      <section className="relative overflow-hidden px-4 py-20 sm:px-6 sm:py-32 lg:px-8">
        <div className="absolute inset-0 -z-10">
          <div className="absolute left-1/2 top-0 h-[500px] w-[800px] -translate-x-1/2 rounded-full bg-gradient-to-br from-blue-100 to-cyan-100 opacity-40 blur-3xl dark:from-blue-950 dark:to-cyan-950 dark:opacity-20" />
        </div>

        <div className="mx-auto max-w-4xl text-center">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-4 py-1.5 text-sm font-medium text-blue-700 dark:border-blue-800 dark:bg-blue-950/50 dark:text-blue-300">
            <Dice5 className="h-4 w-4" />
            Образовательный проект
          </div>

          <h1 className="mb-6 text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl lg:text-6xl dark:text-white">
            Метод{' '}
            <span className="bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">
              Монте-Карло
            </span>
          </h1>

          <p className="mx-auto mb-10 max-w-2xl text-lg text-slate-600 sm:text-xl dark:text-slate-400">
            Интерактивное изучение метода случайных точек для вычисления площади
            произвольных фигур. От теории к практике — всё в одном месте.
          </p>

          <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link
              href="/theory"
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-500/25 transition-all hover:shadow-xl hover:shadow-blue-500/30"
            >
              Начать изучение
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/interactive"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-slate-700 transition-all hover:border-slate-400 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800"
            >
              Попробовать интерактив
            </Link>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="border-y border-slate-200 bg-slate-50/50 px-4 py-12 sm:px-6 lg:px-8 dark:border-slate-800 dark:bg-slate-900/50">
        <div className="mx-auto grid max-w-4xl grid-cols-1 gap-8 sm:grid-cols-3">
          {stats.map((stat) => (
            <div key={stat.label} className="flex flex-col items-center gap-2 text-center">
              <stat.icon className="h-6 w-6 text-blue-600" />
              <p className="text-2xl font-bold text-slate-900 dark:text-white">{stat.value}</p>
              <p className="text-sm text-slate-500 dark:text-slate-400">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Feature cards */}
      <section className="px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <h2 className="mb-4 text-center text-3xl font-bold text-slate-900 dark:text-white">
            Разделы сайта
          </h2>
          <p className="mx-auto mb-12 max-w-2xl text-center text-slate-600 dark:text-slate-400">
            Выберите раздел для начала работы
          </p>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {features.map((feature) => (
              <Link
                key={feature.href}
                href={feature.href}
                className={`group relative overflow-hidden rounded-2xl border border-slate-200 ${feature.bgColor} p-6 transition-all hover:-translate-y-1 hover:shadow-xl dark:border-slate-800`}
              >
                <div
                  className={`mb-4 inline-flex rounded-xl bg-gradient-to-r ${feature.color} p-3 text-white shadow-lg`}
                >
                  <feature.icon className="h-6 w-6" />
                </div>
                <h3 className="mb-2 text-xl font-semibold text-slate-900 dark:text-white">
                  {feature.title}
                </h3>
                <p className="mb-4 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                  {feature.description}
                </p>
                <span className="inline-flex items-center gap-1 text-sm font-medium text-blue-600 transition-all group-hover:gap-2 dark:text-blue-400">
                  Перейти <ArrowRight className="h-4 w-4" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="border-t border-slate-200 bg-slate-50/50 px-4 py-20 sm:px-6 lg:px-8 dark:border-slate-800 dark:bg-slate-900/50">
        <div className="mx-auto max-w-4xl">
          <h2 className="mb-12 text-center text-3xl font-bold text-slate-900 dark:text-white">
            Как это работает?
          </h2>
          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            {[
              {
                step: '01',
                title: 'Определите область',
                desc: 'Задайте опорную прямоугольную область с известной площадью и целевую фигуру внутри неё.',
              },
              {
                step: '02',
                title: 'Генерация точек',
                desc: 'Случайные точки равномерно распределяются внутри опорной области.',
              },
              {
                step: '03',
                title: 'Вычисление площади',
                desc: 'Площадь ≈ (точки внутри / всего точек) × площадь опорной области. Чем больше точек, тем точнее результат.',
              },
            ].map((item) => (
              <div key={item.step} className="text-center">
                <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-r from-blue-600 to-cyan-600 text-lg font-bold text-white">
                  {item.step}
                </div>
                <h3 className="mb-2 text-lg font-semibold text-slate-900 dark:text-white">
                  {item.title}
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-400">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
