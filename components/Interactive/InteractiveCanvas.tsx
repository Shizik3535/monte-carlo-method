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
} from 'chart.js';
import { Line } from 'react-chartjs-2';
import {
  Play,
  Pause,
  RotateCcw,
  Plus,
  Square,
  Circle,
  Pentagon,
  Pencil,
  Trash2,
  MousePointer,
  Ruler,
  Download,
} from 'lucide-react';
import ImageUploader from './ImageUploader';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

type Tool = 'select' | 'rectangle' | 'circle' | 'polygon' | 'freehand';

interface DrawnShape {
  id: string;
  type: Tool;
  role: 'reference' | 'target';
  points: { x: number; y: number }[];
  x?: number;
  y?: number;
  width?: number;
  height?: number;
  radius?: number;
  color: string;
}

interface SimPoint {
  x: number;
  y: number;
  isInside: boolean;
}

interface HistEntry {
  n: number;
  estimated: number;
}

const CANVAS_W = 700;
const CANVAS_H = 500;

function pointInRect(px: number, py: number, s: DrawnShape): boolean {
  return (
    px >= (s.x ?? 0) &&
    px <= (s.x ?? 0) + (s.width ?? 0) &&
    py >= (s.y ?? 0) &&
    py <= (s.y ?? 0) + (s.height ?? 0)
  );
}

function pointInCircle(px: number, py: number, s: DrawnShape): boolean {
  const dx = px - (s.x ?? 0);
  const dy = py - (s.y ?? 0);
  return dx * dx + dy * dy <= (s.radius ?? 0) ** 2;
}

function pointInPolygon(
  px: number,
  py: number,
  vertices: { x: number; y: number }[]
): boolean {
  let inside = false;
  for (let i = 0, j = vertices.length - 1; i < vertices.length; j = i++) {
    const xi = vertices[i].x,
      yi = vertices[i].y;
    const xj = vertices[j].x,
      yj = vertices[j].y;
    const intersect =
      yi > py !== yj > py && px < ((xj - xi) * (py - yi)) / (yj - yi) + xi;
    if (intersect) inside = !inside;
  }
  return inside;
}

function pointInShape(px: number, py: number, s: DrawnShape): boolean {
  switch (s.type) {
    case 'rectangle':
      return pointInRect(px, py, s);
    case 'circle':
      return pointInCircle(px, py, s);
    case 'polygon':
    case 'freehand':
      return pointInPolygon(px, py, s.points);
    default:
      return false;
  }
}

function shapeArea(s: DrawnShape): number {
  switch (s.type) {
    case 'rectangle':
      return (s.width ?? 0) * (s.height ?? 0);
    case 'circle':
      return Math.PI * (s.radius ?? 0) ** 2;
    case 'polygon':
    case 'freehand': {
      let area = 0;
      const v = s.points;
      for (let i = 0; i < v.length; i++) {
        const j = (i + 1) % v.length;
        area += v[i].x * v[j].y - v[j].x * v[i].y;
      }
      return Math.abs(area) / 2;
    }
    default:
      return 0;
  }
}

function getShapeBounds(s: DrawnShape) {
  switch (s.type) {
    case 'rectangle':
      return {
        minX: s.x ?? 0,
        minY: s.y ?? 0,
        maxX: (s.x ?? 0) + (s.width ?? 0),
        maxY: (s.y ?? 0) + (s.height ?? 0),
      };
    case 'circle':
      return {
        minX: (s.x ?? 0) - (s.radius ?? 0),
        minY: (s.y ?? 0) - (s.radius ?? 0),
        maxX: (s.x ?? 0) + (s.radius ?? 0),
        maxY: (s.y ?? 0) + (s.radius ?? 0),
      };
    case 'polygon':
    case 'freehand': {
      const xs = s.points.map((p) => p.x);
      const ys = s.points.map((p) => p.y);
      return {
        minX: Math.min(...xs),
        minY: Math.min(...ys),
        maxX: Math.max(...xs),
        maxY: Math.max(...ys),
      };
    }
    default:
      return { minX: 0, minY: 0, maxX: CANVAS_W, maxY: CANVAS_H };
  }
}

