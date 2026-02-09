import { BookOpen, Lightbulb, Calculator, History, Cpu, FlaskConical, BarChart3, Shuffle, Target, Layers } from 'lucide-react';

export default function TheoryPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="mb-12">
        <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-4 py-1.5 text-sm font-medium text-blue-700 dark:border-blue-800 dark:bg-blue-950/50 dark:text-blue-300">
          <BookOpen className="h-4 w-4" />
          Теоретическая часть
        </div>
        <h1 className="mb-4 text-3xl font-bold text-slate-900 sm:text-4xl dark:text-white">
          Метод Монте-Карло
        </h1>
        <p className="max-w-3xl text-lg text-slate-600 dark:text-slate-400">
          Метод Монте-Карло — это класс вычислительных алгоритмов, основанных на
          многократном случайном выборе для получения численных результатов. Это один из
          самых универсальных и мощных инструментов вычислительной математики.
        </p>
      </div>

      {/* Table of contents */}
      <nav className="mb-16 rounded-xl border border-slate-200 bg-slate-50 p-6 dark:border-slate-700 dark:bg-slate-800/50">
        <h2 className="mb-4 text-lg font-semibold text-slate-900 dark:text-white">Содержание</h2>
        <ol className="space-y-2 text-sm text-blue-600 dark:text-blue-400">
          <li><a href="#what-is" className="hover:underline">1. Что такое метод Монте-Карло?</a></li>
          <li><a href="#history" className="hover:underline">2. История метода</a></li>
          <li><a href="#math" className="hover:underline">3. Математические основы</a></li>
          <li><a href="#pi" className="hover:underline">4. Классический пример: вычисление числа π</a></li>
          <li><a href="#area" className="hover:underline">5. Вычисление площади произвольных фигур</a></li>
          <li><a href="#convergence" className="hover:underline">6. Сходимость и точность</a></li>
          <li><a href="#algorithms" className="hover:underline">7. Алгоритмы обнаружения попадания</a></li>
          <li><a href="#variations" className="hover:underline">8. Разновидности метода</a></li>
          <li><a href="#applications" className="hover:underline">9. Применение в реальном мире</a></li>
          <li><a href="#advantages" className="hover:underline">10. Преимущества и ограничения</a></li>
        </ol>
      </nav>

      {/* 1. What is Monte Carlo */}
      <section id="what-is" className="mb-16">
        <div className="flex items-start gap-3 mb-6">
          <div className="rounded-lg bg-blue-100 p-2 dark:bg-blue-900/50">
            <Lightbulb className="h-5 w-5 text-blue-600" />
          </div>
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
            1. Что такое метод Монте-Карло?
          </h2>
        </div>

        <div className="space-y-4 text-slate-600 dark:text-slate-400 leading-relaxed">
          <p>
            Метод Монте-Карло назван в честь знаменитого казино в Монако — символа случайности
            и вероятности. Это семейство статистических методов, использующих генерацию
            случайных (или псевдослучайных) чисел для решения математических задач, которые
            сложно или невозможно решить аналитически.
          </p>
          <p>
            Основная идея элегантно проста: если мы можем смоделировать случайный процесс,
            связанный с задачей, то, повторяя эксперимент достаточное количество раз, мы
            получим приближённый ответ с любой заданной точностью. Чем больше испытаний —
            тем точнее результат.
          </p>
          <p>
            Метод Монте-Карло особенно ценен в ситуациях, когда:
          </p>
          <ul className="space-y-2 ml-4">
            <li className="flex items-start gap-2">
              <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-blue-500" />
              <span>Аналитическое решение невозможно или слишком сложно</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-blue-500" />
              <span>Задача имеет высокую размерность (много переменных)</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-blue-500" />
              <span>Область интегрирования имеет сложную форму</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-blue-500" />
              <span>Необходимо моделировать стохастические (случайные) процессы</span>
            </li>
          </ul>

          <div className="rounded-xl border border-slate-200 bg-slate-50 p-6 dark:border-slate-700 dark:bg-slate-800/50">
            <h3 className="mb-3 font-semibold text-slate-900 dark:text-white">
              Ключевые принципы:
            </h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2">
                <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-blue-500" />
                <span>
                  <strong className="text-slate-900 dark:text-white">Случайная выборка:</strong>{' '}
                  генерация случайных точек в определённой области. Каждая точка
                  представляет собой один «эксперимент» или «испытание».
                </span>
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-blue-500" />
                <span>
                  <strong className="text-slate-900 dark:text-white">Закон больших чисел:</strong>{' '}
                  фундаментальная теорема теории вероятностей, гарантирующая, что среднее
                  значение результатов большого числа испытаний сходится к математическому
                  ожиданию.
                </span>
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-blue-500" />
                <span>
                  <strong className="text-slate-900 dark:text-white">Статистическая оценка:</strong>{' '}
                  отношение «удачных» исходов к общему числу испытаний даёт приближение
                  искомой величины.
                </span>
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-blue-500" />
                <span>
                  <strong className="text-slate-900 dark:text-white">Равномерное распределение:</strong>{' '}
                  точки должны быть распределены равномерно в области, чтобы обеспечить
                  несмещённость оценки.
                </span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* 2. History */}
      <section id="history" className="mb-16">
        <div className="flex items-start gap-3 mb-6">
          <div className="rounded-lg bg-amber-100 p-2 dark:bg-amber-900/50">
            <History className="h-5 w-5 text-amber-600" />
          </div>
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
            2. История метода
          </h2>
        </div>

        <div className="space-y-4 text-slate-600 dark:text-slate-400 leading-relaxed">
          <p>
            Хотя идеи, лежащие в основе метода Монте-Карло, использовались ещё в XVIII веке
            (например, «игла Бюффона» 1777 года для оценки числа π), современная формализация
            метода произошла в 1940-х годах.
          </p>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="rounded-xl border border-amber-200 bg-amber-50 p-5 dark:border-amber-800 dark:bg-amber-950/30">
              <h3 className="mb-2 font-semibold text-slate-900 dark:text-white">1777 — Игла Бюффона</h3>
              <p className="text-sm">
                Жорж-Луи Леклерк, граф де Бюффон, предложил эксперимент с бросанием иглы
                на разлинованную поверхность для оценки числа π. Это один из первых примеров
                использования случайности для решения математической задачи.
              </p>
            </div>
            <div className="rounded-xl border border-amber-200 bg-amber-50 p-5 dark:border-amber-800 dark:bg-amber-950/30">
              <h3 className="mb-2 font-semibold text-slate-900 dark:text-white">1946 — Рождение метода</h3>
              <p className="text-sm">
                Станислав Улам, восстанавливаясь после болезни и играя в пасьянс, задумался
                о вероятности успешного расклада. Вместо комбинаторных расчётов он предложил
                просто «разыграть» множество партий — так родилась идея метода.
              </p>
            </div>
            <div className="rounded-xl border border-amber-200 bg-amber-50 p-5 dark:border-amber-800 dark:bg-amber-950/30">
              <h3 className="mb-2 font-semibold text-slate-900 dark:text-white">1947 — Манхэттенский проект</h3>
              <p className="text-sm">
                Улам и Джон фон Нейман применили метод для моделирования диффузии нейтронов
                в ядерных реакторах в рамках Манхэттенского проекта. Николас Метрополис
                предложил название «Монте-Карло».
              </p>
            </div>
            <div className="rounded-xl border border-amber-200 bg-amber-50 p-5 dark:border-amber-800 dark:bg-amber-950/30">
              <h3 className="mb-2 font-semibold text-slate-900 dark:text-white">Современность</h3>
              <p className="text-sm">
                С развитием компьютеров метод стал одним из основных инструментов
                вычислительной науки. Сегодня он применяется в физике, финансах, инженерии,
                машинном обучении и многих других областях.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Math foundations */}
      <section id="math" className="mb-16">
        <div className="flex items-start gap-3 mb-6">
          <div className="rounded-lg bg-emerald-100 p-2 dark:bg-emerald-900/50">
            <Calculator className="h-5 w-5 text-emerald-600" />
          </div>
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
            3. Математические основы
          </h2>
        </div>

        <div className="space-y-6 text-slate-600 dark:text-slate-400 leading-relaxed">
          <p>
            Метод Монте-Карло основан на нескольких фундаментальных теоремах теории вероятностей.
          </p>

          <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-6 dark:border-emerald-800 dark:bg-emerald-950/30">
            <h3 className="mb-3 text-lg font-semibold text-slate-900 dark:text-white">
              Закон больших чисел (ЗБЧ)
            </h3>
            <p className="text-sm mb-3">
              Пусть X₁, X₂, ..., Xₙ — независимые одинаково распределённые случайные величины
              с конечным математическим ожиданием μ = E[X]. Тогда:
            </p>
            <div className="rounded-lg bg-white p-4 text-center font-mono dark:bg-slate-800">
              <span className="text-emerald-600">(X₁ + X₂ + ... + Xₙ) / n</span>
              {' → '}
              <span className="text-blue-600 font-bold">μ</span>
              <span className="text-slate-500 ml-2">при n → ∞</span>
            </div>
            <p className="text-sm mt-3">
              Это означает, что среднее значение результатов большого числа испытаний
              приближается к истинному математическому ожиданию.
            </p>
          </div>

          <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-6 dark:border-emerald-800 dark:bg-emerald-950/30">
            <h3 className="mb-3 text-lg font-semibold text-slate-900 dark:text-white">
              Центральная предельная теорема (ЦПТ)
            </h3>
            <p className="text-sm mb-3">
              ЦПТ объясняет, почему метод Монте-Карло работает и позволяет оценить точность.
              Сумма большого числа независимых случайных величин приближённо подчиняется
              нормальному распределению, что позволяет строить доверительные интервалы.
            </p>
            <div className="rounded-lg bg-white p-4 text-center font-mono text-sm dark:bg-slate-800">
              <span className="text-slate-500">Стандартная ошибка ≈</span>{' '}
              <span className="text-emerald-600 font-bold">σ / √n</span>
            </div>
            <p className="text-sm mt-3">
              где σ — стандартное отклонение, n — количество испытаний. Это даёт скорость
              сходимости O(1/√n).
            </p>
          </div>

          <div className="rounded-xl border border-slate-200 bg-slate-50 p-6 dark:border-slate-700 dark:bg-slate-800/50">
            <h3 className="mb-3 font-semibold text-slate-900 dark:text-white">
              Связь с интегрированием
            </h3>
            <p className="text-sm mb-3">
              Метод Монте-Карло можно рассматривать как способ численного интегрирования.
              Для вычисления интеграла функции f(x) на отрезке [a, b]:
            </p>
            <div className="rounded-lg bg-white p-4 text-center font-mono text-sm dark:bg-slate-800">
              <span className="text-blue-600">∫</span>
              <sub>a</sub>
              <sup>b</sup>
              <span className="text-slate-900 dark:text-white"> f(x) dx ≈ </span>
              <span className="text-emerald-600">(b - a) / n</span>
              <span className="text-slate-900 dark:text-white"> × Σ f(xᵢ)</span>
            </div>
            <p className="text-sm mt-3">
              где xᵢ — случайные точки, равномерно распределённые на [a, b]. Вычисление
              площади фигуры — частный случай этого подхода.
            </p>
          </div>
        </div>
      </section>

      {/* 4. Pi example */}
      <section id="pi" className="mb-16">
        <div className="flex items-start gap-3 mb-6">
          <div className="rounded-lg bg-violet-100 p-2 dark:bg-violet-900/50">
            <Target className="h-5 w-5 text-violet-600" />
          </div>
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
            4. Классический пример: вычисление числа π
          </h2>
        </div>

        <div className="space-y-6 text-slate-600 dark:text-slate-400 leading-relaxed">
          <p>
            Самый известный пример применения метода Монте-Карло — вычисление числа π.
            Рассмотрим его пошагово:
          </p>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            <div className="rounded-xl border border-violet-200 bg-violet-50 p-5 dark:border-violet-800 dark:bg-violet-950/30">
              <div className="mb-3 flex h-8 w-8 items-center justify-center rounded-full bg-violet-600 text-sm font-bold text-white">1</div>
              <h3 className="mb-2 font-semibold text-slate-900 dark:text-white">Постановка задачи</h3>
              <p className="text-sm">
                Впишем круг радиуса <em>r</em> в квадрат со стороной <em>2r</em>.
                Площадь круга = πr², площадь квадрата = 4r². Отношение площадей = π/4.
              </p>
            </div>
            <div className="rounded-xl border border-violet-200 bg-violet-50 p-5 dark:border-violet-800 dark:bg-violet-950/30">
              <div className="mb-3 flex h-8 w-8 items-center justify-center rounded-full bg-violet-600 text-sm font-bold text-white">2</div>
              <h3 className="mb-2 font-semibold text-slate-900 dark:text-white">Генерация точек</h3>
              <p className="text-sm">
                Генерируем N случайных точек внутри квадрата. Для каждой точки (x, y)
                проверяем: x² + y² ≤ r²? Если да — точка внутри круга.
              </p>
            </div>
            <div className="rounded-xl border border-violet-200 bg-violet-50 p-5 dark:border-violet-800 dark:bg-violet-950/30">
              <div className="mb-3 flex h-8 w-8 items-center justify-center rounded-full bg-violet-600 text-sm font-bold text-white">3</div>
              <h3 className="mb-2 font-semibold text-slate-900 dark:text-white">Вычисление</h3>
              <p className="text-sm">
                π ≈ 4 × (количество точек в круге / общее количество точек).
                Чем больше точек, тем точнее оценка.
              </p>
            </div>
          </div>

          <div className="rounded-xl border border-slate-200 bg-slate-50 p-6 dark:border-slate-700 dark:bg-slate-800/50">
            <h3 className="mb-3 font-semibold text-slate-900 dark:text-white">Пример расчёта</h3>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-slate-300 dark:border-slate-600">
                    <th className="py-2 text-left font-medium text-slate-900 dark:text-white">Точек (N)</th>
                    <th className="py-2 text-left font-medium text-slate-900 dark:text-white">Внутри круга</th>
                    <th className="py-2 text-left font-medium text-slate-900 dark:text-white">Оценка π</th>
                    <th className="py-2 text-left font-medium text-slate-900 dark:text-white">Ошибка</th>
                  </tr>
                </thead>
                <tbody className="font-mono text-xs">
                  <tr className="border-b border-slate-200 dark:border-slate-700">
                    <td className="py-2">100</td><td className="py-2">~79</td><td className="py-2">~3.16</td><td className="py-2 text-red-500">~0.6%</td>
                  </tr>
                  <tr className="border-b border-slate-200 dark:border-slate-700">
                    <td className="py-2">1 000</td><td className="py-2">~785</td><td className="py-2">~3.14</td><td className="py-2 text-amber-500">~0.05%</td>
                  </tr>
                  <tr className="border-b border-slate-200 dark:border-slate-700">
                    <td className="py-2">10 000</td><td className="py-2">~7 854</td><td className="py-2">~3.1416</td><td className="py-2 text-green-600">~0.002%</td>
                  </tr>
                  <tr>
                    <td className="py-2">1 000 000</td><td className="py-2">~785 398</td><td className="py-2">~3.141592</td><td className="py-2 text-green-600">&lt;0.001%</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Area calculation */}
      <section id="area" className="mb-16">
        <div className="flex items-start gap-3 mb-6">
          <div className="rounded-lg bg-emerald-100 p-2 dark:bg-emerald-900/50">
            <Layers className="h-5 w-5 text-emerald-600" />
          </div>
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
            5. Вычисление площади произвольных фигур
          </h2>
        </div>

        <div className="space-y-6 text-slate-600 dark:text-slate-400 leading-relaxed">
          <p>
            Вычисление площади — одно из самых наглядных применений метода Монте-Карло.
            Алгоритм работает для фигур любой сложности, включая те, для которых не
            существует аналитической формулы площади.
          </p>

          <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-6 dark:border-emerald-800 dark:bg-emerald-950/30">
            <h3 className="mb-4 text-lg font-semibold text-slate-900 dark:text-white">
              Формула вычисления площади:
            </h3>
            <div className="mb-4 rounded-lg bg-white p-4 text-center font-mono text-lg dark:bg-slate-800">
              <span className="text-emerald-600 font-bold">S</span>
              <sub className="text-slate-500">цель</sub>
              {' ≈ '}
              <span className="text-blue-600 font-bold">S</span>
              <sub className="text-slate-500">опорн</sub>
              {' × '}
              <span className="text-slate-900 dark:text-white">(</span>
              <span className="text-green-600 font-bold">N</span>
              <sub className="text-slate-500">внутри</sub>
              {' / '}
              <span className="text-slate-900 dark:text-white font-bold">N</span>
              <sub className="text-slate-500">всего</sub>
              <span className="text-slate-900 dark:text-white">)</span>
            </div>
            <ul className="space-y-1 text-sm">
              <li>
                <strong className="text-emerald-700 dark:text-emerald-300">S<sub>цель</sub></strong> — искомая площадь фигуры
              </li>
              <li>
                <strong className="text-blue-700 dark:text-blue-300">S<sub>опорн</sub></strong> — площадь опорной области (известна заранее)
              </li>
              <li>
                <strong className="text-green-700 dark:text-green-300">N<sub>внутри</sub></strong> — количество точек, попавших в целевую фигуру
              </li>
              <li>
                <strong className="text-slate-700 dark:text-slate-300">N<sub>всего</sub></strong> — общее количество сгенерированных точек внутри опорной области
              </li>
            </ul>
          </div>

          <div className="rounded-xl border border-slate-200 bg-slate-50 p-6 dark:border-slate-700 dark:bg-slate-800/50">
            <h3 className="mb-3 font-semibold text-slate-900 dark:text-white">
              Пошаговый алгоритм:
            </h3>
            <ol className="space-y-3 text-sm list-decimal list-inside">
              <li><strong className="text-slate-900 dark:text-white">Определите опорную область</strong> — простую фигуру (обычно прямоугольник) с известной площадью, полностью содержащую целевую фигуру.</li>
              <li><strong className="text-slate-900 dark:text-white">Определите целевую фигуру</strong> — фигуру, площадь которой нужно вычислить. Она должна полностью находиться внутри опорной области.</li>
              <li><strong className="text-slate-900 dark:text-white">Генерируйте случайные точки</strong> — равномерно распределённые внутри опорной области.</li>
              <li><strong className="text-slate-900 dark:text-white">Проверяйте попадание</strong> — для каждой точки определите, находится ли она внутри целевой фигуры.</li>
              <li><strong className="text-slate-900 dark:text-white">Вычислите площадь</strong> — используя формулу выше.</li>
            </ol>
          </div>

          <div className="rounded-xl border border-blue-200 bg-blue-50 p-6 dark:border-blue-800 dark:bg-blue-950/30">
            <h3 className="mb-3 font-semibold text-slate-900 dark:text-white">
              Важные условия:
            </h3>
            <ul className="space-y-2 text-sm">
              <li className="flex items-start gap-2">
                <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-blue-500" />
                <span>Целевая фигура должна <strong>полностью</strong> находиться внутри опорной области</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-blue-500" />
                <span>Точки должны генерироваться <strong>равномерно</strong> внутри опорной области</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-blue-500" />
                <span>Чем ближе площадь опорной области к площади целевой, тем <strong>эффективнее</strong> метод</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-blue-500" />
                <span>Необходим надёжный алгоритм определения <strong>попадания точки</strong> в целевую фигуру</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* 6. Convergence */}
      <section id="convergence" className="mb-16">
        <div className="flex items-start gap-3 mb-6">
          <div className="rounded-lg bg-cyan-100 p-2 dark:bg-cyan-900/50">
            <BarChart3 className="h-5 w-5 text-cyan-600" />
          </div>
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
            6. Сходимость и точность
          </h2>
        </div>

        <div className="space-y-6 text-slate-600 dark:text-slate-400 leading-relaxed">
          <p>
            Понимание скорости сходимости критически важно для практического применения
            метода Монте-Карло.
          </p>

          <div className="rounded-xl border border-cyan-200 bg-cyan-50 p-6 dark:border-cyan-800 dark:bg-cyan-950/30">
            <h3 className="mb-3 font-semibold text-slate-900 dark:text-white">
              Скорость сходимости: O(1/√N)
            </h3>
            <p className="text-sm mb-4">
              Погрешность метода Монте-Карло убывает пропорционально 1/√N, где N —
              количество точек. Это означает:
            </p>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div className="rounded-lg bg-white p-3 dark:bg-slate-800">
                <p className="text-xs text-slate-500 mb-1">Уменьшить ошибку в 2 раза:</p>
                <p className="font-mono font-bold text-cyan-600">×4 точек</p>
              </div>
              <div className="rounded-lg bg-white p-3 dark:bg-slate-800">
                <p className="text-xs text-slate-500 mb-1">Уменьшить ошибку в 10 раз:</p>
                <p className="font-mono font-bold text-cyan-600">×100 точек</p>
              </div>
              <div className="rounded-lg bg-white p-3 dark:bg-slate-800">
                <p className="text-xs text-slate-500 mb-1">Уменьшить ошибку в 100 раз:</p>
                <p className="font-mono font-bold text-cyan-600">×10 000 точек</p>
              </div>
              <div className="rounded-lg bg-white p-3 dark:bg-slate-800">
                <p className="text-xs text-slate-500 mb-1">Достичь ошибки &lt;0.1%:</p>
                <p className="font-mono font-bold text-cyan-600">~1 000 000 точек</p>
              </div>
            </div>
          </div>

          <div className="rounded-xl border border-slate-200 bg-slate-50 p-6 dark:border-slate-700 dark:bg-slate-800/50">
            <h3 className="mb-3 font-semibold text-slate-900 dark:text-white">
              Доверительные интервалы
            </h3>
            <p className="text-sm mb-3">
              Благодаря центральной предельной теореме, мы можем построить доверительный
              интервал для оценки. Для 95% доверительного интервала:
            </p>
            <div className="rounded-lg bg-white p-4 text-center font-mono text-sm dark:bg-slate-800">
              <span className="text-slate-900 dark:text-white">S ± 1.96 × σ / √N</span>
            </div>
            <p className="text-sm mt-3">
              где σ — стандартное отклонение оценки. Это позволяет количественно оценить
              надёжность полученного результата.
            </p>
          </div>

          <div className="rounded-xl border border-slate-200 bg-slate-50 p-6 dark:border-slate-700 dark:bg-slate-800/50">
            <h3 className="mb-3 font-semibold text-slate-900 dark:text-white">
              Сравнение с другими методами
            </h3>
            <p className="text-sm mb-3">
              Для одномерных задач метод Монте-Карло уступает классическим методам
              (трапеций, Симпсона). Однако его главное преимущество проявляется в
              многомерных задачах:
            </p>
            <ul className="space-y-1 text-sm">
              <li>- Метод трапеций в d измерениях: O(N<sup>-2/d</sup>)</li>
              <li>- Метод Монте-Карло: <strong>O(N<sup>-1/2</sup>)</strong> — не зависит от размерности!</li>
            </ul>
            <p className="text-sm mt-3">
              Это делает метод Монте-Карло незаменимым для задач с большим числом переменных
              (так называемое «проклятие размерности»).
            </p>
          </div>
        </div>
      </section>

      {/* 7. Hit detection */}
      <section id="algorithms" className="mb-16">
        <div className="flex items-start gap-3 mb-6">
          <div className="rounded-lg bg-rose-100 p-2 dark:bg-rose-900/50">
            <Cpu className="h-5 w-5 text-rose-600" />
          </div>
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
            7. Алгоритмы обнаружения попадания
          </h2>
        </div>

        <div className="space-y-6 text-slate-600 dark:text-slate-400 leading-relaxed">
          <p>
            Ключевая операция в методе Монте-Карло для вычисления площади — определение,
            находится ли точка внутри фигуры. Для разных типов фигур используются разные алгоритмы.
          </p>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-700 dark:bg-slate-800">
              <h3 className="mb-2 font-semibold text-slate-900 dark:text-white">Прямоугольник</h3>
              <p className="text-sm mb-2">Простейший случай — проверка координат:</p>
              <div className="rounded-lg bg-slate-50 p-3 font-mono text-xs dark:bg-slate-900">
                x₁ ≤ px ≤ x₂ <strong>и</strong> y₁ ≤ py ≤ y₂
              </div>
              <p className="text-xs mt-2 text-slate-500">Сложность: O(1)</p>
            </div>
            <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-700 dark:bg-slate-800">
              <h3 className="mb-2 font-semibold text-slate-900 dark:text-white">Круг</h3>
              <p className="text-sm mb-2">Проверка расстояния от центра:</p>
              <div className="rounded-lg bg-slate-50 p-3 font-mono text-xs dark:bg-slate-900">
                (px - cx)² + (py - cy)² ≤ r²
              </div>
              <p className="text-xs mt-2 text-slate-500">Сложность: O(1)</p>
            </div>
            <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-700 dark:bg-slate-800">
              <h3 className="mb-2 font-semibold text-slate-900 dark:text-white">Полигон (алгоритм трассировки лучей)</h3>
              <p className="text-sm mb-2">
                Проводим луч из точки и считаем пересечения с рёбрами полигона.
                Нечётное число пересечений = точка внутри.
              </p>
              <p className="text-xs mt-2 text-slate-500">Сложность: O(n), где n — число вершин</p>
            </div>
            <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-700 dark:bg-slate-800">
              <h3 className="mb-2 font-semibold text-slate-900 dark:text-white">Произвольная форма</h3>
              <p className="text-sm mb-2">
                Для растровых изображений — проверка цвета пикселя. Для сложных кривых —
                комбинация методов или аппроксимация полигоном.
              </p>
              <p className="text-xs mt-2 text-slate-500">Сложность: зависит от метода</p>
            </div>
          </div>
        </div>
      </section>

      {/* 8. Variations */}
      <section id="variations" className="mb-16">
        <div className="flex items-start gap-3 mb-6">
          <div className="rounded-lg bg-indigo-100 p-2 dark:bg-indigo-900/50">
            <Shuffle className="h-5 w-5 text-indigo-600" />
          </div>
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
            8. Разновидности метода
          </h2>
        </div>

        <div className="space-y-4 text-slate-600 dark:text-slate-400 leading-relaxed">
          <p>
            Существует множество вариаций метода Монте-Карло, каждая из которых оптимизирована
            для определённого класса задач.
          </p>

          <div className="space-y-4">
            {[
              {
                title: 'Простой (наивный) Монте-Карло',
                desc: 'Базовый вариант с равномерной случайной выборкой. Прост в реализации, но может быть неэффективен для некоторых задач.',
              },
              {
                title: 'Importance Sampling (выборка по значимости)',
                desc: 'Точки генерируются с большей плотностью в «важных» областях, что значительно ускоряет сходимость для задач с неравномерным вкладом разных областей.',
              },
              {
                title: 'Stratified Sampling (стратифицированная выборка)',
                desc: 'Область разбивается на подобласти (страты), и в каждой генерируется фиксированное число точек. Уменьшает дисперсию оценки.',
              },
              {
                title: 'Метод Метрополиса-Гастингса (MCMC)',
                desc: 'Марковская цепь Монте-Карло — генерирует последовательность зависимых выборок из сложных распределений. Основа байесовской статистики.',
              },
              {
                title: 'Квази-Монте-Карло',
                desc: 'Использует квазислучайные последовательности (Холтона, Соболя) вместо псевдослучайных чисел. Обеспечивает более равномерное покрытие и лучшую сходимость.',
              },
            ].map((item) => (
              <div key={item.title} className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-700 dark:bg-slate-800">
                <h3 className="mb-2 font-semibold text-slate-900 dark:text-white">{item.title}</h3>
                <p className="text-sm">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 9. Real-world applications */}
      <section id="applications" className="mb-16">
        <div className="flex items-start gap-3 mb-6">
          <div className="rounded-lg bg-teal-100 p-2 dark:bg-teal-900/50">
            <FlaskConical className="h-5 w-5 text-teal-600" />
          </div>
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
            9. Применение в реальном мире
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {[
            {
              title: 'Ядерная физика',
              desc: 'Моделирование диффузии нейтронов, ядерных реакций, взаимодействия частиц с веществом. Исторически первое применение метода.',
            },
            {
              title: 'Финансы и риск-менеджмент',
              desc: 'Оценка стоимости опционов (модель Блэка-Шоулза), расчёт Value at Risk (VaR), стресс-тестирование портфелей, кредитный скоринг.',
            },
            {
              title: 'Компьютерная графика',
              desc: 'Path tracing — трассировка путей света для фотореалистичного рендеринга. Используется в Pixar, Disney и игровых движках.',
            },
            {
              title: 'Машинное обучение',
              desc: 'Байесовский вывод, обучение с подкреплением (Monte Carlo Tree Search в AlphaGo), генеративные модели, оптимизация гиперпараметров.',
            },
            {
              title: 'Медицина',
              desc: 'Планирование лучевой терапии, моделирование распространения эпидемий, фармакокинетика, анализ клинических испытаний.',
            },
            {
              title: 'Инженерия',
              desc: 'Анализ надёжности конструкций, аэродинамическое моделирование, оптимизация цепей поставок, проектирование антенн.',
            },
            {
              title: 'Климатология',
              desc: 'Моделирование климатических систем, прогнозирование погоды, оценка неопределённости в климатических моделях.',
            },
            {
              title: 'Криптография',
              desc: 'Тестирование генераторов случайных чисел, анализ стойкости шифров, моделирование атак на криптосистемы.',
            },
          ].map((app) => (
            <div
              key={app.title}
              className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-700 dark:bg-slate-800"
            >
              <h3 className="mb-2 font-semibold text-slate-900 dark:text-white">
                {app.title}
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-400">{app.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 10. Advantages and limitations */}
      <section id="advantages">
        <div className="flex items-start gap-3 mb-6">
          <div className="rounded-lg bg-orange-100 p-2 dark:bg-orange-900/50">
            <BarChart3 className="h-5 w-5 text-orange-600" />
          </div>
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
            10. Преимущества и ограничения
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <div className="rounded-xl border border-green-200 bg-green-50 p-6 dark:border-green-800 dark:bg-green-950/30">
            <h3 className="mb-4 text-lg font-semibold text-green-800 dark:text-green-300">Преимущества</h3>
            <ul className="space-y-3 text-sm text-slate-600 dark:text-slate-400">
              <li className="flex items-start gap-2">
                <span className="mt-1 text-green-500 font-bold">+</span>
                <span><strong className="text-slate-900 dark:text-white">Универсальность</strong> — работает для фигур любой сложности</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-1 text-green-500 font-bold">+</span>
                <span><strong className="text-slate-900 dark:text-white">Простота реализации</strong> — алгоритм интуитивно понятен</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-1 text-green-500 font-bold">+</span>
                <span><strong className="text-slate-900 dark:text-white">Масштабируемость</strong> — сходимость не зависит от размерности</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-1 text-green-500 font-bold">+</span>
                <span><strong className="text-slate-900 dark:text-white">Параллелизм</strong> — легко распараллеливается на GPU/кластерах</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-1 text-green-500 font-bold">+</span>
                <span><strong className="text-slate-900 dark:text-white">Оценка ошибки</strong> — встроенная статистическая оценка точности</span>
              </li>
            </ul>
          </div>

          <div className="rounded-xl border border-red-200 bg-red-50 p-6 dark:border-red-800 dark:bg-red-950/30">
            <h3 className="mb-4 text-lg font-semibold text-red-800 dark:text-red-300">Ограничения</h3>
            <ul className="space-y-3 text-sm text-slate-600 dark:text-slate-400">
              <li className="flex items-start gap-2">
                <span className="mt-1 text-red-500 font-bold">−</span>
                <span><strong className="text-slate-900 dark:text-white">Медленная сходимость</strong> — O(1/√N) требует много точек для высокой точности</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-1 text-red-500 font-bold">−</span>
                <span><strong className="text-slate-900 dark:text-white">Случайность результата</strong> — каждый запуск даёт немного разный ответ</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-1 text-red-500 font-bold">−</span>
                <span><strong className="text-slate-900 dark:text-white">Зависимость от ГСЧ</strong> — качество результата зависит от генератора случайных чисел</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-1 text-red-500 font-bold">−</span>
                <span><strong className="text-slate-900 dark:text-white">Неэффективность для простых задач</strong> — для 1D-интегралов классические методы лучше</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-1 text-red-500 font-bold">−</span>
                <span><strong className="text-slate-900 dark:text-white">Вычислительные ресурсы</strong> — для высокой точности нужно много вычислений</span>
              </li>
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
}
