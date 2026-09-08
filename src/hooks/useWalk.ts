import { useEffect, useRef, useState } from 'react';
import { DogAnimState, Point, Polygon } from '../types';
import { findPath, walkDirection } from '../walkbox';

interface UseWalkOptions {
  walkboxes: Polygon[];
  blocked: Polygon[];
  speedPercentPerSecond?: number;
}

export interface WalkState {
  position: Point;
  direction: 'left' | 'right' | 'up' | 'down';
  animState: DogAnimState;
  walking: boolean;
}

export interface UseWalkResult extends WalkState {
  walkTo: (target: Point, opts?: { bypassWalkbox?: boolean; speedPercentPerSecond?: number }) => Promise<void>;
  setPosition: (p: Point) => void;
  stop: () => void;
  getPosition: () => Point;
}

function dist(a: Point, b: Point): number {
  const dx = a.x - b.x;
  const dy = a.y - b.y;
  return Math.sqrt(dx * dx + dy * dy);
}

function lerp(a: Point, b: Point, t: number): Point {
  return { x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t };
}

function dirToAnim(dir: 'left' | 'right' | 'up' | 'down'): DogAnimState {
  if (dir === 'left') return 'walk-left';
  if (dir === 'right') return 'walk-right';
  if (dir === 'up') return 'walk-up';
  return 'walk-down';
}

export function useWalk(
  initialPosition: Point,
  opts: UseWalkOptions,
): UseWalkResult {
  const [walk, setWalk] = useState<WalkState>({
    position: initialPosition,
    direction: 'right',
    animState: 'idle',
    walking: false,
  });

  const pathRef = useRef<Point[] | null>(null);
  // Position changes must be visible before React's next render (scene entry).
  const positionRef = useRef(initialPosition);
  const startTimeRef = useRef<number>(0);
  const resolveRef = useRef<(() => void) | null>(null);
  const rafRef = useRef<number | null>(null);
  const speedRef = useRef(opts.speedPercentPerSecond ?? 25);

  const cleanup = () => {
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
  };

  const finishWalk = (finalPos: Point, finalDir: WalkState['direction']) => {
    positionRef.current = finalPos;
    pathRef.current = null;
    cleanup();
    setWalk({
      position: finalPos,
      direction: finalDir,
      animState: 'idle',
      walking: false,
    });
    const r = resolveRef.current;
    resolveRef.current = null;
    if (r) r();
  };

  const tick = () => {
    const path = pathRef.current;
    if (!path || path.length < 2) {
      cleanup();
      return;
    }

    const elapsed = (performance.now() - startTimeRef.current) / 1000;
    const traveled = elapsed * speedRef.current;

    let acc = 0;
    for (let i = 0; i < path.length - 1; i++) {
      const segLen = dist(path[i], path[i + 1]);
      if (acc + segLen >= traveled) {
        const localT = segLen > 0 ? (traveled - acc) / segLen : 1;
        const pos = lerp(path[i], path[i + 1], localT);
        positionRef.current = pos;
        const dir = walkDirection(path[i], path[i + 1]);
        setWalk({
          position: pos,
          direction: dir,
          animState: dirToAnim(dir),
          walking: true,
        });
        rafRef.current = requestAnimationFrame(tick);
        return;
      }
      acc += segLen;
    }

    const last = path[path.length - 1];
    const prev = path[path.length - 2];
    finishWalk(last, walkDirection(prev, last));
  };

  const walkTo = (
    target: Point,
    walkOpts?: { bypassWalkbox?: boolean; speedPercentPerSecond?: number },
  ): Promise<void> =>
    new Promise<void>((resolve) => {
      cleanup();
      if (resolveRef.current) {
        resolveRef.current();
        resolveRef.current = null;
      }

      const start = positionRef.current;
      if (dist(start, target) < 0.5) {
        pathRef.current = null;
        setWalk(w => ({ ...w, animState: 'idle', walking: false }));
        resolve();
        return;
      }

      const path = walkOpts?.bypassWalkbox
        ? [start, target]
        : findPath(start, target, opts.walkboxes, opts.blocked);
      if (path.length < 2) {
        pathRef.current = null;
        setWalk(w => ({ ...w, animState: 'idle', walking: false }));
        resolve();
        return;
      }

      pathRef.current = path;
      speedRef.current = walkOpts?.speedPercentPerSecond ?? opts.speedPercentPerSecond ?? 25;
      startTimeRef.current = performance.now();
      resolveRef.current = resolve;

      const firstDir = walkDirection(path[0], path[1]);
      setWalk({
        position: path[0],
        direction: firstDir,
        animState: dirToAnim(firstDir),
        walking: true,
      });

      rafRef.current = requestAnimationFrame(tick);
    });

  const setPosition = (p: Point) => {
    positionRef.current = p;
    cleanup();
    pathRef.current = null;
    if (resolveRef.current) {
      resolveRef.current();
      resolveRef.current = null;
    }
    setWalk((w) => ({ ...w, position: p, animState: 'idle', walking: false }));
  };

  const stop = () => {
    cleanup();
    pathRef.current = null;
    if (resolveRef.current) {
      resolveRef.current();
      resolveRef.current = null;
    }
    setWalk((w) => ({ ...w, animState: 'idle', walking: false }));
  };

  useEffect(() => cleanup, []);

  return { ...walk, walkTo, setPosition, stop, getPosition: () => positionRef.current };
}