export default function InteractiveCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animRef = useRef<number | null>(null);

  const [bgImage, setBgImage] = useState<HTMLImageElement | null>(null);
  const [tool, setTool] = useState<Tool>('rectangle');
  const [drawingRole, setDrawingRole] = useState<'reference' | 'target'>('reference');
  const [shapes, setShapes] = useState<DrawnShape[]>([]);
  const [isDrawing, setIsDrawing] = useState(false);
  const [drawStart, setDrawStart] = useState<{ x: number; y: number } | null>(null);
  const [currentPoints, setCurrentPoints] = useState<{ x: number; y: number }[]>([]);

  const [simPoints, setSimPoints] = useState<SimPoint[]>([]);
  const [isRunning, setIsRunning] = useState(false);
  const [history, setHistory] = useState<HistEntry[]>([]);
  const totalRef = useRef(0);
  const insideRef = useRef(0);

  const [scale, setScale] = useState({ pixelsPerUnit: 100, unitLabel: 'см' });

  const refShape = shapes.find((s) => s.role === 'reference');
  const targetShape = shapes.find((s) => s.role === 'target');

  // --- Helper to draw a shape path ---
  const traceShapePath = useCallback(
    (ctx: CanvasRenderingContext2D, s: DrawnShape) => {
      ctx.beginPath();
      switch (s.type) {
        case 'rectangle':
          ctx.rect(s.x ?? 0, s.y ?? 0, s.width ?? 0, s.height ?? 0);
          break;
        case 'circle':
          ctx.arc(s.x ?? 0, s.y ?? 0, s.radius ?? 0, 0, Math.PI * 2);
          break;
        case 'polygon':
        case 'freehand':
          if (s.points.length > 0) {
            ctx.moveTo(s.points[0].x, s.points[0].y);
            for (let i = 1; i < s.points.length; i++) {
              ctx.lineTo(s.points[i].x, s.points[i].y);
            }
            ctx.closePath();
          }
          break;
      }
    },
    []
  );

  // --- Drawing ---
  const drawAll = useCallback(
    (pts: SimPoint[] = []) => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      ctx.clearRect(0, 0, CANVAS_W, CANVAS_H);

      // Background
      if (bgImage) {
        ctx.drawImage(bgImage, 0, 0, CANVAS_W, CANVAS_H);
      } else {
        ctx.fillStyle = '#f8fafc';
        ctx.fillRect(0, 0, CANVAS_W, CANVAS_H);

        // Grid
        ctx.strokeStyle = 'rgba(0,0,0,0.04)';
        ctx.lineWidth = 1;
        for (let x = 0; x <= CANVAS_W; x += 50) {
          ctx.beginPath();
          ctx.moveTo(x, 0);
          ctx.lineTo(x, CANVAS_H);
          ctx.stroke();
        }
        for (let y = 0; y <= CANVAS_H; y += 50) {
          ctx.beginPath();
          ctx.moveTo(0, y);
          ctx.lineTo(CANVAS_W, y);
          ctx.stroke();
        }
      }

      // Draw shape fills (under points)
      shapes.forEach((s) => {
        const isRef = s.role === 'reference';
        ctx.fillStyle = isRef
          ? 'rgba(249, 115, 22, 0.04)'
          : 'rgba(59, 130, 246, 0.08)';
        traceShapePath(ctx, s);
        ctx.fill();
      });

      // Draw simulation points (middle layer)
      pts.forEach((p) => {
        ctx.beginPath();
        ctx.arc(p.x, p.y, 1.2, 0, Math.PI * 2);
        ctx.fillStyle = p.isInside
          ? 'rgba(34, 197, 94, 0.7)'
          : 'rgba(239, 68, 68, 0.6)';
        ctx.fill();
      });

      // Draw shape borders ON TOP of points
      shapes.forEach((s) => {
        const isRef = s.role === 'reference';
        ctx.strokeStyle = isRef ? '#f97316' : '#3b82f6';
        ctx.lineWidth = isRef ? 2.5 : 2.5;
        ctx.setLineDash([]);
        traceShapePath(ctx, s);
        ctx.stroke();
      });

      // Draw current drawing preview
      if (isDrawing && currentPoints.length > 0) {
        ctx.beginPath();
        ctx.strokeStyle = drawingRole === 'reference' ? '#f97316' : '#3b82f6';
        ctx.lineWidth = 2;
        ctx.setLineDash([3, 3]);
        if (tool === 'polygon' || tool === 'freehand') {
          ctx.moveTo(currentPoints[0].x, currentPoints[0].y);
          for (let i = 1; i < currentPoints.length; i++) {
            ctx.lineTo(currentPoints[i].x, currentPoints[i].y);
          }
        }
        ctx.stroke();
        ctx.setLineDash([]);
      }
    },
    [bgImage, shapes, isDrawing, currentPoints, tool, drawingRole, traceShapePath]
  );

  useEffect(() => {
    drawAll(simPoints);
  }, [drawAll, simPoints]);

  // --- Mouse handlers ---
  const getCanvasPos = useCallback(
    (e: React.MouseEvent<HTMLCanvasElement>) => {
      const canvas = canvasRef.current;
      if (!canvas) return { x: 0, y: 0 };
      const rect = canvas.getBoundingClientRect();
      const scaleX = CANVAS_W / rect.width;
      const scaleY = CANVAS_H / rect.height;
      return {
        x: (e.clientX - rect.left) * scaleX,
        y: (e.clientY - rect.top) * scaleY,
      };
    },
    []
  );

  const handleMouseDown = useCallback(
    (e: React.MouseEvent<HTMLCanvasElement>) => {
      if (tool === 'select') return;
      const pos = getCanvasPos(e);

      if (tool === 'rectangle' || tool === 'circle') {
        setIsDrawing(true);
        setDrawStart(pos);
      } else if (tool === 'polygon') {
        if (!isDrawing) {
          setIsDrawing(true);
          setCurrentPoints([pos]);
        } else {
          // Check if close to first point to finish
          const first = currentPoints[0];
          const dist = Math.hypot(pos.x - first.x, pos.y - first.y);
          if (dist < 15 && currentPoints.length >= 3) {
            // Finish polygon
            const newShape: DrawnShape = {
              id: Date.now().toString(),
              type: 'polygon',
              role: drawingRole,
              points: [...currentPoints],
              color: drawingRole === 'reference' ? '#94a3b8' : '#3b82f6',
            };
            setShapes((prev) => [
              ...prev.filter((s) => s.role !== drawingRole),
              newShape,
            ]);
            setIsDrawing(false);
            setCurrentPoints([]);
          } else {
            setCurrentPoints((prev) => [...prev, pos]);
          }
        }
      } else if (tool === 'freehand') {
        setIsDrawing(true);
        setCurrentPoints([pos]);
      }
    },
    [tool, getCanvasPos, isDrawing, currentPoints, drawingRole]
  );

  const handleMouseMove = useCallback(
    (e: React.MouseEvent<HTMLCanvasElement>) => {
      if (!isDrawing) return;
      const pos = getCanvasPos(e);

      if (tool === 'rectangle' && drawStart) {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;
        drawAll(simPoints);
        ctx.beginPath();
        ctx.strokeStyle = drawingRole === 'reference' ? '#f97316' : '#3b82f6';
        ctx.lineWidth = 2;
        ctx.setLineDash([3, 3]);
        ctx.rect(
          drawStart.x,
          drawStart.y,
          pos.x - drawStart.x,
          pos.y - drawStart.y
        );
        ctx.stroke();
        ctx.setLineDash([]);
      } else if (tool === 'circle' && drawStart) {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;
        drawAll(simPoints);
        const radius = Math.hypot(pos.x - drawStart.x, pos.y - drawStart.y);
        ctx.beginPath();
        ctx.strokeStyle = drawingRole === 'reference' ? '#f97316' : '#3b82f6';
        ctx.lineWidth = 2;
        ctx.setLineDash([3, 3]);
        ctx.arc(drawStart.x, drawStart.y, radius, 0, Math.PI * 2);
        ctx.stroke();
        ctx.setLineDash([]);
      } else if (tool === 'freehand') {
        setCurrentPoints((prev) => [...prev, pos]);
      }
    },
    [isDrawing, tool, drawStart, getCanvasPos, drawAll, simPoints, drawingRole]
  );

  const handleMouseUp = useCallback(
    (e: React.MouseEvent<HTMLCanvasElement>) => {
      if (!isDrawing) return;
      const pos = getCanvasPos(e);

      if (tool === 'rectangle' && drawStart) {
        const x = Math.min(drawStart.x, pos.x);
        const y = Math.min(drawStart.y, pos.y);
        const w = Math.abs(pos.x - drawStart.x);
        const h = Math.abs(pos.y - drawStart.y);

        if (w > 10 && h > 10) {
          const newShape: DrawnShape = {
            id: Date.now().toString(),
            type: 'rectangle',
            role: drawingRole,
            points: [],
            x,
            y,
            width: w,
            height: h,
            color: drawingRole === 'reference' ? '#94a3b8' : '#3b82f6',
          };
          setShapes((prev) => [
            ...prev.filter((s) => s.role !== drawingRole),
            newShape,
          ]);
        }
        setIsDrawing(false);
        setDrawStart(null);
      } else if (tool === 'circle' && drawStart) {
        const radius = Math.hypot(pos.x - drawStart.x, pos.y - drawStart.y);
        if (radius > 10) {
          const newShape: DrawnShape = {
            id: Date.now().toString(),
            type: 'circle',
            role: drawingRole,
            points: [],
            x: drawStart.x,
            y: drawStart.y,
            radius,
            color: drawingRole === 'reference' ? '#94a3b8' : '#3b82f6',
          };
          setShapes((prev) => [
            ...prev.filter((s) => s.role !== drawingRole),
            newShape,
          ]);
        }
        setIsDrawing(false);
        setDrawStart(null);
      } else if (tool === 'freehand' && currentPoints.length > 5) {
        const newShape: DrawnShape = {
          id: Date.now().toString(),
          type: 'freehand',
          role: drawingRole,
          points: [...currentPoints],
          color: drawingRole === 'reference' ? '#94a3b8' : '#3b82f6',
        };
        setShapes((prev) => [
          ...prev.filter((s) => s.role !== drawingRole),
          newShape,
        ]);
        setIsDrawing(false);
        setCurrentPoints([]);
      }
    },
    [isDrawing, tool, drawStart, getCanvasPos, drawingRole, currentPoints]
  );

  // --- Simulation ---
  const addSimBatch = useCallback(
    (count: number) => {
      if (!refShape) return;
      const bounds = getShapeBounds(refShape);

      const newPts: SimPoint[] = [];
      let inside = 0;
      let generated = 0;

      // Generate exactly `count` points that are INSIDE the reference shape
      const maxAttempts = count * 10;
      let attempts = 0;
      while (generated < count && attempts < maxAttempts) {
        attempts++;
        const x =
          bounds.minX + Math.random() * (bounds.maxX - bounds.minX);
        const y =
          bounds.minY + Math.random() * (bounds.maxY - bounds.minY);

        // Skip points outside reference shape (rejection sampling)
        if (!pointInShape(x, y, refShape)) {
          continue;
        }

        generated++;
        const isIn = targetShape ? pointInShape(x, y, targetShape) : false;
        if (isIn) inside++;
        newPts.push({ x, y, isInside: isIn });
      }

      totalRef.current += generated;
      insideRef.current += inside;

      const refA = shapeArea(refShape);
      const estimated = refA * (insideRef.current / totalRef.current);

      setSimPoints((prev) => [...prev, ...newPts]);
      setHistory((prev) => [...prev, { n: totalRef.current, estimated }]);
    },
    [refShape, targetShape]
  );

  const startSim = useCallback(() => {
    if (!refShape || !targetShape) return;
    setIsRunning(true);
    const animate = () => {
      addSimBatch(80);
      animRef.current = requestAnimationFrame(animate);
    };
    animRef.current = requestAnimationFrame(animate);
  }, [refShape, targetShape, addSimBatch]);

  const stopSim = useCallback(() => {
    setIsRunning(false);
    if (animRef.current) {
      cancelAnimationFrame(animRef.current);
      animRef.current = null;
    }
  }, []);

  const resetSim = useCallback(() => {
    stopSim();
    totalRef.current = 0;
    insideRef.current = 0;
    setSimPoints([]);
    setHistory([]);
  }, [stopSim]);

  useEffect(() => {
    return () => {
      if (animRef.current) cancelAnimationFrame(animRef.current);
    };
  }, []);

  const refA = refShape ? shapeArea(refShape) : 0;
  const estimatedArea =
    totalRef.current > 0
      ? refA * (insideRef.current / totalRef.current)
      : 0;
  const targetA = targetShape ? shapeArea(targetShape) : 0;
  const errorPercent =
    targetA > 0 && totalRef.current > 0
      ? Math.abs((estimatedArea - targetA) / targetA) * 100
      : 0;

  const pxPerUnit = scale.pixelsPerUnit;
  const realEstimated = estimatedArea / (pxPerUnit * pxPerUnit);
  const realTarget = targetA / (pxPerUnit * pxPerUnit);

  const sampled = history.filter(
    (_, i) => i % 3 === 0 || i === history.length - 1
  );

  const chartData = {
    labels: sampled.map((d) => d.n.toString()),
    datasets: [
      {
        label: `Оценка (${scale.unitLabel}²)`,
        data: sampled.map((d) => d.estimated / (pxPerUnit * pxPerUnit)),
        borderColor: '#3b82f6',
        pointRadius: 0,
        borderWidth: 2,
        tension: 0.3,
        fill: false,
      },
      ...(targetA > 0
        ? [
            {
              label: `Реальная (${scale.unitLabel}²)`,
              data: sampled.map(() => realTarget),
              borderColor: '#ef4444',
              borderDash: [5, 5] as number[],
              pointRadius: 0,
              borderWidth: 1.5,
              fill: false,
            },
          ]
        : []),
    ],
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    animation: { duration: 0 } as const,
    plugins: {
      legend: {
        position: 'top' as const,
        labels: { usePointStyle: true, padding: 12, font: { size: 11 } },
      },
    },
    scales: {
      x: {
        title: { display: true, text: 'Точек', font: { size: 11 } },
        ticks: { maxTicksLimit: 6, font: { size: 10 } },
        grid: { display: false },
      },
      y: {
        title: {
          display: true,
          text: `Площадь (${scale.unitLabel}²)`,
          font: { size: 11 },
        },
        ticks: { font: { size: 10 } },
        grid: { color: 'rgba(0,0,0,0.05)' },
      },
    },
  };

  const exportResults = () => {
    const data = {
      totalPoints: totalRef.current,
      pointsInside: insideRef.current,
      estimatedAreaPx: estimatedArea,
      estimatedAreaReal: realEstimated,
      unit: scale.unitLabel,
      errorPercent,
      history: history.map((h) => ({
        n: h.n,
        estimatedPx: h.estimated,
        estimatedReal: h.estimated / (pxPerUnit * pxPerUnit),
      })),
    };
    const blob = new Blob([JSON.stringify(data, null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'monte-carlo-results.json';
    a.click();
    URL.revokeObjectURL(url);
  };

  const tools: { tool: Tool; label: string; icon: typeof Square }[] = [
    { tool: 'select', label: 'Выбор', icon: MousePointer },
    { tool: 'rectangle', label: 'Прямоугольник', icon: Square },
    { tool: 'circle', label: 'Круг', icon: Circle },
    { tool: 'polygon', label: 'Полигон', icon: Pentagon },
    { tool: 'freehand', label: 'Рисование', icon: Pencil },
  ];

  return (
    <div className="flex flex-col gap-6 xl:flex-row">
      {/* Left: Canvas + tools */}
      <div className="flex-1 space-y-4">
        {/* Toolbar */}
        <div className="flex flex-wrap items-center gap-2 rounded-xl border border-slate-200 bg-white p-3 dark:border-slate-700 dark:bg-slate-800">
          {/* Role selector */}
          <div className="mr-2 flex rounded-lg border border-slate-200 dark:border-slate-600">
            <button
              onClick={() => setDrawingRole('reference')}
              className={`px-3 py-1.5 text-xs font-medium transition-colors ${
                drawingRole === 'reference'
                  ? 'bg-orange-500 text-white'
                  : 'text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-700'
              } rounded-l-lg`}
            >
              Опорная
            </button>
            <button
              onClick={() => setDrawingRole('target')}
              className={`px-3 py-1.5 text-xs font-medium transition-colors ${
                drawingRole === 'target'
                  ? 'bg-blue-600 text-white'
                  : 'text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-700'
              } rounded-r-lg`}
            >
              Целевая
            </button>
          </div>

          <div className="h-6 w-px bg-slate-200 dark:bg-slate-600" />

          {/* Tools */}
          {tools.map((t) => (
            <button
              key={t.tool}
              onClick={() => setTool(t.tool)}
              title={t.label}
              className={`rounded-lg p-2 transition-colors ${
                tool === t.tool
                  ? 'bg-blue-100 text-blue-700 dark:bg-blue-900/50 dark:text-blue-300'
                  : 'text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-700'
              }`}
            >
              <t.icon className="h-4 w-4" />
            </button>
          ))}

          <div className="h-6 w-px bg-slate-200 dark:bg-slate-600" />

          <button
            onClick={() => {
              setShapes([]);
              resetSim();
            }}
            title="Очистить всё"
            className="rounded-lg p-2 text-red-500 hover:bg-red-50 dark:hover:bg-red-950/30"
          >
            <Trash2 className="h-4 w-4" />
          </button>
        </div>

        {/* Canvas */}
        <canvas
          ref={canvasRef}
          width={CANVAS_W}
          height={CANVAS_H}
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUp}
          className={`w-full cursor-${
            tool === 'select' ? 'default' : 'crosshair'
          } rounded-xl border border-slate-200 shadow-sm dark:border-slate-700`}
          style={{ cursor: tool === 'select' ? 'default' : 'crosshair' }}
        />

        {/* Hints */}
        <div className="text-xs text-slate-500 dark:text-slate-400">
          {tool === 'polygon' && (
            <span>
              Кликайте для добавления вершин. Кликните рядом с первой точкой для
              завершения.
            </span>
          )}
          {tool === 'freehand' && (
            <span>Зажмите кнопку мыши и рисуйте. Отпустите для завершения.</span>
          )}
          {tool === 'rectangle' && (
            <span>Зажмите и перетащите для создания прямоугольника.</span>
          )}
          {tool === 'circle' && (
            <span>Кликните в центр и перетащите для задания радиуса.</span>
          )}
        </div>
      </div>

      {/* Right: Controls + Results */}
      <div className="w-full space-y-4 xl:w-80">
        {/* Image upload */}
        <ImageUploader
          onImageLoad={(img) => {
            setBgImage(img);
          }}
          onClear={() => setBgImage(null)}
          hasImage={!!bgImage}
        />

        {/* Scale */}
        <div className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-700 dark:bg-slate-800">
          <div className="mb-3 flex items-center gap-2">
            <Ruler className="h-4 w-4 text-slate-500" />
            <h3 className="text-sm font-semibold text-slate-900 dark:text-white">
              Масштаб
            </h3>
          </div>
          <div className="flex items-center gap-2 text-sm">
            <input
              type="number"
              value={scale.pixelsPerUnit}
              onChange={(e) =>
                setScale((s) => ({
                  ...s,
                  pixelsPerUnit: Math.max(1, Number(e.target.value)),
                }))
              }
              className="w-20 rounded-lg border border-slate-300 bg-white px-2 py-1.5 text-center text-sm dark:border-slate-600 dark:bg-slate-700 dark:text-white"
            />
            <span className="text-slate-500">px =</span>
            <span className="text-slate-500">1</span>
            <input
              type="text"
              value={scale.unitLabel}
              onChange={(e) =>
                setScale((s) => ({ ...s, unitLabel: e.target.value }))
              }
              className="w-16 rounded-lg border border-slate-300 bg-white px-2 py-1.5 text-center text-sm dark:border-slate-600 dark:bg-slate-700 dark:text-white"
            />
          </div>
        </div>

        {/* Shapes info */}
        <div className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-700 dark:bg-slate-800">
          <h3 className="mb-3 text-sm font-semibold text-slate-900 dark:text-white">
            Фигуры
          </h3>
          <div className="space-y-2 text-sm">
            <div className="flex items-center justify-between">
              <span className="text-slate-500">Опорная область:</span>
              <span
                className={`font-medium ${
                  refShape ? 'text-green-600' : 'text-slate-400'
                }`}
              >
                {refShape ? `${refShape.type} (${refA.toFixed(0)} px²)` : 'Не задана'}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-slate-500">Целевая фигура:</span>
              <span
                className={`font-medium ${
                  targetShape ? 'text-blue-600' : 'text-slate-400'
                }`}
              >
                {targetShape
                  ? `${targetShape.type} (${targetA.toFixed(0)} px²)`
                  : 'Не задана'}
              </span>
            </div>
          </div>
        </div>

        {/* Simulation controls */}
        <div className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-700 dark:bg-slate-800">
          <h3 className="mb-3 text-sm font-semibold text-slate-900 dark:text-white">
            Симуляция
          </h3>
          <div className="flex flex-wrap gap-2">
            <button
              onClick={isRunning ? stopSim : startSim}
              disabled={!refShape || !targetShape}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-xs font-medium text-white transition-colors disabled:opacity-40 ${
                isRunning
                  ? 'bg-amber-500 hover:bg-amber-600'
                  : 'bg-blue-600 hover:bg-blue-700'
              }`}
            >
              {isRunning ? (
                <>
                  <Pause className="h-3.5 w-3.5" /> Пауза
                </>
              ) : (
                <>
                  <Play className="h-3.5 w-3.5" /> Старт
                </>
              )}
            </button>
            <button
              onClick={() => addSimBatch(500)}
              disabled={!refShape || !targetShape || isRunning}
              className="inline-flex items-center gap-1 rounded-lg border border-slate-300 bg-white px-2.5 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 disabled:opacity-40 dark:border-slate-600 dark:bg-slate-700 dark:text-slate-300"
            >
              <Plus className="h-3.5 w-3.5" /> +500
            </button>
            <button
              onClick={() => addSimBatch(5000)}
              disabled={!refShape || !targetShape || isRunning}
              className="inline-flex items-center gap-1 rounded-lg border border-slate-300 bg-white px-2.5 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 disabled:opacity-40 dark:border-slate-600 dark:bg-slate-700 dark:text-slate-300"
            >
              <Plus className="h-3.5 w-3.5" /> +5000
            </button>
            <button
              onClick={resetSim}
              className="inline-flex items-center gap-1 rounded-lg border border-slate-300 bg-white px-2.5 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-600 dark:bg-slate-700 dark:text-slate-300"
            >
              <RotateCcw className="h-3.5 w-3.5" /> Сброс
            </button>
          </div>

          {!refShape || !targetShape ? (
            <p className="mt-3 text-xs text-amber-600 dark:text-amber-400">
              Нарисуйте опорную и целевую фигуры для запуска симуляции.
            </p>
          ) : null}
        </div>

        {/* Results */}
        {totalRef.current > 0 && (
          <div className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-700 dark:bg-slate-800">
            <div className="mb-3 flex items-center justify-between">
              <h3 className="text-sm font-semibold text-slate-900 dark:text-white">
                Результаты
              </h3>
              <button
                onClick={exportResults}
                title="Экспорт"
                className="rounded-md p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-600 dark:hover:bg-slate-700"
              >
                <Download className="h-4 w-4" />
              </button>
            </div>
            <div className="space-y-2 text-xs">
              <div className="flex justify-between">
                <span className="text-slate-500">Всего точек:</span>
                <span className="font-mono font-medium text-slate-900 dark:text-white">
                  {totalRef.current.toLocaleString()}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-green-600">Внутри:</span>
                <span className="font-mono font-medium text-green-600">
                  {insideRef.current.toLocaleString()}
                </span>
              </div>
              <hr className="border-slate-200 dark:border-slate-600" />
              <div className="flex justify-between">
                <span className="text-blue-600 font-medium">
                  Оценка площади:
                </span>
                <span className="font-mono font-bold text-blue-600">
                  {realEstimated.toFixed(4)} {scale.unitLabel}²
                </span>
              </div>
              {targetA > 0 && (
                <>
                  <div className="flex justify-between">
                    <span className="text-slate-500">Реальная:</span>
                    <span className="font-mono font-medium text-slate-900 dark:text-white">
                      {realTarget.toFixed(4)} {scale.unitLabel}²
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500">Ошибка:</span>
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
                </>
              )}
            </div>
          </div>
        )}

        {/* Chart */}
        {history.length > 0 && (
          <div className="h-[220px] rounded-xl border border-slate-200 bg-white p-3 dark:border-slate-700 dark:bg-slate-800">
            <Line data={chartData} options={chartOptions} />
          </div>
        )}
      </div>
    </div>
  );
}
