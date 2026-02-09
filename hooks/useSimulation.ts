'use client';

import { useState, useCallback, useRef } from 'react';
import { Point, Shape, SimulationState } from '@/types';
import {
  generateRandomPoint,
  isPointInShape,
  calculateAreaMonteCarlo,
  calculateAccuracy,
  getShapeArea,
} from '@/utils/monteCarlo';

const BATCH_SIZE = 100;

export function useSimulation(
  referenceShape: Shape | null,
  targetShape: Shape | null
) {
  const [state, setState] = useState<SimulationState>({
    isRunning: false,
    totalPoints: 0,
    pointsInside: 0,
    points: [],
    estimatedArea: 0,
    accuracy: 0,
    history: [],
  });

  const animationRef = useRef<number | null>(null);
  const stateRef = useRef(state);
  stateRef.current = state;

  const reset = useCallback(() => {
    if (animationRef.current) {
      cancelAnimationFrame(animationRef.current);
      animationRef.current = null;
    }
    setState({
      isRunning: false,
      totalPoints: 0,
      pointsInside: 0,
      points: [],
      estimatedArea: 0,
      accuracy: 0,
      history: [],
    });
  }, []);

  const step = useCallback(() => {
    if (!referenceShape || !targetShape) return;

    const refArea = getShapeArea(referenceShape);
    const minX = referenceShape.x ?? 0;
    const minY = referenceShape.y ?? 0;
    const maxX = minX + (referenceShape.width ?? 0);
    const maxY = minY + (referenceShape.height ?? 0);

    const newPoints: Point[] = [];
    let insideCount = 0;

    for (let i = 0; i < BATCH_SIZE; i++) {
      const { x, y } = generateRandomPoint(minX, minY, maxX, maxY);
      const isInside = isPointInShape(x, y, targetShape);
      if (isInside) insideCount++;
      newPoints.push({ x, y, isInside });
    }

    setState((prev) => {
      const totalPoints = prev.totalPoints + BATCH_SIZE;
      const pointsInside = prev.pointsInside + insideCount;
      const estimatedArea = calculateAreaMonteCarlo(
        refArea,
        totalPoints,
        pointsInside
      );
      const knownArea = getShapeArea(targetShape);
      const accuracy =
        knownArea > 0 ? calculateAccuracy(estimatedArea, knownArea) : 0;

      const newHistory = [
        ...prev.history,
        { totalPoints, estimatedArea, accuracy },
      ];

      return {
        ...prev,
        totalPoints,
        pointsInside,
        points: [...prev.points, ...newPoints],
        estimatedArea,
        accuracy,
        history: newHistory,
      };
    });
  }, [referenceShape, targetShape]);

  const start = useCallback(() => {
    if (!referenceShape || !targetShape) return;

    setState((prev) => ({ ...prev, isRunning: true }));

    const animate = () => {
      step();
      animationRef.current = requestAnimationFrame(animate);
    };
    animationRef.current = requestAnimationFrame(animate);
  }, [referenceShape, targetShape, step]);

  const stop = useCallback(() => {
    if (animationRef.current) {
      cancelAnimationFrame(animationRef.current);
      animationRef.current = null;
    }
    setState((prev) => ({ ...prev, isRunning: false }));
  }, []);

  const addPoints = useCallback(
    (count: number) => {
      if (!referenceShape || !targetShape) return;

      const refArea = getShapeArea(referenceShape);
      const minX = referenceShape.x ?? 0;
      const minY = referenceShape.y ?? 0;
      const maxX = minX + (referenceShape.width ?? 0);
      const maxY = minY + (referenceShape.height ?? 0);

      const newPoints: Point[] = [];
      let insideCount = 0;

      for (let i = 0; i < count; i++) {
        const { x, y } = generateRandomPoint(minX, minY, maxX, maxY);
        const isInside = isPointInShape(x, y, targetShape);
        if (isInside) insideCount++;
        newPoints.push({ x, y, isInside });
      }

      setState((prev) => {
        const totalPoints = prev.totalPoints + count;
        const pointsInside = prev.pointsInside + insideCount;
        const estimatedArea = calculateAreaMonteCarlo(
          refArea,
          totalPoints,
          pointsInside
        );
        const knownArea = getShapeArea(targetShape);
        const accuracy =
          knownArea > 0 ? calculateAccuracy(estimatedArea, knownArea) : 0;

        const newHistory = [
          ...prev.history,
          { totalPoints, estimatedArea, accuracy },
        ];

        return {
          ...prev,
          totalPoints,
          pointsInside,
          points: [...prev.points, ...newPoints],
          estimatedArea,
          accuracy,
          history: newHistory,
        };
      });
    },
    [referenceShape, targetShape]
  );

  return {
    state,
    start,
    stop,
    reset,
    step,
    addPoints,
  };
}
