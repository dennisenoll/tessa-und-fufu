import { DepthAnchors, Point, Polygon } from './types';

// =====================================================================
// Walkbox-Mathematik für SCUMM-artige Bewegung
// Koordinaten sind in % der Szenengröße (0..100), nicht in Pixeln.
// =====================================================================

export interface PathfindConfig {
  gridCols: number;
  gridRows: number;
  maxIterations: number;
}

export const DEFAULT_PATHFIND: PathfindConfig = {
  gridCols: 48,
  gridRows: 30,
  maxIterations: 2000,
};

// Punkt-in-Polygon-Test (Ray-Casting)
export function pointInPolygon(p: Point, poly: Polygon): boolean {
  let inside = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const xi = poly[i].x;
    const yi = poly[i].y;
    const xj = poly[j].x;
    const yj = poly[j].y;
    const intersect =
      yi > p.y !== yj > p.y &&
      p.x < ((xj - xi) * (p.y - yi)) / (yj - yi + 1e-9) + xi;
    if (intersect) inside = !inside;
  }
  return inside;
}

// Prüft, ob Punkt in mindestens einer Walkbox UND in keinem blockierten Bereich liegt
export function isWalkable(
  p: Point,
  walkboxes: Polygon[],
  blocked: Polygon[],
): boolean {
  const inWalkable = walkboxes.some((poly) => pointInPolygon(p, poly));
  if (!inWalkable) return false;
  const inBlocked = blocked.some((poly) => pointInPolygon(p, poly));
  return !inBlocked;
}

// Skalierung anhand der Y-Position (linear zwischen near- und far-Ankern)
export function depthScale(y: number, depth: DepthAnchors): number {
  if (depth.farY === depth.nearY) return depth.nearScale;
  const t = (y - depth.farY) / (depth.nearY - depth.farY);
  const clamped = Math.max(0, Math.min(1, t));
  return depth.farScale + (depth.nearScale - depth.farScale) * clamped;
}

// Euklidischer Abstand
function distance(a: Point, b: Point): number {
  const dx = a.x - b.x;
  const dy = a.y - b.y;
  return Math.sqrt(dx * dx + dy * dy);
}

// Finde nächste begehbare Position zu einem Klick außerhalb der Walkbox
export function nearestWalkablePoint(
  target: Point,
  walkboxes: Polygon[],
  blocked: Polygon[],
  cfg: PathfindConfig = DEFAULT_PATHFIND,
): Point {
  if (isWalkable(target, walkboxes, blocked)) return target;
  let best: Point = target;
  let bestDist = Infinity;
  const stepX = 100 / cfg.gridCols;
  const stepY = 100 / cfg.gridRows;
  for (let gy = 0; gy < cfg.gridRows; gy++) {
    for (let gx = 0; gx < cfg.gridCols; gx++) {
      const p: Point = { x: gx * stepX, y: gy * stepY };
      if (!isWalkable(p, walkboxes, blocked)) continue;
      const d = distance(p, target);
      if (d < bestDist) {
        bestDist = d;
        best = p;
      }
    }
  }
  return best;
}

