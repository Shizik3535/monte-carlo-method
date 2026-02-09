export interface Point {
  x: number;
  y: number;
  isInside: boolean;
}

export interface Shape {
  type: 'rectangle' | 'circle' | 'polygon' | 'freehand';
  points?: Point[];
  x?: number;
  y?: number;
  width?: number;
  height?: number;
  radius?: number;
  vertices?: { x: number; y: number }[];
  color?: string;
}

export interface SimulationState {
  isRunning: boolean;
  totalPoints: number;
  pointsInside: number;
  points: Point[];
  estimatedArea: number;
  accuracy: number;
  history: { totalPoints: number; estimatedArea: number; accuracy: number }[];
}

export interface ReferenceArea {
  shape: Shape;
  area: number;
}

export interface TargetArea {
  shape: Shape;
  knownArea?: number;
}

export interface ScaleConfig {
  pixelsPerUnit: number;
  unitLabel: string;
}
