import type { GameState, Point } from '../types';

export const RACCOON_RECALL_WORD = 'Zuuuuuu mir';
export type RecallPhase = 'fixated' | 'observing' | 'oriented' | 'returning' | 'arrived' | 'relapsing' | 'complete';

/** Only completion persists as an outcome; an interrupted attempt starts with observation again. */
export const RECALL_TEMPORARY_FLAGS = ['recallObserving', 'recallOriented', 'recallReturning', 'recallArrived', 'recallRelapsing'] as const;
const PHASE_FLAG = {
  observing: 'recallObserving', oriented: 'recallOriented', returning: 'recallReturning',
  arrived: 'recallArrived', relapsing: 'recallRelapsing', complete: 'recallCompleted',
} as const;

export function getRecallPhase(state: GameState): RecallPhase {
  const flags = state.world.flags;
  if (flags.recallCompleted) return 'complete';
  for (const phase of ['relapsing', 'arrived', 'returning', 'oriented', 'observing'] as const) {
    if (flags[PHASE_FLAG[phase]]) return phase;
  }
  return 'fixated';
}

function setPhase(state: GameState, phase: RecallPhase): GameState {
  const flags = { ...state.world.flags };
  for (const key of RECALL_TEMPORARY_FLAGS) flags[key] = false;
  flags.recallCompleted = phase === 'complete';
  if (phase !== 'fixated') flags[PHASE_FLAG[phase]] = true;
  flags.tessaAtTrunk = phase !== 'complete';
  flags.retrievalPending = phase !== 'complete';
  flags.raccoonStartled = false;
  return { ...state, world: { ...state.world, flags }, pending: null, actionLine: '' };
}

function narrate(state: GameState, narration = recallNarration(state)): GameState {
  return { ...state, narration, narrationSpeaker: 'narrator' };
}

export function recallNarration(state: GameState): string {
  switch (getRecallPhase(state)) {
    case 'fixated': return 'Dennis wartet mit Abstand am Weg. Den besonderen Rückruf hat er mit Tessa bereits geübt; ihr Rückruf-Leckerlibeutel ist dabei. Tessa blickt noch starr nach oben. Jetzt wird beobachtet, noch nicht gerufen.';
    case 'observing': return 'Tessa bellt seltener. Ihre Körperspannung lässt etwas nach, aber ihr Blick bleibt oben am Ast. Dennis wartet weiter, ohne das Rückrufwort zu benutzen.';
    case 'oriented': return 'Tessa löst den Blick vom Ast und schaut zurück zu Dennis. Er hat jetzt ihre Aufmerksamkeit. Der eingeübte Rückruf kann folgen.';
    case 'returning': return `Dennis ruft einmal: »${RACCOON_RECALL_WORD}«. Tessa wendet sich vom Stamm ab und läuft zu ihm an den Weg.`;
    case 'arrived': return 'Tessa ist bei Dennis angekommen. Das Leckerli liegt in seinem vorbereiteten Rückrufbeutel bereit. Jetzt wird ihr Zurückkommen belohnt.';
    case 'relapsing': return 'Dennis geht ohne das Leckerli weiter. Der Baum ist für Tessa noch immer spannend: Sie dreht um und läuft zurück zum Stamm.';
    case 'complete': return 'Dennis gibt Tessa gleich ein Leckerli aus ihrem Rückrufbeutel. Sie bleibt bei ihm am Weg. Fufu findet: Ein guter Abschluss ist essbar.';
  }
}

