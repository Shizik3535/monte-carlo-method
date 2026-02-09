import { Point, Shape } from '@/types';

export function generateRandomPoint(
  minX: number,
  minY: number,
  maxX: number,
  maxY: number
): { x: number; y: number } {
  return {
    x: minX + Math.random() * (maxX - minX),
    y: minY + Math.random() * (maxY - minY),
  };
}

export function isPointInRectangle(
  px: number,
  py: number,
  x: number,
  y: number,
  width: number,
  height: number
): boolean {
  return px >= x && px <= x + width && py >= y && py <= y + height;
}

export function isPointInCircle(
  px: number,
  py: number,
  cx: number,
  cy: number,
  radius: number
): boolean {
  const dx = px - cx;
  const dy = py - cy;
  return dx * dx + dy * dy <= radius * radius;
}

export function isPointInPolygon(
  px: number,
  py: number,
  vertices: { x: number; y: number }[]
): boolean {
  let inside = false;
  for (let i = 0, j = vertices.length - 1; i < vertices.length; j = i++) {
    const xi = vertices[i].x;
    const yi = vertices[i].y;
    const xj = vertices[j].x;
    const yj = vertices[j].y;

    const intersect =
      yi > py !== yj > py && px < ((xj - xi) * (py - yi)) / (yj - yi) + xi;
    if (intersect) inside = !inside;
  }
  return inside;
}

export function isPointInShape(px: number, py: number, shape: Shape): boolean {
  switch (shape.type) {
    case 'rectangle':
      return isPointInRectangle(
        px,
        py,
        shape.x ?? 0,
        shape.y ?? 0,
        shape.width ?? 0,
        shape.height ?? 0
      );
    case 'circle':
      return isPointInCircle(
        px,
        py,
        shape.x ?? 0,
        shape.y ?? 0,
        shape.radius ?? 0
      );
    case 'polygon':
    case 'freehand':
      return isPointInPolygon(px, py, shape.vertices ?? []);
    default:
      return false;
  }
}

export function calculateAreaMonteCarlo(
  referenceArea: number,
  totalPoints: number,
  pointsInTarget: number
): number {
  if (totalPoints === 0) return 0;
  return referenceArea * (pointsInTarget / totalPoints);
}

export function calculateAccuracy(
  estimated: number,
  actual: number
): number {
  if (actual === 0) return 0;
  return Math.abs((estimated - actual) / actual) * 100;
}

export function getShapeArea(shape: Shape): number {
  switch (shape.type) {
    case 'rectangle':
      return (shape.width ?? 0) * (shape.height ?? 0);
    case 'circle':
      return Math.PI * (shape.radius ?? 0) ** 2;
    case 'polygon':
    case 'freehand': {
      const verts = shape.vertices ?? [];
      let area = 0;
      for (let i = 0; i < verts.length; i++) {
        const j = (i + 1) % verts.length;
        area += verts[i].x * verts[j].y;
        area -= verts[j].x * verts[i].y;
      }
      return Math.abs(area) / 2;
    }
    default:
      return 0;
  }
}

export function generateMonteCarloPoints(
  count: number,
  referenceShape: Shape,
  targetShape: Shape
): Point[] {
  const points: Point[] = [];
  const minX = referenceShape.x ?? 0;
  const minY = referenceShape.y ?? 0;
  const maxX = minX + (referenceShape.width ?? 0);
  const maxY = minY + (referenceShape.height ?? 0);

  for (let i = 0; i < count; i++) {
    const { x, y } = generateRandomPoint(minX, minY, maxX, maxY);
    const isInside = isPointInShape(x, y, targetShape);
    points.push({ x, y, isInside });
  }

  return points;
}
