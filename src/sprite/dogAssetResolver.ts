import { DogAnimState } from '../types';
import { AssetStatus, getAssetUrl } from '../scene/AssetManifest';

export interface DogSpriteResolution {
  /** URL to render. null only if even the idle PNG is missing — then caller falls back to SVG. */
  url: string | null;
  /** Whether to apply scaleX(-1) on top of the image (or whether the wrapper's .flipped class
   *  should be active). True when state is walk-left and we render the walk-right asset mirrored. */
  flip: boolean;
}

/**
 * Resolves which PNG to render for a given dog/state combination.
 * Fallback hierarchy per state:
 *
 *   walk-up    → <dog>-walk-up   → <dog>-walk-right (no flip)
 *   walk-down  → <dog>-walk-down → <dog>-walk-right (no flip)
 *   walk-left  → <dog>-walk-right (flipped)
 *   walk-right → <dog>-walk-right (no flip)
 *   bark       → <dog>-bark       → <dog>-idle
 *   idle       → <dog>-idle
 *
 * Returns { url: null, flip: false } only if even <dog>-idle is missing — caller then
 * falls back to the procedural SVG sprite.
 */
export function resolveDogSprite(
  dog: 'tessa' | 'fufu',
  state: DogAnimState,
  status: AssetStatus | null,
): DogSpriteResolution {
  const get = (suffix: string) => getAssetUrl(status, `${dog}-${suffix}`);
  const walkRight = get('walk-right');
  const idle = get('idle');

  switch (state) {
    case 'walk-up':
      return { url: get('walk-up') ?? walkRight ?? idle, flip: false };
    case 'walk-down':
      return { url: get('walk-down') ?? walkRight ?? idle, flip: false };
    case 'walk-left':
      return { url: walkRight ?? idle, flip: true };
    case 'walk-right':
      return { url: walkRight ?? idle, flip: false };
    case 'bark':
      return { url: get('bark') ?? idle, flip: false };
    case 'idle':
    default:
      return { url: idle, flip: false };
  }
}
