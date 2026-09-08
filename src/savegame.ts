import { resetRecallForEntry } from './world/raccoonRecall';
import { createInitialState } from './engine';
import { GameState, WorldState } from './types';
import { createWorldState, WORLD_SCENE_IDS } from './world/world';

const KEY = 'tessa-fufu.adventure.v2';
const LEGACY_KEY = 'tessa-fufu.adventure.v1';
const runtime = new Set(['selectedVerb', 'pending', 'toast', 'duel', 'passantDialogOpen', 'currentRandomEvent', 'audioStarted', 'konamiActive', 'showCredits', 'tessaGazedFufuAt', 'fufuJudgedTessaAt']);

export function saveGame(state: GameState): boolean {
  try {
    const values = Object.fromEntries(Object.entries(state).filter(([key]) => !runtime.has(key)));
    values.world = { ...state.world, dialog: null };
    localStorage.setItem(KEY, JSON.stringify({ version: 2, elapsed: Date.now() - state.startTime, values }));
    return true;
  } catch { return false; }
}

function validWorld(value: unknown): value is WorldState {
  if (!value || typeof value !== 'object' || Array.isArray(value)) return false;
  const w = value as WorldState;
  return WORLD_SCENE_IDS.includes(w.scene)
    && Array.isArray(w.visited) && w.visited.every((id) => WORLD_SCENE_IDS.includes(id)) && w.visited.includes(w.scene)
    && !!w.flags && typeof w.flags === 'object' && !Array.isArray(w.flags) && Object.values(w.flags).every((flag) => typeof flag === 'boolean')
    && Array.isArray(w.journal) && w.journal.every((line) => typeof line === 'string')
    && ['klar', 'daemmerung', 'frost', 'abgelassen'].includes(w.weather);
}

export function loadGame(): GameState | null {
  try {
    const raw = localStorage.getItem(KEY) ?? localStorage.getItem(LEGACY_KEY);
    const data = JSON.parse(raw ?? 'null');
    if (![1, 2].includes(data?.version) || !data.values || typeof data.values !== 'object' || typeof data.elapsed !== 'number' || !Number.isFinite(data.elapsed)) return null;
    const initial = createInitialState();
    const restored: Record<string, unknown> = { ...initial };
    for (const [key, fallback] of Object.entries(initial)) {
      if (runtime.has(key) || key === 'world') continue;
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
    let state = restored as unknown as GameState;
    if (!['tessa', 'fufu'].includes(state.activeDog) || !Number.isInteger(state.questStage) || state.questStage < 0 || state.questStage > 4) return null;
    let narration = 'Fufu denkt: „Wir waren nie weg. Die Welt hat nur kurz aufgehört, uns zu laden.“';
    if (data.version === 2) {
      if (!validWorld(data.values.world)) return null;
      state.world = { ...data.values.world, flags: { ...data.values.world.flags }, visited: [...new Set(data.values.world.visited)] as WorldState['visited'], dialog: null };
      if (state.world.scene !== 'parkplatz' && !state.gateOpen) return null;
      if (state.world.flags.crossingReady && !['frost', 'abgelassen'].includes(state.world.weather)) return null;
      if (state.world.scene === 'schwaneninsel' && !state.world.flags.bridgeCompleted) return null;
      if (state.gameEnded && (!state.world.flags.adventureCompleted || !state.inventory.includes('knochen'))) return null;
    } else {
      state.world = createWorldState();
      if (state.gateOpen || state.röchelieuDefeated || state.gameEnded) {
        state = { ...state, gateOpen: true, röchelieuDefeated: true, röchelieuActive: false, röchelieuPending: false,
          questStage: 4, knochenVisible: false, gameEnded: false, showCredits: false,
          inventory: state.inventory.filter((id) => id !== 'knochen'),
          world: { ...state.world, scene: 'eiche', visited: ['parkplatz', 'eiche'], journal: [...state.world.journal, 'Dein bisheriger Spielstand bleibt erhalten: Die Prüfungen am Tor sind abgeschlossen. Das neue Abenteuer setzt an der Eiche fort.'] } };
        narration = 'Euer bisheriger Tor-Sieg bleibt erhalten. Die Aue ist größer geworden: An der Eiche geht die Suche weiter, der legendäre Knochen wartet nun auf der Schwaneninsel.';
      }
    }
    if (state.world.scene === 'kirschgarten') state = resetRecallForEntry(state);
    return { ...state, startTime: Date.now() - Math.max(0, data.elapsed), nextRandomEventAt: Date.now() + 12000,
      showCredits: state.gameEnded, narration, narrationSpeaker: 'narrator', knochenVisible: false };
  } catch { return null; }
}
