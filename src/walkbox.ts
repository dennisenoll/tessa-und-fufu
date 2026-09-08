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

function pointOnPolygonEdge(p: Point, poly: Polygon): boolean {
  return poly.some((a, i) => {
    const b = poly[(i + 1) % poly.length];
    const cross = (p.x - a.x) * (b.y - a.y) - (p.y - a.y) * (b.x - a.x);
    return Math.abs(cross) < 1e-8 && p.x >= Math.min(a.x, b.x) - 1e-8 && p.x <= Math.max(a.x, b.x) + 1e-8
      && p.y >= Math.min(a.y, b.y) - 1e-8 && p.y <= Math.max(a.y, b.y) + 1e-8;
  });
}

// Prüft, ob Punkt in mindestens einer Walkbox UND in keinem blockierten Bereich liegt
export function isWalkable(
  p: Point,
  walkboxes: Polygon[],
  blocked: Polygon[],
): boolean {
  const inWalkable = walkboxes.some((poly) => pointInPolygon(p, poly));
  if (!inWalkable) return false;
  const inBlocked = blocked.some((poly) => pointInPolygon(p, poly) || pointOnPolygonEdge(p, poly));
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

// Schnittpositionen auf einer Laufstrecke, einschließlich kollinearer Kanten.
// Zwischen diesen Positionen ändert sich die Polygonzugehörigkeit nicht.
function edgeCrossings(a: Point, b: Point, c: Point, d: Point): number[] {
  const rx = b.x - a.x, ry = b.y - a.y;
  const sx = d.x - c.x, sy = d.y - c.y;
  const cross = rx * sy - ry * sx;
  const qx = c.x - a.x, qy = c.y - a.y;
  const epsilon = 1e-8;
  if (Math.abs(cross) > epsilon) {
    const t = (qx * sy - qy * sx) / cross;
    const u = (qx * ry - qy * rx) / cross;
    return t >= -epsilon && t <= 1 + epsilon && u >= -epsilon && u <= 1 + epsilon
      ? [Math.max(0, Math.min(1, t))] : [];
  }
  if (Math.abs(qx * ry - qy * rx) > epsilon) return [];
  const lengthSquared = rx * rx + ry * ry;
  if (lengthSquared < epsilon) return [];
  const t1 = (qx * rx + qy * ry) / lengthSquared;
  const t2 = ((d.x - a.x) * rx + (d.y - a.y) * ry) / lengthSquared;
  const low = Math.max(0, Math.min(t1, t2));
  const high = Math.min(1, Math.max(t1, t2));
  return low <= high + epsilon ? [low, high] : [];
}

/** Prüft die ganze Strecke; begehbare Endpunkte allein reichen am Ufer nicht. */
function canWalkSegment(a: Point, b: Point, walkboxes: Polygon[], blocked: Polygon[]): boolean {
  if (!isWalkable(a, walkboxes, blocked) || !isWalkable(b, walkboxes, blocked)) return false;
  if (distance(a, b) < 1e-8) return true;
  const crossings = [0, 1];
  for (const poly of blocked) {
    for (let i = 0; i < poly.length; i++) {
      // Auch das Berühren einer blockierten Ecke ist keine Abkürzung.
      if (edgeCrossings(a, b, poly[i], poly[(i + 1) % poly.length]).length) return false;
    }
  }
  for (const poly of walkboxes) {
    for (let i = 0; i < poly.length; i++) crossings.push(...edgeCrossings(a, b, poly[i], poly[(i + 1) % poly.length]));
  }
  crossings.sort((left, right) => left - right);
  for (let i = 1; i < crossings.length; i++) {
    const t = (crossings[i - 1] + crossings[i]) / 2;
    if (!isWalkable({ x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t }, walkboxes, blocked)) return false;
  }
  return true;
}

// A* verbindet exakte Start-/Zielpunkte ausschließlich über freie Strecken.
export function findPath(
  start: Point,
  end: Point,
  walkboxes: Polygon[],
  blocked: Polygon[],
  cfg: PathfindConfig = DEFAULT_PATHFIND,
): Point[] {
  const origin = isWalkable(start, walkboxes, blocked)
    ? start
    : nearestWalkablePoint(start, walkboxes, blocked, cfg);
  const goal = isWalkable(end, walkboxes, blocked)
    ? end
    : nearestWalkablePoint(end, walkboxes, blocked, cfg);
  if (!isWalkable(origin, walkboxes, blocked) || !isWalkable(goal, walkboxes, blocked)) return [];
  if (distance(origin, goal) < 1e-8) return [origin];
  if (canWalkSegment(origin, goal, walkboxes, blocked)) return [origin, goal];

  const stepX = 100 / cfg.gridCols;
  const stepY = 100 / cfg.gridRows;
  const toPoint = (cx: number, cy: number): Point => ({
    x: cx * stepX,
    y: cy * stepY,
  });

  type Node = { cx: number; cy: number; g: number; f: number };
  const open = new Map<string, Node>();
  const closed = new Set<string>();
  const parents = new Map<string, string | null>();
  const cells: { cx: number; cy: number; point: Point; distance: number }[] = [];
  for (let cy = 0; cy <= cfg.gridRows; cy++) {
    for (let cx = 0; cx <= cfg.gridCols; cx++) {
      const point = toPoint(cx, cy);
      if (isWalkable(point, walkboxes, blocked)) cells.push({ cx, cy, point, distance: distance(origin, point) });
    }
  }
  cells.sort((a, b) => a.distance - b.distance);
  // Mehrere sichtbare Anschlüsse vermeiden eine falsche Rasterzelle am Rand.
  for (const cell of cells) {
    if (!canWalkSegment(origin, cell.point, walkboxes, blocked)) continue;
    const key = `${cell.cx},${cell.cy}`;
    open.set(key, { cx: cell.cx, cy: cell.cy, g: cell.distance, f: cell.distance + distance(cell.point, goal) });
    parents.set(key, null);
    if (open.size >= 8) break;
  }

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
    const bestPoint = toPoint(bestNode.cx, bestNode.cy);
    if (canWalkSegment(bestPoint, goal, walkboxes, blocked)) {
      const path: Point[] = [goal];
      let cur: string | null = bestKey;
      while (cur) {
        const [cxS, cyS] = cur.split(',');
        path.unshift(toPoint(Number(cxS), Number(cyS)));
        cur = parents.get(cur) ?? null;
      }
      if (distance(path[0], origin) > 1e-8) path.unshift(origin);
      else path[0] = origin;
      return simplifyPath(path, walkboxes, blocked);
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
      if (ncx < 0 || ncy < 0 || ncx > cfg.gridCols || ncy > cfg.gridRows)
        continue;
      const np = toPoint(ncx, ncy);
      if (!isWalkable(np, walkboxes, blocked)) continue;
      if (dx !== 0 && dy !== 0 && (!isWalkable(toPoint(ncx, bestNode.cy), walkboxes, blocked)
        || !isWalkable(toPoint(bestNode.cx, ncy), walkboxes, blocked))) continue;
      if (!canWalkSegment(bestPoint, np, walkboxes, blocked)) continue;
      const tentativeG = bestNode.g + distance(bestPoint, np);
      const existing = open.get(nKey);
      if (existing && tentativeG >= existing.g) continue;
      const node: Node = {
        cx: ncx,
        cy: ncy,
        g: tentativeG,
        f: tentativeG + distance(np, goal),
      };
      open.set(nKey, node);
      parents.set(nKey, bestKey);
    }
  }
  return [];
}

// Nur Abkürzungen mit geprüfter Sichtlinie; Start und Ziel bleiben exakt.
function simplifyPath(path: Point[], walkboxes: Polygon[], blocked: Polygon[]): Point[] {
  if (path.length <= 2) return path;
  const result: Point[] = [path[0]];
  let current = 0;
  while (current < path.length - 1) {
    let next = path.length - 1;
    while (next > current + 1 && !canWalkSegment(path[current], path[next], walkboxes, blocked)) next--;
    result.push(path[next]);
    current = next;
  }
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
