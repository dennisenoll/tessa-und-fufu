import type { DogId } from '../types';

export const BRIDGE_WIDTH = 960;
export const BRIDGE_HEIGHT = 420;
export const BRIDGE_BODY_WIDTH = 44;
export const BRIDGE_BODY_HEIGHT = 44;
export const BRIDGE_PLATFORMS = [
  { x: 0, y: 360, w: 180 }, { x: 215, y: 320, w: 160 }, { x: 410, y: 278, w: 150 },
  { x: 595, y: 315, w: 145 }, { x: 780, y: 275, w: 180 },
] as const;

export interface BridgeBody {
  x: number; y: number; vx: number; vy: number; grounded: boolean;
  checkpoint: number; done: boolean; coyote: number; jumpBuffer: number;
}
export interface BridgeInput {
  direction: -1 | 0 | 1;
  careful?: boolean;
  /** A new press, not a held key; buffered briefly before landing. */
  jumpPressed?: boolean;
}
export interface BridgeStep {
  body: BridgeBody;
  event: 'checkpoint' | 'respawn' | 'complete' | null;
}

const GRAVITY = 1220;
const JUMP_SPEED = 520;
const COYOTE_SECONDS = 0.09;
const BUFFER_SECONDS = 0.12;
const FIXED_STEP = 1 / 120;
const FINISH_X = 875;

export function createBridgeBody(): BridgeBody {
  return { x: 45, y: BRIDGE_PLATFORMS[0].y - BRIDGE_BODY_HEIGHT, vx: 0, vy: 0,
    grounded: true, checkpoint: 0, done: false, coyote: COYOTE_SECONDS, jumpBuffer: 0 };
}

function placeOnCheckpoint(body: BridgeBody, checkpoint: number): BridgeBody {
  const platform = BRIDGE_PLATFORMS[checkpoint];
  return { ...body, x: platform.x + 35, y: platform.y - BRIDGE_BODY_HEIGHT,
    vx: 0, vy: 0, grounded: true, checkpoint, coyote: COYOTE_SECONDS, jumpBuffer: 0 };
}

/** The assist advances one dog by exactly one safe platform, never both at once. */
export function assistBridgeStep(previous: BridgeBody): BridgeStep {
  if (previous.done) return { body: { ...previous }, event: null };
  const checkpoint = Math.min(BRIDGE_PLATFORMS.length - 1, previous.checkpoint + 1);
  const body = placeOnCheckpoint(previous, checkpoint);
  if (checkpoint === BRIDGE_PLATFORMS.length - 1) {
    body.x = FINISH_X + 5;
    body.done = true;
  }
  return { body, event: body.done ? 'complete' : 'checkpoint' };
}

/** Both dogs are stepped; an inactive dog has no horizontal input but still lands. */
export function advanceBridgeBody(previous: BridgeBody, dog: DogId, input: BridgeInput, elapsed: number): BridgeStep {
  const body = { ...previous };
  if (body.done || !Number.isFinite(elapsed) || elapsed <= 0) return { body, event: null };
  // Avoid a giant leap after a blocked frame; the game deliberately slows for that frame.
  let remaining = Math.min(elapsed, 0.1);
  let event: BridgeStep['event'] = null;
  if (input.jumpPressed) body.jumpBuffer = BUFFER_SECONDS;
  while (remaining > 0.000001) {
    const dt = Math.min(FIXED_STEP, remaining);
    remaining -= dt;
    body.coyote = body.grounded ? COYOTE_SECONDS : Math.max(0, body.coyote - dt);
    body.vx = input.direction * (dog === 'tessa' ? 235 : 185) * (input.careful ? 0.45 : 1);
    if (body.jumpBuffer > 0 && (body.grounded || body.coyote > 0)) {
      body.vy = -JUMP_SPEED;
      body.grounded = false;
      body.coyote = 0;
      body.jumpBuffer = 0;
    } else body.jumpBuffer = Math.max(0, body.jumpBuffer - dt);
    const oldBottom = body.y + BRIDGE_BODY_HEIGHT;
    body.vy += GRAVITY * dt;
    body.x = Math.max(0, Math.min(BRIDGE_WIDTH - BRIDGE_BODY_WIDTH, body.x + body.vx * dt));
    body.y += body.vy * dt;
    body.grounded = false;
    if (body.vy >= 0) {
      // Pick the first surface encountered while falling, not array iteration order.
      const landings = BRIDGE_PLATFORMS.map((platform, checkpoint) => ({ ...platform, checkpoint }))
        .filter(platform => oldBottom <= platform.y + 0.01 && body.y + BRIDGE_BODY_HEIGHT >= platform.y
          && body.x + BRIDGE_BODY_WIDTH > platform.x + 4 && body.x < platform.x + platform.w - 4)
        .sort((a, b) => a.y - b.y);
      const landing = landings[0];
      if (landing) {
        body.y = landing.y - BRIDGE_BODY_HEIGHT;
        body.vy = 0;
        body.grounded = true;
        if (landing.checkpoint > body.checkpoint) {
          body.checkpoint = landing.checkpoint;
          event = 'checkpoint';
        }
      }
    }
    if (body.y > BRIDGE_HEIGHT + 80) return { body: placeOnCheckpoint(body, body.checkpoint), event: 'respawn' };
    if (body.x >= FINISH_X && body.grounded && body.checkpoint === BRIDGE_PLATFORMS.length - 1) {
      body.done = true;
      body.vx = 0;
      return { body, event: 'complete' };
    }
  }
  return { body, event };
}