// Simples A* auf einem Grid, mit Walkbox/Blocked als Hindernisse
export function findPath(
  start: Point,
  end: Point,
  walkboxes: Polygon[],
  blocked: Polygon[],
  cfg: PathfindConfig = DEFAULT_PATHFIND,
): Point[] {
  const goal = isWalkable(end, walkboxes, blocked)
    ? end
    : nearestWalkablePoint(end, walkboxes, blocked, cfg);

  const stepX = 100 / cfg.gridCols;
  const stepY = 100 / cfg.gridRows;
  const toCell = (p: Point) => ({
    cx: Math.round(p.x / stepX),
    cy: Math.round(p.y / stepY),
  });
  const toPoint = (cx: number, cy: number): Point => ({
    x: cx * stepX,
    y: cy * stepY,
  });

  const startC = toCell(start);
  const goalC = toCell(goal);
  const goalKey = `${goalC.cx},${goalC.cy}`;

  type Node = { cx: number; cy: number; g: number; f: number; parent: string | null };
  const open = new Map<string, Node>();
  const closed = new Set<string>();
  const startKey = `${startC.cx},${startC.cy}`;
  open.set(startKey, {
    cx: startC.cx,
    cy: startC.cy,
    g: 0,
    f: distance(start, goal),
    parent: null,
  });
  const parents = new Map<string, string | null>([[startKey, null]]);

  let iter = 0;
  while (open.size > 0 && iter < cfg.maxIterations) {
    iter++;
    let bestKey = '';
    let bestNode: Node | null = null;
    for (const [k, n] of open) {
      if (!bestNode || n.f < bestNode.f) {
        bestNode = n;
        bestKey = k;
      }
    }
    if (!bestNode) break;
    if (bestKey === goalKey) {
      const path: Point[] = [];
      let cur: string | null = bestKey;
      while (cur) {
        const [cxS, cyS] = cur.split(',');
        path.unshift(toPoint(Number(cxS), Number(cyS)));
        cur = parents.get(cur) ?? null;
      }
      return simplifyPath(path);
    }
    open.delete(bestKey);
    closed.add(bestKey);

    const neighbors = [
      [1, 0], [-1, 0], [0, 1], [0, -1],
      [1, 1], [1, -1], [-1, 1], [-1, -1],
    ];
    for (const [dx, dy] of neighbors) {
      const ncx = bestNode.cx + dx;
      const ncy = bestNode.cy + dy;
      const nKey = `${ncx},${ncy}`;
      if (closed.has(nKey)) continue;
      if (ncx < 0 || ncy < 0 || ncx >= cfg.gridCols || ncy >= cfg.gridRows)
        continue;
      const np = toPoint(ncx, ncy);
      if (!isWalkable(np, walkboxes, blocked)) continue;
      const tentativeG = bestNode.g + (dx !== 0 && dy !== 0 ? 1.414 : 1);
      const existing = open.get(nKey);
      if (existing && tentativeG >= existing.g) continue;
      const node: Node = {
        cx: ncx,
        cy: ncy,
        g: tentativeG,
        f: tentativeG + distance(np, goal),
        parent: bestKey,
      };
      open.set(nKey, node);
      parents.set(nKey, bestKey);
    }
  }
  return [start, goal];
}

// Pfad-Vereinfachung: Zwischenwaypoints rauswerfen, die auf gerader Linie liegen
function simplifyPath(path: Point[]): Point[] {
  if (path.length <= 2) return path;
  const result: Point[] = [path[0]];
  for (let i = 1; i < path.length - 1; i++) {
    const prev = path[i - 1];
    const curr = path[i];
    const next = path[i + 1];
    const dx1 = curr.x - prev.x;
    const dy1 = curr.y - prev.y;
    const dx2 = next.x - curr.x;
    const dy2 = next.y - curr.y;
    const cross = dx1 * dy2 - dy1 * dx2;
    if (Math.abs(cross) > 0.5) result.push(curr);
  }
  result.push(path[path.length - 1]);
  return result;
}

// Bestimme Lauf-Richtung zwischen zwei Punkten (für Sprite-Auswahl)
export function walkDirection(
  from: Point,
  to: Point,
): 'left' | 'right' | 'up' | 'down' {
  const dx = to.x - from.x;
  const dy = to.y - from.y;
  if (Math.abs(dx) > Math.abs(dy)) return dx > 0 ? 'right' : 'left';
  return dy > 0 ? 'down' : 'up';
}

// Lerp eines Punkts entlang eines Pfads bei gegebenem Fortschritt 0..1
export function interpolatePath(path: Point[], progress: number): Point {
  if (path.length === 0) return { x: 0, y: 0 };
  if (path.length === 1) return path[0];
  const total = pathLength(path);
  const target = Math.max(0, Math.min(1, progress)) * total;
  let traveled = 0;
  for (let i = 0; i < path.length - 1; i++) {
    const seg = distance(path[i], path[i + 1]);
    if (traveled + seg >= target) {
      const local = (target - traveled) / seg;
      return {
        x: path[i].x + (path[i + 1].x - path[i].x) * local,
        y: path[i].y + (path[i + 1].y - path[i].y) * local,
      };
    }
    traveled += seg;
  }
  return path[path.length - 1];
}

export function pathLength(path: Point[]): number {
  let total = 0;
  for (let i = 0; i < path.length - 1; i++) {
    total += distance(path[i], path[i + 1]);
  }
  return total;
}
