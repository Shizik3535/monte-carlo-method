'use client';

import { useRef, useState, useCallback, useEffect } from 'react';
import { Play, Pause, RotateCcw, Plus } from 'lucide-react';

interface DemoPoint {
  x: number;
  y: number;
  isInside: boolean;
}

export default function MonteCarloDemo() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animRef = useRef<number | null>(null);
  const [points, setPoints] = useState<DemoPoint[]>([]);
  const [isRunning, setIsRunning] = useState(false);
  const [totalPoints, setTotalPoints] = useState(0);
  const [insidePoints, setInsidePoints] = useState(0);

  const SIZE = 400;
  const RADIUS = SIZE / 2;
  const CENTER = SIZE / 2;

  const drawCanvas = useCallback(
    (pts: DemoPoint[]) => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      ctx.clearRect(0, 0, SIZE, SIZE);

      // Draw square background
      ctx.fillStyle = '#f8fafc';
      ctx.fillRect(0, 0, SIZE, SIZE);
      ctx.strokeStyle = '#cbd5e1';
      ctx.lineWidth = 2;
      ctx.strokeRect(0, 0, SIZE, SIZE);

      // Draw circle
      ctx.beginPath();
      ctx.arc(CENTER, CENTER, RADIUS, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(59, 130, 246, 0.05)';
      ctx.fill();
      ctx.strokeStyle = '#3b82f6';
      ctx.lineWidth = 2;
      ctx.stroke();

      // Draw points
      pts.forEach((p) => {
        ctx.beginPath();
        ctx.arc(p.x, p.y, 1.5, 0, Math.PI * 2);
        ctx.fillStyle = p.isInside
          ? 'rgba(34, 197, 94, 0.8)'
          : 'rgba(239, 68, 68, 0.8)';
        ctx.fill();
      });
    },
    [CENTER, RADIUS, SIZE]
  );

  const addBatch = useCallback(
    (count: number) => {
      const newPts: DemoPoint[] = [];
      let inside = 0;

      for (let i = 0; i < count; i++) {
        const x = Math.random() * SIZE;
        const y = Math.random() * SIZE;
        const dx = x - CENTER;
        const dy = y - CENTER;
        const isInside = dx * dx + dy * dy <= RADIUS * RADIUS;
        if (isInside) inside++;
        newPts.push({ x, y, isInside });
      }

      setPoints((prev) => {
        const updated = [...prev, ...newPts];
        drawCanvas(updated);
        return updated;
      });
      setTotalPoints((prev) => prev + count);
      setInsidePoints((prev) => prev + inside);
    },
    [CENTER, RADIUS, SIZE, drawCanvas]
  );

  const start = useCallback(() => {
    setIsRunning(true);
    const animate = () => {
      addBatch(50);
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
    setPoints([]);
    setTotalPoints(0);
    setInsidePoints(0);
    const canvas = canvasRef.current;
    if (canvas) {
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.clearRect(0, 0, SIZE, SIZE);
        drawCanvas([]);
      }
    }
  }, [stop, drawCanvas, SIZE]);

  useEffect(() => {
    drawCanvas([]);
    return () => {
      if (animRef.current) cancelAnimationFrame(animRef.current);
    };
  }, [drawCanvas]);

  const estimatedPi = totalPoints > 0 ? (4 * insidePoints) / totalPoints : 0;
  const error = totalPoints > 0 ? Math.abs(estimatedPi - Math.PI) : 0;
  const errorPercent = totalPoints > 0 ? (error / Math.PI) * 100 : 0;

  return (
    <div className="flex flex-col items-center gap-6 lg:flex-row lg:items-start lg:gap-10">
      <div className="flex-shrink-0">
        <canvas
          ref={canvasRef}
          width={SIZE}
          height={SIZE}
          className="rounded-xl border border-slate-200 shadow-sm dark:border-slate-700"
        />
      </div>

      <div className="flex w-full max-w-sm flex-col gap-4">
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
            onClick={() => addBatch(100)}
            disabled={isRunning}
            className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50 disabled:opacity-50 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-300"
          >
            <Plus className="h-4 w-4" /> +100
          </button>
          <button
            onClick={() => addBatch(1000)}
            disabled={isRunning}
            className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50 disabled:opacity-50 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-300"
          >
            <Plus className="h-4 w-4" /> +1000
          </button>
          <button
            onClick={reset}
            className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-300"
          >
            <RotateCcw className="h-4 w-4" /> Сброс
          </button>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-700 dark:bg-slate-800">
          <h4 className="mb-3 text-sm font-semibold text-slate-900 dark:text-white">
            Результаты
          </h4>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-slate-500 dark:text-slate-400">Всего точек:</span>
              <span className="font-mono font-medium text-slate-900 dark:text-white">
                {totalPoints.toLocaleString()}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-green-600">Внутри круга:</span>
              <span className="font-mono font-medium text-green-600">
                {insidePoints.toLocaleString()}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-red-500">Вне круга:</span>
              <span className="font-mono font-medium text-red-500">
                {(totalPoints - insidePoints).toLocaleString()}
              </span>
            </div>
            <hr className="border-slate-200 dark:border-slate-600" />
            <div className="flex justify-between">
              <span className="text-slate-500 dark:text-slate-400">Оценка π:</span>
              <span className="font-mono font-bold text-blue-600">
                {estimatedPi.toFixed(6)}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500 dark:text-slate-400">Реальное π:</span>
              <span className="font-mono font-medium text-slate-900 dark:text-white">
                {Math.PI.toFixed(6)}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500 dark:text-slate-400">Ошибка:</span>
              <span
                className={`font-mono font-medium ${
                  errorPercent < 1
                    ? 'text-green-600'
                    : errorPercent < 5
                    ? 'text-amber-500'
                    : 'text-red-500'
                }`}
              >
                {errorPercent.toFixed(3)}%
              </span>
            </div>
          </div>
        </div>

        <div className="rounded-xl border border-blue-100 bg-blue-50 p-4 dark:border-blue-900 dark:bg-blue-950/30">
          <p className="text-xs leading-relaxed text-blue-700 dark:text-blue-300">
            <strong>Формула:</strong> π ≈ 4 × (точки внутри круга / всего точек).
            Круг вписан в квадрат, их отношение площадей = π/4.
          </p>
        </div>
      </div>
    </div>
  );
}
