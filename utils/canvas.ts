import { Point, Shape } from '@/types';

export function drawPoint(
  ctx: CanvasRenderingContext2D,
  point: Point,
  size: number = 2
): void {
  ctx.beginPath();
  ctx.arc(point.x, point.y, size, 0, Math.PI * 2);
  ctx.fillStyle = point.isInside
    ? 'rgba(34, 197, 94, 0.7)'
    : 'rgba(239, 68, 68, 0.7)';
  ctx.fill();
}

export function drawPoints(
  ctx: CanvasRenderingContext2D,
  points: Point[],
  size: number = 2
): void {
  points.forEach((point) => drawPoint(ctx, point, size));
}

export function drawShape(
  ctx: CanvasRenderingContext2D,
  shape: Shape,
  strokeColor: string = '#3b82f6',
  fillColor: string = 'rgba(59, 130, 246, 0.1)',
  lineWidth: number = 2
): void {
  ctx.beginPath();
  ctx.strokeStyle = strokeColor;
  ctx.fillStyle = fillColor;
  ctx.lineWidth = lineWidth;

  switch (shape.type) {
    case 'rectangle':
      ctx.rect(
        shape.x ?? 0,
        shape.y ?? 0,
        shape.width ?? 0,
        shape.height ?? 0
      );
      break;
    case 'circle':
      ctx.arc(
        shape.x ?? 0,
        shape.y ?? 0,
        shape.radius ?? 0,
        0,
        Math.PI * 2
      );
      break;
    case 'polygon':
    case 'freehand': {
      const verts = shape.vertices ?? [];
      if (verts.length > 0) {
        ctx.moveTo(verts[0].x, verts[0].y);
        for (let i = 1; i < verts.length; i++) {
          ctx.lineTo(verts[i].x, verts[i].y);
        }
        ctx.closePath();
      }
      break;
    }
  }

  ctx.fill();
  ctx.stroke();
}

export function clearCanvas(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number
): void {
  ctx.clearRect(0, 0, width, height);
}

export function drawGrid(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  step: number = 50,
  color: string = 'rgba(0, 0, 0, 0.05)'
): void {
  ctx.strokeStyle = color;
  ctx.lineWidth = 1;

  for (let x = 0; x <= width; x += step) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, height);
    ctx.stroke();
  }

  for (let y = 0; y <= height; y += step) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(width, y);
    ctx.stroke();
  }
}
