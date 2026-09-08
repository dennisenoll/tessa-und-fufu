import { build } from 'esbuild';
import assert from 'node:assert/strict';
import { mkdir } from 'node:fs/promises';

await mkdir('tmp/qa', { recursive: true });
await build({ entryPoints: ['src/walkbox.ts'], bundle: true, platform: 'node', format: 'esm', outfile: 'tmp/qa/walkbox-regressions.mjs' });
const { findPath, isWalkable, nearestWalkablePoint, pathLength, DEFAULT_PATHFIND } = await import('../tmp/qa/walkbox-regressions.mjs');
let checks = 0;
const expect = (actual, expected, label) => { assert.deepEqual(actual, expected, label); checks++; };
const rect = (left, top, right, bottom) => [{ x: left, y: top }, { x: right, y: top }, { x: right, y: bottom }, { x: left, y: bottom }];
const openFloor = [rect(0, 0, 100, 100)];
const safeRoute = (path, floors, blocked, description) => {
  expect(path.length >= 2, true, `${description}: a route exists`);
  const safe = path.every((point, i) => isWalkable(point, floors, blocked) && (i === 0 || Array.from({ length: 401 }, (_, index) => {
    const previous = path[i - 1], t = index / 400;
    return isWalkable({ x: previous.x + (point.x - previous.x) * t, y: previous.y + (point.y - previous.y) * t }, floors, blocked);
  }).every(Boolean)));
  expect(safe, true, `${description}: every tested foot position stays on free ground`);
};

const narrowBank = [rect(1, 91, 99, 96)];
for (const [start, end] of [
  [{ x: 21, y: 91 }, { x: 65, y: 91 }],
  [{ x: 65, y: 91 }, { x: 22, y: 93 }],
  [{ x: 22, y: 93 }, { x: 65, y: 91 }],
]) {
  const path = findPath(start, end, narrowBank, []);
  expect(path, [start, end], 'Clear narrow bank keeps exact playable endpoints without raster rounding');
  safeRoute(path, narrowBank, [], 'Narrow Baumkreis bank');
}

const finerThanGrid = [rect(1, 91.1, 99, 91.2)];
expect(findPath({ x: 5, y: 91.15 }, { x: 95, y: 91.15 }, finerThanGrid, []), [{ x: 5, y: 91.15 }, { x: 95, y: 91.15 }], 'A straight reachable strip does not require a raster node');

const island = rect(42, 28, 58, 75);
const around = findPath({ x: 18.4, y: 51.6 }, { x: 83.2, y: 53.1 }, openFloor, [island]);
safeRoute(around, openFloor, [island], 'Obstacle detour');
expect(around[0], { x: 18.4, y: 51.6 }, 'Detour preserves exact start');
expect(around.at(-1), { x: 83.2, y: 53.1 }, 'Detour preserves exact destination');
expect(around.length > 2 && pathLength(around) > 65, true, 'Obstacle is actually passed around rather than through');

const splitBanks = [rect(1, 10, 40, 90), rect(60, 10, 99, 90)];
expect(findPath({ x: 20, y: 50 }, { x: 80, y: 50 }, splitBanks, []), [], 'Disconnected banks have no fabricated straight-water fallback');
const wall = rect(49, 0, 51, 100);
expect(findPath({ x: 20, y: 50 }, { x: 80, y: 50 }, openFloor, [wall]), [], 'A blocked partition cannot be crossed');
const thinWall = rect(50.11, 0, 50.12, 100);
expect(findPath({ x: 20, y: 50 }, { x: 80, y: 50 }, openFloor, [thinWall]), [], 'A sub-grid-width wall is detected between sampled nodes');

const touchingObstacles = [rect(50, 0, 100, 50), rect(0, 50, 50, 100)];
expect(isWalkable({ x: 50, y: 50 }, openFloor, touchingObstacles), false, 'The shared blocked corner is not a tiny passage');
expect(findPath({ x: 25, y: 25 }, { x: 75, y: 75 }, openFloor, touchingObstacles), [], 'Diagonal travel cannot cut through two touching blocked corners');

const lShapedBank = [rect(5, 10, 35, 85), rect(5, 65, 90, 85)];
const bend = findPath({ x: 15.1, y: 20.2 }, { x: 82.7, y: 74.3 }, lShapedBank, []);
safeRoute(bend, lShapedBank, [], 'Concave shoreline');
expect(bend.length > 2, true, 'Simplifying a shoreline path does not cut across the missing floor');
expect(bend[0], { x: 15.1, y: 20.2 }, 'Shoreline start stays exact');
expect(bend.at(-1), { x: 82.7, y: 74.3 }, 'Shoreline destination stays exact');

const offGroundTarget = { x: 45, y: 40 };
const nearest = nearestWalkablePoint(offGroundTarget, narrowBank, []);
const projected = findPath({ x: 22, y: 93 }, offGroundTarget, narrowBank, []);
safeRoute(projected, narrowBank, [], 'Off-ground click');
expect(projected.at(-1), nearest, 'Off-ground target is projected onto the actual bank');
expect(isWalkable(projected.at(-1), narrowBank, []), true, 'Projected arrival is safe');

const recovered = findPath({ x: 22, y: 80 }, { x: 65, y: 91 }, narrowBank, []);
safeRoute(recovered, narrowBank, [], 'Outdated scene position recovery');
expect(recovered[0], nearestWalkablePoint({ x: 22, y: 80 }, narrowBank, []), 'An invalid scene start recovers on the bank before walking');
expect(recovered.at(-1), { x: 65, y: 91 }, 'Recovery does not change an already valid target');
expect(findPath({ x: 10, y: 10 }, { x: 90, y: 90 }, [], []), [], 'No walkboxes means no route');
expect(findPath({ x: 10, y: 10 }, { x: 90, y: 90 }, openFloor, openFloor), [], 'Fully blocked ground never returns a teleport route');
expect(findPath({ x: 18.4, y: 51.6 }, { x: 83.2, y: 53.1 }, openFloor, [island], { ...DEFAULT_PATHFIND, maxIterations: 0 }), [], 'Exhausted search never becomes a shortcut through an obstacle');
expect(findPath({ x: 22, y: 93 }, { x: 22, y: 93 }, narrowBank, []), [{ x: 22, y: 93 }], 'Already at the exact destination needs no artificial step');

console.log(`${checks} walkbox regression checks passed.`);
