import { getRecallPhase, recallNarration } from './raccoonRecall';
import type { DogId, GameState, Point } from '../types';

export const DOG_WALK_SPEED: Record<DogId, number> = { tessa: 28, fufu: 17 };

export interface EntryRun { dog: DogId; target: Point; speed: number }

/** Short scripted arrivals are separate from each dog's normal walking pace. */
export function getEntryRun(state: GameState): EntryRun | null {
  if (state.world.scene === 'kirschgarten' && state.world.flags.tessaAtTrunk && getRecallPhase(state) === 'fixated')
    return { dog: 'tessa', target: { x: 65, y: 91 }, speed: 55 };
  if (state.world.scene === 'brombeeren' && !state.world.flags.berriesPicked)
    return { dog: 'fufu', target: { x: 66, y: 93 }, speed: 40 };
  return null;
}

/** A wish to walk elsewhere is not yet the personal retrieval mechanic. */
export function getDogAnchorReason(state: GameState, dog: DogId): string | null {
  if (state.world.scene === 'kirschgarten' && dog === 'tessa' && state.world.flags.tessaAtTrunk)
    return recallNarration(state);
  if (state.world.scene === 'brombeeren' && dog === 'fufu' && !state.world.flags.berriesPicked)
    return 'Fufu bleibt bei den Brombeeren. Ihr Blick wandert vom Busch zum Menschen: Die langen Arme sollen sich endlich nützlich machen. Tessa kann sich inzwischen umsehen.';
  return null;
}
