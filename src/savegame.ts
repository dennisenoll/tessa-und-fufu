import { createInitialState } from './engine';
import { GameState } from './types';

const KEY = 'tessa-fufu.adventure.v1';
const runtime = new Set(['selectedVerb', 'pending', 'toast', 'duel', 'passantDialogOpen', 'currentRandomEvent', 'audioStarted', 'konamiActive', 'showCredits', 'tessaGazedFufuAt', 'fufuJudgedTessaAt']);

export function saveGame(state: GameState): boolean {
  try {
    const values = Object.fromEntries(Object.entries(state).filter(([key]) => !runtime.has(key)));
    localStorage.setItem(KEY, JSON.stringify({ version: 1, elapsed: Date.now() - state.startTime, values }));
    return true;
  } catch { return false; }
}

export function loadGame(): GameState | null {
  try {
    const data = JSON.parse(localStorage.getItem(KEY) ?? 'null');
    if (data?.version !== 1 || !data.values || typeof data.elapsed !== 'number' || !Number.isFinite(data.elapsed)) return null;
    const initial = createInitialState();
    const restored: Record<string, unknown> = { ...initial };
    for (const [key, fallback] of Object.entries(initial)) {
      if (runtime.has(key)) continue;
      const value = data.values[key];
      if (Array.isArray(fallback)) {
        if (!Array.isArray(value) || !value.every((item) => typeof item === 'string')) return null;
      } else if (key === 'hotspotFlags') {
        if (!value || typeof value !== 'object' || Array.isArray(value)) return null;
        if (!Object.values(value).every((flags) => flags && typeof flags === 'object' && !Array.isArray(flags)
          && Object.values(flags).every((flag) => typeof flag === 'boolean' || (typeof flag === 'number' && Number.isFinite(flag))))) return null;
      } else if (fallback !== null && typeof fallback !== typeof value) return null;
      if (typeof value === 'number' && !Number.isFinite(value)) return null;
      restored[key] = value;
    }
    const state = restored as unknown as GameState;
    if (!['tessa', 'fufu'].includes(state.activeDog) || !Number.isInteger(state.questStage) || state.questStage < 0 || state.questStage > 4) return null;
    return { ...state, startTime: Date.now() - Math.max(0, data.elapsed), nextRandomEventAt: Date.now() + 12000,
      showCredits: state.gameEnded, narration: 'Fufu: „Wir waren nie weg. Die Welt hat nur kurz aufgehört, uns zu laden.“', narrationSpeaker: 'narrator' };
  } catch { return null; }
}