export function getRecallChoices(state: GameState): { id: string; label: string }[] {
  if (state.world.scene !== 'kirschgarten') return [];
  switch (getRecallPhase(state)) {
    case 'fixated': return [
      { id: 'recall-observe', label: 'Mit Abstand ruhig beobachten.' },
      { id: 'recall-too-early', label: 'Schon rufen wollen, obwohl Tessa noch nach oben schaut.' },
    ];
    case 'observing': return [
      { id: 'recall-observe', label: 'Weiter beobachten: Wohin schaut Tessa?' },
      { id: 'recall-too-early', label: 'Schon rufen wollen, bevor Tessa zurückschaut.' },
    ];
    case 'oriented': return [{ id: 'recall-call', label: `Jetzt einmal »${RACCOON_RECALL_WORD}« rufen.` }];
    case 'arrived': return [
      { id: 'recall-reward', label: 'Tessa sofort mit einem Leckerli belohnen.' },
      { id: 'recall-skip-reward', label: 'Ohne Leckerli weitergehen.' },
    ];
    default: return [];
  }
}

export function chooseRecallAction(state: GameState, id: string): GameState {
  if (!getRecallChoices(state).some(choice => choice.id === id)) return state;
  switch (id) {
    case 'recall-observe': return narrate(setPhase(state, getRecallPhase(state) === 'fixated' ? 'observing' : 'oriented'));
    case 'recall-too-early': return narrate(setPhase(state, 'fixated'), 'Noch kein Blickkontakt. Dennis lässt das besondere Rückrufwort unausgesprochen: Darauf würde er gerade keine 1.000 Euro wetten. Er beginnt wieder mit ruhigem Beobachten.');
    case 'recall-call': return narrate(setPhase(state, 'returning'));
    case 'recall-skip-reward': return narrate(setPhase(state, 'relapsing'));
    case 'recall-reward': {
      const next = narrate(setPhase(state, 'complete'));
      const note = 'Baumkreis: Erst Tessas Rückorientierung abgewartet, dann den vorher eingeübten Rückruf gegeben und ihr Ankommen mit einem Leckerli verstärkt. Die 1.000-Euro-Regel ist Dennis’ Entscheidungshilfe, keine Erfolgsgarantie.';
      return { ...next, world: { ...next.world, dialog: null, journal: next.world.journal.includes(note) ? next.world.journal : [...next.world.journal, note] } };
    }
    default: return state;
  }
}

/** App must additionally check its current run token and actual foot position.
 * useWalk promises also resolve when stopped or when no route was found. */
export function completeRecallReturn(state: GameState): GameState {
  if (state.world.scene !== 'kirschgarten' || getRecallPhase(state) !== 'returning') return state;
  return narrate(setPhase(state, 'arrived'));
}

/** Only call after the checked, visible return to the trunk has finished. */
export function completeRecallRelapse(state: GameState): GameState {
  if (state.world.scene !== 'kirschgarten' || getRecallPhase(state) !== 'relapsing') return state;
  return narrate(setPhase(state, 'fixated'), 'Tessa steht wieder am Stamm und schaut nach oben. Ihr geübtes Signal ist nicht vergessen, aber Dennis wartet erneut auf ihre Rückorientierung. Beim nächsten Ankommen liegt das Leckerli bereit.');
}

export function getRecallTarget(state: GameState): Point | null {
  if (state.world.scene !== 'kirschgarten') return null;
  const phase = getRecallPhase(state);
  return phase === 'returning' ? { x: 22, y: 93 } : phase === 'relapsing' ? { x: 65, y: 91 } : null;
}

/** Call on entering/loading this location, not after each dialog choice. */
export function resetRecallForEntry(state: GameState): GameState {
  const next = setPhase(state, getRecallPhase(state) === 'complete' ? 'complete' : 'fixated');
  const incomplete = getRecallPhase(next) !== 'complete';
  const encounterKnown = state.world.scene === 'kirschgarten' || !!state.world.flags.raccoonSeen || !!state.world.flags.retrievalPending
    || RECALL_TEMPORARY_FLAGS.some(key => state.world.flags[key]);
  return { ...next, world: { ...next.world, flags: { ...next.world.flags,
    tessaAtTrunk: state.world.scene === 'kirschgarten' && incomplete,
    retrievalPending: incomplete && encounterKnown,
  } } };
}
