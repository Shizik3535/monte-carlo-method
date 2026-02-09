'use client';

import { useRef, useState, useCallback, useEffect } from 'react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler,
} from 'chart.js';
import { Line } from 'react-chartjs-2';
import { Play, Pause, RotateCcw } from 'lucide-react';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler
);

interface DataPoint {
  n: number;
  estimate: number;
}

export default function ConvergenceChart() {
  const [dataPoints, setDataPoints] = useState<DataPoint[]>([]);
  const [isRunning, setIsRunning] = useState(false);
  const animRef = useRef<number | null>(null);
  const stateRef = useRef({ total: 0, inside: 0 });

  const addBatch = useCallback(() => {
    const BATCH = 200;
    let inside = 0;
    for (let i = 0; i < BATCH; i++) {
      const x = Math.random();
      const y = Math.random();
      if (x * x + y * y <= 1) inside++;
    }

    stateRef.current.total += BATCH;
    stateRef.current.inside += inside;

    const estimate =
      (4 * stateRef.current.inside) / stateRef.current.total;

    setDataPoints((prev) => [
      ...prev,
      { n: stateRef.current.total, estimate },
    ]);
  }, []);

  const start = useCallback(() => {
    setIsRunning(true);
    const animate = () => {
      addBatch();
      animRef.current = requestAnimationFrame(animate);
    };
    animRef.current = requestAnimationFrame(animate);
  }, [addBatch]);

  const stop = useCallback(() => {
    setIsRunning(false);
    if (animRef.current) {
      cancelAnimationFrame(animRef.current);
      animRef.current = null;
    }
  }, []);

  const reset = useCallback(() => {
    stop();
    stateRef.current = { total: 0, inside: 0 };
    setDataPoints([]);
  }, [stop]);

  useEffect(() => {
    return () => {
      if (animRef.current) cancelAnimationFrame(animRef.current);
    };
  }, []);

  const sampled = dataPoints.filter((_, i) => i % 5 === 0 || i === dataPoints.length - 1);

  const chartData = {
    labels: sampled.map((d) => d.n.toString()),
    datasets: [
      {
        label: 'Оценка π',
        data: sampled.map((d) => d.estimate),
        borderColor: '#3b82f6',
        backgroundColor: 'rgba(59, 130, 246, 0.1)',
        fill: false,
        tension: 0.3,
        pointRadius: 0,
        borderWidth: 2,
      },
      {
        label: 'Реальное π',
        data: sampled.map(() => Math.PI),
        borderColor: '#ef4444',
        borderDash: [5, 5],
        pointRadius: 0,
        borderWidth: 1.5,
        fill: false,
      },
    ],
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    animation: { duration: 0 } as const,
    plugins: {
      legend: {
        position: 'top' as const,
        labels: {
          usePointStyle: true,
          padding: 20,
          font: { size: 12 },
        },
      },
      tooltip: {
        callbacks: {
          // eslint-disable-next-line @typescript-eslint/no-explicit-any
          label: (ctx: any) =>
            `${ctx.dataset.label}: ${(ctx.parsed.y ?? 0).toFixed(6)}`,
        },
      },
    },
    scales: {
      x: {
        title: { display: true, text: 'Количество точек', font: { size: 12 } },
        ticks: {
          maxTicksLimit: 8,
          font: { size: 10 },
        },
        grid: { display: false },
      },
      y: {
        title: { display: true, text: 'Оценка π', font: { size: 12 } },
        min: 2.5,
        max: 3.8,
        ticks: { font: { size: 10 } },
        grid: { color: 'rgba(0,0,0,0.05)' },
      },
    },
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2">
        <button
          onClick={isRunning ? stop : start}
          className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium text-white transition-colors ${
            isRunning
              ? 'bg-amber-500 hover:bg-amber-600'
              : 'bg-blue-600 hover:bg-blue-700'
          }`}
        >
          {isRunning ? (
            <>
              <Pause className="h-4 w-4" /> Пауза
            </>
          ) : (
            <>
              <Play className="h-4 w-4" /> Старт
            </>
          )}
        </button>
        <button
          onClick={reset}
          className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-300"
        >
          <RotateCcw className="h-4 w-4" /> Сброс
        </button>
        {dataPoints.length > 0 && (
          <span className="flex items-center text-sm text-slate-500 dark:text-slate-400">
            Точек: {stateRef.current.total.toLocaleString()} | π ≈{' '}
            {dataPoints[dataPoints.length - 1]?.estimate.toFixed(6)}
          </span>
        )}
      </div>

      <div className="h-[350px] rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-700 dark:bg-slate-800">
        <Line data={chartData} options={chartOptions} />
      </div>
    </div>
  );
}
