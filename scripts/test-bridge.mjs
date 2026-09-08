import assert from 'node:assert/strict';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { build } from 'esbuild';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const { outputFiles } = await build({ entryPoints: [resolve(root, 'src/world/bridgePhysics.ts')], bundle: true,
  platform: 'node', format: 'esm', target: 'es2020', write: false, logLevel: 'silent' });
const { advanceBridgeBody, assistBridgeStep, createBridgeBody, BRIDGE_PLATFORMS, BRIDGE_BODY_HEIGHT } =
  await import(`data:text/javascript;base64,${Buffer.from(outputFiles[0].contents).toString('base64')}`);
let checks = 0;
const check = (value, message) => { assert.ok(value, message); checks++; };

// Simulate ordinary controls: approach a ledge, press jump once, keep moving right.
// No assist, teleports, velocity overrides, or landing coordinates from the implementation.
function cross(dog, fps, lead = 80) {
  let body = createBridgeBody();
  const reached = new Set([0]);
  let respawns = 0;
  let time = 0;
  let airborne = false;
  for (let tick = 0; tick < fps * 20 && !body.done; tick++) {
    const platform = BRIDGE_PLATFORMS[body.checkpoint];
    const nearLedge = body.x >= platform.x + platform.w - lead;
    const input = { direction: 1, jumpPressed: body.checkpoint < 4 && body.grounded && !airborne && nearLedge };
    const result = advanceBridgeBody(body, dog, input, 1 / fps);
    body = result.body;
    airborne = !body.grounded;
    reached.add(body.checkpoint);
    if (result.event === 'respawn') respawns++;
    time += 1 / fps;
  }
  return { body, reached, respawns, time };
}

for (const dog of ['tessa', 'fufu']) {
  for (const fps of [20, 30, 60, 120, 144]) {
    for (const lead of [65, 80, 95]) {
      const result = cross(dog, fps, lead);
      check(result.body.done, `${dog}: real controls reach island at ${fps} FPS, jump ${lead}px before edge`);
      check(result.respawns === 0 && result.reached.size === 5, `${dog}: every platform safely visited without assist at ${fps} FPS/${lead}px`);
    }
  }
}
const tessaTrip = cross('tessa', 60);
const fufuTrip = cross('fufu', 60);
check(fufuTrip.time > tessaTrip.time, 'Fufu stays slower while reaching every platform');

for (const dog of ['tessa', 'fufu']) {
  let body = createBridgeBody();
  while (body.checkpoint === 0) {
    body = advanceBridgeBody(body, dog, { direction: 1, jumpPressed: body.grounded && body.x > 100 }, 1 / 60).body;
  }
  const safeCheckpoint = body.checkpoint;
  let result;
  for (let i = 0; i < 240; i++) {
    result = advanceBridgeBody(body, dog, { direction: 1 }, 1 / 60);
    body = result.body;
    if (result.event === 'respawn') break;
  }
  check(result.event === 'respawn', `${dog}: deliberately walking into gap produces a safe respawn`);
  check(body.checkpoint === safeCheckpoint && body.grounded && body.vy === 0 && body.vx === 0, `${dog}: reset preserves reached checkpoint and clears momentum`);
  check(body.y + BRIDGE_BODY_HEIGHT === BRIDGE_PLATFORMS[safeCheckpoint].y, `${dog}: checkpoint feet sit exactly on stone`);
  for (let i = 0; i < 120; i++) body = advanceBridgeBody(body, dog, { direction: 0 }, 1 / 60).body;
  check(body.grounded && body.checkpoint === safeCheckpoint, `${dog}: respawn does not immediately fall again`);
}

let edge = createBridgeBody();
while (edge.grounded) edge = advanceBridgeBody(edge, 'tessa', { direction: 1 }, 1 / 120).body;
const rescued = advanceBridgeBody(edge, 'tessa', { direction: 1, jumpPressed: true }, 1 / 120).body;
check(rescued.vy < 0, 'A jump just after leaving the edge still works');

let airborne = advanceBridgeBody(createBridgeBody(), 'tessa', { direction: 1, jumpPressed: true }, 1 / 60).body;
for (let i = 0; i < 10; i++) airborne = advanceBridgeBody(airborne, 'tessa', { direction: 0 }, 1 / 60).body;
const midFlight = advanceBridgeBody(airborne, 'tessa', { direction: 0, jumpPressed: true }, 1 / 60).body;
check(midFlight.vy > airborne.vy, 'A repeated press in midair is not an unlimited double jump');
for (let i = 0; i < 100; i++) airborne = advanceBridgeBody(airborne, 'tessa', { direction: 0 }, 1 / 60).body;
check(airborne.grounded && airborne.y + BRIDGE_BODY_HEIGHT === BRIDGE_PLATFORMS[0].y, 'Inactive dog continues falling and lands instead of freezing in midair');

let landing = advanceBridgeBody(createBridgeBody(), 'fufu', { direction: 0, jumpPressed: true }, 1 / 60).body;
while (!(landing.vy > 0 && landing.y + BRIDGE_BODY_HEIGHT > BRIDGE_PLATFORMS[0].y - 12)) {
  landing = advanceBridgeBody(landing, 'fufu', { direction: 0 }, 1 / 120).body;
}
landing = advanceBridgeBody(landing, 'fufu', { direction: 0, jumpPressed: true }, 1 / 120).body;
for (let i = 0; i < 12; i++) landing = advanceBridgeBody(landing, 'fufu', { direction: 0 }, 1 / 120).body;
check(!landing.grounded && landing.vy < 0, 'Jump pressed shortly before landing is buffered into the next jump');

const bodies = { tessa: createBridgeBody(), fufu: createBridgeBody() };
for (let i = 0; i < 4; i++) bodies.tessa = assistBridgeStep(bodies.tessa).body;
check(bodies.tessa.done && !bodies.fufu.done && bodies.fufu.checkpoint === 0, 'Finishing Tessa with assist does not also finish Fufu');
for (let i = 0; i < 3; i++) bodies.fufu = assistBridgeStep(bodies.fufu).body;
check(!bodies.fufu.done && bodies.fufu.checkpoint === 3, 'Second dog still needs her final platform');
bodies.fufu = assistBridgeStep(bodies.fufu).body;
check(bodies.tessa.done && bodies.fufu.done, 'Both dogs complete after separate crossings');
const finished = advanceBridgeBody(bodies.fufu, 'fufu', { direction: -1, jumpPressed: true }, 1);
check(finished.body.done && finished.body.x === bodies.fufu.x && finished.event === null, 'Completion remains stable under held controls');

const initial = createBridgeBody();
const unchanged = JSON.stringify(initial);
advanceBridgeBody(initial, 'tessa', { direction: 1, jumpPressed: true }, 1 / 60);
check(JSON.stringify(initial) === unchanged, 'Physics cannot mutate another snapshot or dog through shared input');
const stall = advanceBridgeBody(initial, 'tessa', { direction: 1 }, 20).body;
check(stall.x - initial.x < 30, 'Long browser stall cannot teleport across the bridge');
const invalid = advanceBridgeBody(initial, 'tessa', { direction: 1 }, NaN).body;
check(Number.isFinite(invalid.x) && invalid.x === initial.x, 'Invalid elapsed time is harmless');

console.log(`${checks} bridge checks passed. Both dogs crossed all five platforms with real movement/jump input at 20–144 FPS and three takeoff timings.`);
console.log(`Baseline crossing time: Tessa ${tessaTrip.time.toFixed(2)}s; Fufu ${fufuTrip.time.toFixed(2)}s. Checkpoints, input grace, separate progress and pause/stall safety verified.`);
