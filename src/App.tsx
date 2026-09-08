import { useEffect, useMemo, useRef, useState } from 'react';
import { Scene } from './components/Scene';
import { WorldScene } from './components/WorldScene';
import { DogLearningNotes } from './components/DogLearningNotes';
import { WorldMap, MiniMap } from './components/WorldMap';
import { BridgeCrossing } from './components/BridgeCrossing';
import { WORLD_LOCATIONS, getWorldChoices, chooseWorldDialog, getWorldExits, getWorldHotspots, getWorldObjective, getRaccoonQuestion, getWorldWalkboxes, travelTo, completeBridge } from './world/world';
import { WorldSceneId } from './types';
import { getRecallPhase, getRecallTarget, completeRecallReturn, completeRecallRelapse, chooseRecallAction } from './world/raccoonRecall';
import { DOG_WALK_SPEED, getDogAnchorReason, getEntryRun } from './world/dogMovement';
import { speech } from './speech';
import { SpeechToggle } from './components/SpeechToggle';
import { VerbBar } from './components/VerbBar';
import { Inventory } from './components/Inventory';
import { DialogBox } from './components/DialogBox';
import { BellDuel } from './components/BellDuel';
import { Toast } from './components/Toast';
import { EndCredits } from './components/EndCredits';
import { Portraits } from './components/Portraits';
import { TitleScreen } from './components/TitleScreen';
import { ListenButton } from './components/ListenButton';
import { HEAR, spoken } from './speech/cues';
import { loadGame, saveGame } from './savegame';
import {
  actionSentence,
  answerDuel,
  applyResult,
  buildDuel,
  checkQuestProgress,
  createInitialState,
  resolve,
  settleDuel,
} from './engine';
import {
  ACHIEVEMENT_LABELS,
  FUFU_FLAUSCH_COMMENT,
  PASSANT_DIALOG,
  RANDOM_EVENTS,
} from './gameData';
import { DogId, GameState, PendingAction, Point, SFX, Verb } from './types';
import { audio } from './audio';
import { selectMusicTrack } from './musicSelector';
import { useWalk } from './hooks/useWalk';
import { parkplatzLevel } from './levels/parkplatz/level';
import { getInteractionPoint } from './scene/sceneHelpers';

const worldEntries: Record<WorldSceneId, { tessa: Point; fufu: Point }> = {
  parkplatz: parkplatzLevel.dogStartPositions,
  eiche: { tessa: { x: 18, y: 89 }, fufu: { x: 28, y: 94 } },
  schildkroeten: { tessa: { x: 14, y: 79 }, fufu: { x: 24, y: 85 } },
  brombeeren: { tessa: { x: 43, y: 89 }, fufu: { x: 35, y: 96 } },
  kirschgarten: { tessa: { x: 21, y: 91 }, fufu: { x: 31, y: 91 } },
  bruecke: { tessa: { x: 34, y: 92 }, fufu: { x: 24, y: 94 } },
  schwaneninsel: { tessa: { x: 34, y: 88 }, fufu: { x: 23, y: 90 } },
};

function questHint(state: GameState): string {
  if (state.gameEnded) return 'Geschafft. Schwanz hoch.';
  if (state.questStage === 0)
    return 'Die Wiese ist heute auffällig wenig flauschig. Mach sie flauschiger — vielleicht hilft etwas aus dem Inventar.';
  if (state.questStage === 1)
    return 'Etwas hat zugesehen. Sieh dir die Info-Tafel am linken Pfeiler an.';
  if (state.questStage === 2) {
    const trustBuilt = state.achievementsUnlocked.includes('gegenseitiges-vertrauen');
    const remaining: string[] = [];
    if (!state.normalDuelWon) {
      remaining.push(
        trustBuilt
          ? 'Würde gegen frechen Hund verteidigen'
          : 'Würde gegen frechen Hund — »Erkenne dich selbst« (Delphi)',
      );
    }
    if (!state.taubeDistracted) remaining.push('Wächterin des Weges bezähmen');
    if (!state.stockSockeCombined) remaining.push('Philosophischen Hybrid zusammensetzen');
    return remaining.length === 0
      ? 'Drei Prüfungen bestanden. Der letzte Hüter naht.'
      : 'Offene Prüfungen am Tor: ' + remaining.join(' · ');
  }
  if (state.questStage === 3) return 'Röchelieu blockiert das Tor — bell ihn nieder.';
  if (state.questStage === 4) return 'Das Tor steht offen. Die Eiche wartet auf uns.';
  return '';
}

export function App() {
  const [mapOpen, setMapOpen] = useState(false);
  const [bridgeOpen, setBridgeOpen] = useState(false);
  const [showHotspots, setShowHotspots] = useState(false);
  const [titleOpen, setTitleOpen] = useState(true);
  const titleOpenRef = useRef(titleOpen);
  titleOpenRef.current = titleOpen;
  const [savedGame] = useState(loadGame);
  const [state, setState] = useState<GameState>(() => savedGame ?? createInitialState());
  const [saved, setSaved] = useState(false);
  useEffect(() => { if (!titleOpen) setSaved(saveGame(state)); }, [state, titleOpen]);
  const [glitter, setGlitter] = useState(false);
  const [hoverTarget, setHoverTarget] = useState<{
    id: string;
    kind: 'item' | 'hotspot';
  } | null>(null);
  const [passantResponse, setPassantResponse] = useState<string | null>(null);
  const [editMode, setEditMode] = useState(false);
  const editModeRef = useRef(editMode);
  editModeRef.current = editMode;
  const audioStartedRef = useRef(false);
  const stateRef = useRef(state);
  stateRef.current = state;
  const actionEpoch = useRef(0);
  const actionBusy = useRef(false);
  const entryRunRef = useRef<{ dog: DogId; promise: Promise<void> } | null>(null);
  const recallRunRef = useRef<{ dog: DogId; promise: Promise<void> } | null>(null);
  const pendingSpeechPrefix = useRef<{ text: string; ids: readonly string[] } | null>(null);
  const recallPhase = getRecallPhase(state);
  const worldScene = state.world.scene;
  const worldLocation = WORLD_LOCATIONS[worldScene];
  const worldChoices = getWorldChoices(state).filter(choice => !(state.world.dialog === 'raccoon-recall' && recallPhase === 'arrived' && choice.id === 'close'));
  const worldExits = getWorldExits(state);
  const worldFloor = getWorldWalkboxes(worldScene);
  const isGate = worldScene === 'parkplatz';

  // bark-Animation: when a dog barks (SFX bark-tessa/bark-fufu), flip the
  // sprite to its bark PNG for ~600ms, then back to whatever the walk hook
  // returns. Timer ref so rapid re-barks restart the window cleanly.
  const [tessaBarking, setTessaBarking] = useState(false);
  const [fufuBarking, setFufuBarking] = useState(false);
  const tessaBarkTimerRef = useRef<number | null>(null);
  const fufuBarkTimerRef = useRef<number | null>(null);

  const triggerBarkAnimation = (sfx: SFX | undefined) => {
    if (sfx === 'bark-tessa') {
      if (tessaBarkTimerRef.current !== null) {
        window.clearTimeout(tessaBarkTimerRef.current);
      }
      setTessaBarking(true);
      tessaBarkTimerRef.current = window.setTimeout(() => {
        setTessaBarking(false);
        tessaBarkTimerRef.current = null;
      }, 600);
    } else if (sfx === 'bark-fufu') {
      if (fufuBarkTimerRef.current !== null) {
        window.clearTimeout(fufuBarkTimerRef.current);
      }
      setFufuBarking(true);
      fufuBarkTimerRef.current = window.setTimeout(() => {
        setFufuBarking(false);
        fufuBarkTimerRef.current = null;
      }, 600);
    }
  };

  useEffect(() => {
    return () => {
      if (tessaBarkTimerRef.current !== null) {
        window.clearTimeout(tessaBarkTimerRef.current);
      }
      if (fufuBarkTimerRef.current !== null) {
        window.clearTimeout(fufuBarkTimerRef.current);
      }
    };
  }, []);

  const tessaWalk = useWalk(parkplatzLevel.dogStartPositions.tessa, {
    walkboxes: isGate ? parkplatzLevel.walkboxes : worldFloor,
    blocked: isGate ? parkplatzLevel.blockedAreas : [],
    speedPercentPerSecond: DOG_WALK_SPEED.tessa,
  });
  const fufuWalk = useWalk(parkplatzLevel.dogStartPositions.fufu, {
    walkboxes: isGate ? parkplatzLevel.walkboxes : worldFloor,
    blocked: isGate ? parkplatzLevel.blockedAreas : [],
    speedPercentPerSecond: DOG_WALK_SPEED.fufu,
  });
  const tessaWalkRef = useRef(tessaWalk);
  const fufuWalkRef = useRef(fufuWalk);
  tessaWalkRef.current = tessaWalk;
  fufuWalkRef.current = fufuWalk;

  const stopPlayerWalks = () => {
    if (entryRunRef.current?.dog !== 'tessa' && recallRunRef.current?.dog !== 'tessa') tessaWalkRef.current.stop();
    if (entryRunRef.current?.dog !== 'fufu' && recallRunRef.current?.dog !== 'fufu') fufuWalkRef.current.stop();
  };

  useEffect(() => {
    let currentEntry = true;
    entryRunRef.current = null;
    recallRunRef.current = null;
    actionEpoch.current++;
    actionBusy.current = false;
    setHoverTarget(null);
    speech.setScene(worldScene);
    tessaWalkRef.current.setPosition(worldEntries[worldScene].tessa);
    fufuWalkRef.current.setPosition(worldEntries[worldScene].fufu);
    setTessaBarking(false);
    const entry = !titleOpen ? getEntryRun(stateRef.current) : null;
    if (entry) {
      const walker = entry.dog === 'tessa' ? tessaWalkRef.current : fufuWalkRef.current;
      const promise = walker.walkTo(entry.target, { speedPercentPerSecond: entry.speed });
      entryRunRef.current = { dog: entry.dog, promise };
      void promise.then(() => {
        if (!currentEntry) return;
        entryRunRef.current = null;
      });
    }
    return () => { currentEntry = false; entryRunRef.current = null; };
  }, [worldScene, titleOpen]);

  useEffect(() => {
    const target = getRecallTarget(stateRef.current);
    if (titleOpen || !target) return;
    let alive = true;
    const phase = getRecallPhase(stateRef.current);
    const run = { dog: 'tessa' as const, promise: Promise.resolve() };
    const arrival = entryRunRef.current?.promise;
    recallRunRef.current = run;
    actionEpoch.current++;
    actionBusy.current = false;
    run.promise = (async () => {
      if (arrival) await arrival;
      if (!alive || recallRunRef.current !== run) return;
      const walker = tessaWalkRef.current;
      await walker.walkTo(target, { speedPercentPerSecond: phase === 'relapsing' ? 55 : DOG_WALK_SPEED.tessa });
      const current = stateRef.current;
      const foot = walker.getPosition();
      if (!alive || recallRunRef.current !== run || current.world.scene !== 'kirschgarten' || getRecallPhase(current) !== phase || Math.hypot(foot.x - target.x, foot.y - target.y) > .6) return;
      recallRunRef.current = null;
      const next = phase === 'relapsing' ? completeRecallRelapse(current) : completeRecallReturn(current);
      stateRef.current = next;
      setState(next);
    })();
    return () => {
      alive = false;
      if (recallRunRef.current === run) {
        recallRunRef.current = null;
        tessaWalkRef.current.stop();
      }
    };
  }, [worldScene, titleOpen, recallPhase]);

  useEffect(() => {
    if (titleOpen || state.duel || mapOpen || bridgeOpen || !state.narration || !state.audioStarted) return;
    const prefix = pendingSpeechPrefix.current;
    pendingSpeechPrefix.current = null;
    if (prefix?.text === state.narration) {
      speech.playSequence(`excuse:${state.narration}`, spoken([...prefix.ids, ...speech.getLineIds(state.narration, state.narrationSpeaker ?? 'narrator')]));
    } else speech.playText(state.narration, state.narrationSpeaker ?? 'narrator');
  }, [state.narration, state.narrationSpeaker, state.audioStarted, titleOpen]);

  const startAudioIfNeeded = () => {
    if (titleOpenRef.current) return;
    if (audioStartedRef.current) return;
    audioStartedRef.current = true;
    audio.start();
    audio.setMusicOn(stateRef.current.musicOn);
    // Kick off the initial track immediately — the useEffect below would do
    // it too on the next render, but starting here avoids a perceptible delay
    // between the first user click and the first audible note.
    audio.setMusicTrack(selectMusicTrack(stateRef.current));
    if (!stateRef.current.audioStarted) {
      setState((s) => ({ ...s, audioStarted: true }));
    }
  };

  const actionLine = useMemo(() => {
    const verb = state.pending?.verb ?? state.selectedVerb;
    const pending = state.pending;
    if (verb === 'use' || verb === 'combine') {
      if (pending?.primary) {
        return actionSentence(verb, pending.primary, hoverTarget?.id);
      }
      return actionSentence(verb, hoverTarget?.id, undefined);
    }
    if (verb) {
      return actionSentence(verb, hoverTarget?.id, undefined);
    }
    if (hoverTarget) {
      return actionSentence('look', hoverTarget.id, undefined);
    }
    return 'Geh hin und schnüffel.';
  }, [state.pending, state.selectedVerb, hoverTarget]);

  const executeAction = async (action: PendingAction) => {
    speech.stop();
    pendingSpeechPrefix.current = null;
    const ticket = ++actionEpoch.current;
    actionBusy.current = true;
    const actingDog = stateRef.current.activeDog;
    const actionScene = stateRef.current.world.scene;
    const entry = recallRunRef.current ?? entryRunRef.current;
    if (entry?.dog === actingDog && action.verb !== 'look') await entry.promise;
    if (ticket !== actionEpoch.current || actionScene !== stateRef.current.world.scene || actingDog !== stateRef.current.activeDog) return;
    const worldTarget = action.primaryKind === 'hotspot' || action.primaryKind === 'dog'
      ? { id: action.primary, kind: action.primaryKind }
      : action.secondaryKind === 'hotspot' ? { id: action.secondary, kind: action.secondaryKind } : null;

    if (
      worldTarget?.id &&
      action.verb !== 'combine' &&
      action.verb !== 'look'
    ) {
      let target = null as null | { x: number; y: number };
      if (worldTarget.kind === 'hotspot') {
        const hotspot = getWorldHotspots(stateRef.current).find(h => h.id === worldTarget.id);
        target = hotspot ? { x: hotspot.x + hotspot.w / 2, y: Math.max(78, hotspot.y + hotspot.h) } : getInteractionPoint(parkplatzLevel, worldTarget.id);
      } else if (worldTarget.id === 'tessa' || worldTarget.id === 'fufu') {
        const targetDogWalk =
          worldTarget.id === 'tessa' ? tessaWalkRef.current : fufuWalkRef.current;
        target = { x: targetDogWalk.position.x, y: targetDogWalk.position.y };
      }
      if (target && worldTarget.id !== actingDog && !getDogAnchorReason(stateRef.current, actingDog)) {
        const walker =
          actingDog === 'tessa'
            ? tessaWalkRef.current
            : fufuWalkRef.current;
        await walker.walkTo(target);
      }
    }

    if (ticket !== actionEpoch.current) return;
    actionBusy.current = false;
    const currentState = stateRef.current;
    if (currentState.activeDog !== actingDog || currentState.duel || currentState.gameEnded) return;
    const result = resolve(action, currentState);
    if (worldScene === 'bruecke' && action.primary === 'brueckenanfang' && action.verb !== 'look' && action.verb !== 'sniff') {
      setBridgeOpen(true);
      return;
    }
    let next = applyResult(currentState, result);
    next = { ...next, pending: null, selectedVerb: null, nextRandomEventAt: Math.max(next.nextRandomEventAt, Date.now() + 12000) };

    if (result.startDuel) {
      next = { ...next, duel: buildDuel(result.startDuel) };
      if (result.startDuel === 'röchelieu') {
        audio.setRöchelieuMode(true);
      }
    }

    if (result.startDialog === 'passant') {
      next = { ...next, passantDialogOpen: true };
      setPassantResponse(null);
    }

    if (result.glitter) {
      setGlitter(true);
      setTimeout(() => setGlitter(false), 2200);
    }

    if (
      action.verb === 'use' &&
      currentState.questStage === 0 &&
      ((action.primary === 'tessa-fell' && action.secondary === 'wiese') ||
        (action.primary === 'wiese' && action.secondary === 'tessa-fell'))
    ) {
      next = { ...next, nextRandomEventAt: Date.now() + 4500 };
      setTimeout(() => {
        if (ticket !== actionEpoch.current || stateRef.current.duel || stateRef.current.questStage !== 1) return;
        setState((s) => ({
          ...s,
          narration: FUFU_FLAUSCH_COMMENT,
          narrationSpeaker: 'fufu',
        }));
      }, 5400);
    }

    // becher+pfütze ist jetzt Easter-Egg (Achievement reflexion-meister) —
    // Stage-Übergang und Taube-Spawn entfallen. Stage 1→2 läuft jetzt
    // über "Schau an" Info-Tafel.

    if (
      next.taubeDistracted &&
      next.currentRandomEvent?.id === 'taube'
    ) {
      next = { ...next, currentRandomEvent: null, nextRandomEventAt: Date.now() + 8000 };
    }

    const progress = checkQuestProgress(next);
    if (progress) {
      next = { ...next, ...progress };
    }

    if (result.endGame) {
      audio.resetMode();
      audio.startOutro();
      setGlitter(true);
      setTimeout(() => {
        setState((s) => ({ ...s, showCredits: true }));
      }, 4500);
    }

    stateRef.current = next;
    setState(next);
    if (result.sfx) {
      audio.playSFX(result.sfx);
      triggerBarkAnimation(result.sfx);
    }
  };

  const handleVerbSelect = (v: Verb) => {
    if (mapOpen || bridgeOpen || state.duel || state.passantDialogOpen || state.showCredits || state.gameEnded)
      return;
    actionEpoch.current++;
    actionBusy.current = false;
    stopPlayerWalks();
    startAudioIfNeeded();
    audio.playSFX('click');
    setState((s) => ({ ...s, selectedVerb: v, pending: null }));
  };

  const handleTargetClick = (id: string, kind: 'item' | 'hotspot' | 'dog') => {
    if (mapOpen || bridgeOpen || state.duel || state.passantDialogOpen || state.showCredits || state.gameEnded)
      return;
    startAudioIfNeeded();
    const verb = state.pending?.verb ?? state.selectedVerb;

    if (!verb) {
      executeAction({ verb: 'look', primary: id, primaryKind: kind });
      return;
    }

    if (verb === 'use' || verb === 'combine') {
      if (kind === 'dog') {
        setState((s) => ({
          ...s,
          narration: 'Andere Hunde lassen sich nicht benutzen. Schon gar nicht diese.',
          narrationSpeaker: 'narrator',
        }));
        return;
      }
      if (!state.pending) {
        if (verb === 'combine' && kind !== 'item') {
          setState((s) => ({
            ...s,
            narration: 'Kombiniere zwei Inventarstücke, keine Welten.',
            narrationSpeaker: 'narrator',
          }));
          return;
        }
        setState((s) => ({
          ...s,
          pending: { verb, primary: id, primaryKind: kind },
        }));
      } else {
        if (verb === 'combine' && kind !== 'item') {
          setState((s) => ({
            ...s,
            narration:
              'Beim Kombinieren ist auch das zweite Stück ein Inventar-Ding. Für Welt-Objekte versuch lieber „Benutze".',
            narrationSpeaker: 'narrator',
          }));
          return;
        }
        executeAction({
          ...state.pending,
          secondary: id,
          secondaryKind: kind,
        });
      }
      return;
    }

    executeAction({ verb, primary: id, primaryKind: kind });
  };

  const handleHotspotClick = (id: string, kind: 'hotspot' | 'dog' = 'hotspot') =>
    handleTargetClick(id, kind);
  const handleItemClick = (id: string) => handleTargetClick(id, 'item');

  const handleSceneClick = (x: number, y: number) => {
    const s = stateRef.current;
    if (mapOpen || bridgeOpen || s.duel || s.passantDialogOpen || s.showCredits || s.gameEnded) return;
    if (s.world.scene === 'kirschgarten' && s.activeDog === 'tessa' && getRecallPhase(s) === 'arrived') {
      commitWorld(chooseRecallAction({ ...s, world: { ...s.world, dialog: 'raccoon-recall' } }, 'recall-skip-reward'));
      return;
    }
    const anchorReason = getDogAnchorReason(s, s.activeDog) ?? (entryRunRef.current?.dog === s.activeDog
      ? `${s.activeDog === 'fufu' ? 'Fufu verfolgt gerade ihren Brombeerplan' : 'Tessa läuft bereits zum Stamm'}. Gleich ist sie angekommen.` : null);
    if (anchorReason) {
      actionEpoch.current++;
      actionBusy.current = false;
      setState(st => ({ ...st, narration: anchorReason, narrationSpeaker: 'narrator', pending: null, selectedVerb: null }));
      return;
    }
    actionEpoch.current++;
    actionBusy.current = false;
    setState((st) => ({ ...st, pending: null, selectedVerb: null }));
    startAudioIfNeeded();
    const walker =
      s.activeDog === 'tessa' ? tessaWalkRef.current : fufuWalkRef.current;
    walker.walkTo({ x, y }, { bypassWalkbox: editModeRef.current });
  };

  const handleDuelAnswer = (idx: number) => {
    speech.stop();
    const current = stateRef.current;
    if (!current.duel || current.duel.finished) return;
    const { newDuel, correct } = answerDuel(current, idx);
    audio.playSFX(newDuel.lastOutcome === 'draw' ? 'click' : correct ? 'hit' : 'fail');
    if (
      newDuel.opponent === 'röchelieu' &&
      !newDuel.finished &&
      newDuel.currentIndex % 2 === 1
    ) {
      audio.playSFX('röchel');
    }

    let next: GameState = { ...current, duel: newDuel };
    if (newDuel.lastOutcome === 'lose') {
      next = { ...next, dignityLostTotal: next.dignityLostTotal + 1 };
    }

    stateRef.current = next;
    setState(next);
  };

  const handleDuelClose = () => {
    speech.stop();
    const current = stateRef.current;
    const bossWon = current.duel?.opponent === 'röchelieu' && current.duel.finished === 'win';
    const next = settleDuel(current);
    audio.setRöchelieuMode(false);
    if (bossWon) {
      setGlitter(true);
      setTimeout(() => setGlitter(false), 2500);
    }
    stateRef.current = next;
    setState(next);
  };

  const handleDuelRetry = () => {
    speech.stop();
    setState((s) => {
      if (!s.duel) return s;
      return { ...s, duel: buildDuel(s.duel.opponent) };
    });
  };

  const handleDialogSelect = (idx: number) => {
    audio.playSFX('click');
    const opt = PASSANT_DIALOG[idx];
    setPassantResponse(opt.response);
    if (opt.correct) {
      setState((s) => ({ ...s, passantTalkedRight: true }));
    }
  };

  const handleDialogDismiss = () => {
    setPassantResponse(null);
    setState((s) => {
      let next: GameState = { ...s, passantDialogOpen: false };
      const progress = checkQuestProgress(next);
      if (progress) next = { ...next, ...progress };
      return next;
    });
  };

  useEffect(() => {
    const interval = setInterval(() => {
      const s = stateRef.current;
      if (titleOpenRef.current || s.world.scene !== 'parkplatz' || s.gameEnded || s.questStage >= 3 || s.duel || s.passantDialogOpen || s.röchelieuPending || s.röchelieuActive || actionBusy.current || document.hidden) return;

      if (s.currentRandomEvent) {
        const ev = s.currentRandomEvent;
        if (Date.now() - ev.startedAt > ev.ttl) {
          setState((st) => ({
            ...st,
            currentRandomEvent: null,
            nextRandomEventAt:
              Date.now() + 18000 + Math.random() * 18000,
          }));
        }
        return;
      }

      if (Date.now() < s.nextRandomEventAt) return;

      const available = RANDOM_EVENTS.filter((e) => e.id !== 'taube' && e.id !== 'anderer-hund' && e.available(s));
      if (available.length === 0) {
        setState((st) => ({
          ...st,
          nextRandomEventAt: Date.now() + 12000,
        }));
        return;
      }
      const total = available.reduce((sum, e) => sum + e.weight, 0);
      let r = Math.random() * total;
      let chosen = available[0];
      for (const e of available) {
        r -= e.weight;
        if (r <= 0) {
          chosen = e;
          break;
        }
      }

      const update = chosen.onTrigger(s);
      setState((st) => {
        let next: GameState = { ...st, ...update } as GameState;
        if (update.addItem && !next.inventory.includes(update.addItem)) {
          next = { ...next, inventory: [...next.inventory, update.addItem] };
        }
        if (update.narration) {
          next = {
            ...next,
            narration: update.narration,
            narrationSpeaker: 'narrator',
          };
        }
        if (update.achievement) {
          if (!next.achievementsUnlocked.includes(update.achievement)) {
            next = {
              ...next,
              achievementsUnlocked: [
                ...next.achievementsUnlocked,
                update.achievement,
              ],
              toast: {
                id: Date.now() + Math.random(),
                text:
                  ACHIEVEMENT_LABELS[update.achievement] ?? update.achievement,
              },
            };
          }
        }
        return next;
      });
    }, 500);
    return () => clearInterval(interval);
  }, []);

  // Music: pick a track for the current game state and tell the audio engine.
  // The selector is pure; the useEffect only fires the imperative call when
  // the resulting track key actually changes (or audio has just started).
  const musicTrack = useMemo(
    () => selectMusicTrack(state),
    // eslint-disable-next-line react-hooks/exhaustive-deps -- selector reads
    // only these fields; passing the whole state would over-trigger.
    [
      state.showCredits,
      state.gameEnded,
      state.world.scene,
      state.gateOpen,
      state.questStage,
      state.duel?.opponent,
      state.duel?.finished,
      state.röchelieuActive,
      state.currentRandomEvent?.id,
    ],
  );
  useEffect(() => {
    if (state.audioStarted) {
      audio.setMusicTrack(musicTrack);
    }
  }, [musicTrack, state.audioStarted]);

  // Bridge-Beat: Wenn alle drei Prüfungen erfüllt sind, hat
  // checkQuestProgress röchelieuPending=true gesetzt (mit Bridge-Narration
  // 'Die Wiese hält den Atem an. Etwas naht.'). Nach 3s spawnt hier der
  // eigentliche Röchelieu mit seiner eigenen Narration und dem
  // RandomEvent, das den Boss-Hotspot platziert.
  useEffect(() => {
    if (titleOpen || !state.röchelieuPending) return;
    const t = window.setTimeout(() => {
      setState((s) => {
        if (!s.röchelieuPending) return s;
        return {
          ...s,
          röchelieuPending: false,
          röchelieuActive: true,
          narration:
            'Aus dem Schatten des noch geschlossenen Tors humpelt eine Silhouette: Röchelieu, der heisere Mops. Der letzte Hüter. Khrrr.',
          narrationSpeaker: 'narrator',
          currentRandomEvent: {
            id: 'röchelieu-arrives',
            startedAt: Date.now(),
            ttl: 999999,
            hotspotId: 'röchelieu',
          },
        };
      });
    }, 3000);
    return () => window.clearTimeout(t);
  }, [state.röchelieuPending, titleOpen]);

  useEffect(() => {
    const t = setTimeout(() => {
      setState((s) =>
        s.bergvogelfedernShown ? s : { ...s, bergvogelfedernShown: true },
      );
      setTimeout(
        () =>
          setState((s) =>
            s.bergvogelfedernShown ? { ...s, bergvogelfedernShown: false } : s,
          ),
        90,
      );
    }, 5 * 60 * 1000);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    const konami = [
      'ArrowUp',
      'ArrowUp',
      'ArrowDown',
      'ArrowDown',
      'ArrowLeft',
      'ArrowRight',
      'ArrowLeft',
      'ArrowRight',
      'b',
      'a',
    ];
    let konamiPos = 0;
    let typed = '';
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && !stateRef.current.duel && !stateRef.current.passantDialogOpen) {
        speech.stop();
        pendingSpeechPrefix.current = null;
        actionEpoch.current++;
        actionBusy.current = false;
        stopPlayerWalks();
        setState((s) => ({ ...s, pending: null, selectedVerb: null }));
      }
      const key = e.key.length === 1 ? e.key.toLowerCase() : e.key;
      const expected = konami[konamiPos];
      const matches =
        expected === key ||
        (expected.length === 1 && expected.toLowerCase() === key);
      if (matches) {
        konamiPos++;
        if (konamiPos === konami.length) {
          setState((s) => ({ ...s, konamiActive: true }));
          setTimeout(
            () => setState((s) => ({ ...s, konamiActive: false })),
            5000,
          );
          konamiPos = 0;
        }
      } else {
        konamiPos =
          (konami[0] === e.key ||
            konami[0].toLowerCase() === key)
            ? 1
            : 0;
      }
      if (e.key.length === 1) {
        typed = (typed + e.key.toUpperCase()).slice(-20);
        if (typed.includes('HUNDAUFLEGEN')) {
          setState((s) => {
            if (s.hundAuflegenTriggered) return s;
            const list = s.achievementsUnlocked.includes('hund-auflegen')
              ? s.achievementsUnlocked
              : [...s.achievementsUnlocked, 'hund-auflegen'];
            return {
              ...s,
              hundAuflegenTriggered: true,
              narration: 'Wuff. Hund. Auflegen.',
              narrationSpeaker: 'tessa',
              achievementsUnlocked: list,
              toast: {
                id: Date.now() + Math.random(),
                text: ACHIEVEMENT_LABELS['hund-auflegen'],
              },
            };
          });
          typed = '';
        }
      }
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, []);

  useEffect(() => {
    if (!state.toast) return;
    const myId = state.toast.id;
    const t = setTimeout(() => {
      setState((s) => (s.toast?.id === myId ? { ...s, toast: null } : s));
    }, 3000);
    return () => clearTimeout(t);
  }, [state.toast?.id]);

  // Self-Healing: defensive Heilung gegen State-Desync (HMR, Race-Conditions,
  // versteckte Pfade). Drei Stufen:
  //   1. Wenn questStage>=3 aber röchelieuActive=false → röchelieuActive setzen
  //   2. Wenn röchelieuActive aber Event fehlt → Event re-spawnen
  //   3. Falls Röchelieu zu früh kam (taube/normal/hybrid nicht erfüllt),
  //      questStage zurück auf 2 senken (defensive Konsistenz)
  useEffect(() => {
    if (state.gameEnded) return;

    // Stufe 3: Inkonsistenz-Check — Stage 3 ohne Bedingungen ist ein Bug
    if (
      state.questStage === 3 &&
      !state.röchelieuDefeated &&
      (!state.taubeDistracted ||
        !state.normalDuelWon ||
        !state.stockSockeCombined)
    ) {
      setState((s) => ({
        ...s,
        questStage: 2,
        röchelieuActive: false,
        currentRandomEvent:
          s.currentRandomEvent?.id === 'röchelieu-arrives'
            ? null
            : s.currentRandomEvent,
      }));
      return;
    }

    // Stufe 1: questStage>=3 aber röchelieuActive false → heilen
    if (
      state.questStage >= 3 &&
      state.questStage < 4 &&
      !state.röchelieuPending &&
      !state.röchelieuActive &&
      !state.röchelieuDefeated
    ) {
      setState((s) => ({ ...s, röchelieuActive: true }));
      return;
    }

    // Stufe 2: röchelieuActive aber Event fehlt → re-spawnen
    if (
      state.röchelieuActive &&
      !state.röchelieuDefeated &&
      !state.duel &&
      state.currentRandomEvent?.id !== 'röchelieu-arrives'
    ) {
      setState((s) => ({
        ...s,
        currentRandomEvent: {
          id: 'röchelieu-arrives',
          startedAt: Date.now(),
          ttl: 999999,
          hotspotId: 'röchelieu',
        },
      }));
    }
  }, [
    state.questStage,
    state.röchelieuActive,
    state.röchelieuDefeated,
    state.taubeDistracted,
    state.normalDuelWon,
    state.stockSockeCombined,
    state.duel,
    state.currentRandomEvent?.id,
    state.gameEnded,
  ]);

  const handleSwitchDog = (d: DogId) => {
    if (mapOpen || bridgeOpen || stateRef.current.duel || stateRef.current.passantDialogOpen || stateRef.current.gameEnded) return;
    actionEpoch.current++;
    actionBusy.current = false;
    stopPlayerWalks();
    audio.playSFX('click');
    setState((s) => ({ ...s, activeDog: d, pending: null, selectedVerb: null }));
  };

  const handleToggleMusic = () => {
    const newOn = !state.musicOn;
    audio.setMusicOn(newOn);
    setState((s) => ({ ...s, musicOn: newOn }));
  };

  const handleToggleFullscreen = () => {
    if (document.fullscreenElement) {
      document.exitFullscreen();
    } else {
      document.documentElement.requestFullscreen();
    }
  };

  const enterGame = () => {
    speech.stop();
    titleOpenRef.current = false;
    setTitleOpen(false);
    startAudioIfNeeded();
  };
  const commitWorld = (next: GameState) => {
    pendingSpeechPrefix.current = null;
    actionEpoch.current++;
    actionBusy.current = false;
    if (next.world.scene !== stateRef.current.world.scene || next.gameEnded !== stateRef.current.gameEnded) {
      entryRunRef.current = null;
      recallRunRef.current = null;
      tessaWalkRef.current.stop(); fufuWalkRef.current.stop();
    } else stopPlayerWalks();
    speech.stop();
    stateRef.current = next; setState(next);
  };
  const handleTravel = (target: WorldSceneId) => {
    if (stateRef.current.duel || stateRef.current.passantDialogOpen || stateRef.current.gameEnded) return;
    commitWorld(travelTo(stateRef.current, target));
    setMapOpen(false);
  };
  const handleWorldChoice = (choiceId: string) => {
    const current = stateRef.current;
    if (current.world.dialog === 'raccoon-recall' && entryRunRef.current?.dog === 'tessa') {
      commitWorld({ ...current, narration: 'Tessa läuft noch zum Stamm. Dennis wartet am Weg; erst danach beobachtet er ihre Blickrichtung.', narrationSpeaker: 'narrator' });
      return;
    }
    const next = chooseWorldDialog(current, choiceId);
    commitWorld(next);
    if (choiceId === 'basti-berries' && current.activeDog === 'fufu' && next.world.flags.bastiEvaded && next !== current && next.narration) {
      pendingSpeechPrefix.current = { text: next.narration, ids: HEAR.berryExcuse };
    }
  };
  if (titleOpen) return <TitleScreen onContinue={savedGame ? enterGame : undefined} onStart={() => {
    const fresh = createInitialState();
    stateRef.current = fresh;
    setState(fresh);
    enterGame();
  }} />;

  return (
    <div className="game-shell" onClick={startAudioIfNeeded}>
      <header className="adventure-header">
        <div className="place-title"><span>Karlsaue · Kassel</span><strong>{worldLocation.title}</strong></div>
        <div className="adventure-tools">
          <span className="world-weather-label">{({ klar: 'Spaziergang im Grünen', daemmerung: 'Die Dämmerung kommt', frost: 'Fufus frostige Idee', abgelassen: 'Ein überraschend trockener Teich' })[state.world.weather]}</span>
          <button onClick={() => { speech.stop(); actionEpoch.current++; actionBusy.current = false; stopPlayerWalks(); setMapOpen(true); }} disabled={!!state.duel || state.passantDialogOpen || state.gameEnded} className="map-tool"><MiniMap state={state} /><span>Karte & Notizen</span></button>
          <button onClick={() => setShowHotspots(!showHotspots)} aria-pressed={showHotspots}>Spuren {showHotspots ? 'aus' : 'zeigen'}</button>
          {speech.getStatus().availableLines > 0 && <SpeechToggle />}
        </div>
      </header>
      {import.meta.env.DEV && new URLSearchParams(location.search).has('debug') && (
        <button
          onClick={(e) => {
            e.stopPropagation();
            setState((s) => ({ ...s, gateOpen: !s.gateOpen }));
          }}
          style={{
            position: 'fixed',
            top: 8,
            right: 8,
            zIndex: 9999,
            background: 'magenta',
            color: 'white',
            border: '2px solid white',
            padding: '6px 10px',
            font: 'bold 12px monospace',
            cursor: 'pointer',
          }}
        >
          DEV: toggle gate ({state.gateOpen ? 'OPEN' : 'closed'})
        </button>
      )}
      <div className="scene-wrap">
        {isGate ? <Scene
          state={state}
          glitter={glitter}
          onHotspotClick={handleHotspotClick}
          onHotspotHover={(id) =>
            setHoverTarget(id ? { id, kind: 'hotspot' } : null)
          }
          tessaWalk={tessaWalk}
          fufuWalk={fufuWalk}
          tessaBarking={tessaBarking}
          fufuBarking={fufuBarking}
          onSceneClick={handleSceneClick}
          onEditModeChange={setEditMode}
          showHotspots={showHotspots}
        /> : <WorldScene state={state} tessaWalk={tessaWalk} fufuWalk={fufuWalk} tessaBarking={tessaBarking} showHotspots={showHotspots} onPick={handleHotspotClick} onHover={id => setHoverTarget(id ? { id, kind: 'hotspot' } : null)} onWalk={handleSceneClick} />}
      </div>
      {state.narration && <div className="mobile-narration" role="status" aria-live="polite">
        {state.narrationSpeaker === 'tessa' ? 'Tessa: ' : state.narrationSpeaker === 'fufu' ? 'Fufu: ' : ''}{state.narration}
      </div>}
      <nav className="world-paths" aria-label="Wege durch die Karlsaue">
        {worldExits.map(exit => <button key={exit.id} disabled={!!state.duel || state.passantDialogOpen || state.gameEnded} className={exit.locked ? 'locked-path' : ''} title={exit.reason ?? exit.label} onClick={() => handleTravel(exit.target)}>{exit.locked ? '◇' : '→'} {exit.label}</button>)}
        {worldScene === 'bruecke' && !state.world.flags.bridgeCompleted && <button className="cross-bridge-button" onClick={() => { speech.stop(); setBridgeOpen(true); }}>Über die Brücke springen →</button>}
      </nav>
      <div className="action-line-wrap">
        <div className="action-line">{actionLine}</div>
        <span className="save-indicator" title={saved ? 'Fortschritt bleibt beim Schließen erhalten' : 'Lokales Speichern ist nicht verfügbar'}>{saved ? '● Gespeichert' : '○ Ohne Speicher'}</span>
      </div>
      <div className="bottom-row">
        <VerbBar
          selected={state.pending?.verb ?? state.selectedVerb ?? null}
          onSelect={handleVerbSelect}
          activeDog={state.activeDog}
        />
        <Inventory
          inventory={state.inventory}
          onItemClick={handleItemClick}
          onItemHover={(id) =>
            setHoverTarget(id ? { id, kind: 'item' } : null)
          }
          selected={null}
          pendingPrimary={state.pending?.primary ?? null}
        />
        <Portraits
          active={state.activeDog}
          musicOn={state.musicOn}
          onSwitch={handleSwitchDog}
          onToggleMusic={handleToggleMusic}
          onToggleFullscreen={handleToggleFullscreen}
          questHint={isGate && state.questStage < 4 ? questHint(state) : getWorldObjective(state)}
        />
      </div>
      {worldChoices.length > 0 && !mapOpen && !bridgeOpen && <section className="world-conversation" aria-label="Gespräch" role="dialog" aria-modal="false">
        <p className="conversation-caption">{state.world.dialog === 'waschbaer-quiz' ? getRaccoonQuestion(state)?.question ?? 'Hundeerziehung 101 · geschafft' : state.world.dialog === 'raccoon-recall' ? 'Tessa zurückholen · erst schauen, dann rufen' : state.world.dialog === 'basti' ? 'Basti: „Wo ich dich gerade treffe …“' : 'Ein paar wohlgewählte Worte'}</p>
        {state.world.dialog === 'basti' && <ListenButton label="Bastis Begrüßung anhören" ids={HEAR.bastiHeading} />}
        {state.narration !== (state.world.dialog === 'waschbaer-quiz' ? getRaccoonQuestion(state)?.question : null) && <p className="conversation-line">{state.narration}</p>}
        <div>{worldChoices.map(choice => <button key={choice.id} onClick={() => handleWorldChoice(choice.id)}>{choice.label}</button>)}</div>
        {state.world.dialog === 'waschbaer-quiz' && <DogLearningNotes />}
      </section>}
      {mapOpen && <WorldMap state={state} onClose={() => { speech.stop(); setMapOpen(false); }} onTravel={handleTravel} />}
      {bridgeOpen && <BridgeCrossing weather={state.world.weather} onLeave={() => { speech.stop(); setBridgeOpen(false); }} onComplete={() => { setBridgeOpen(false); commitWorld(completeBridge(stateRef.current)); }} />}
      {state.duel && (
        <BellDuel
          duel={state.duel}
          openingNarration={state.narration ?? undefined}
          openingSpeaker={state.narrationSpeaker ?? 'narrator'}
          activeDog={state.activeDog}
          onAnswer={handleDuelAnswer}
          onClose={handleDuelClose}
          onRetry={handleDuelRetry}
        />
      )}
      <DialogBox
        open={state.passantDialogOpen}
        onSelect={handleDialogSelect}
        responseLine={passantResponse}
        onDismiss={handleDialogDismiss}
      />
      <Toast toast={state.toast} />
      {state.showCredits && (
        <EndCredits state={state} onClose={() => commitWorld({ ...createInitialState(), musicOn: stateRef.current.musicOn, audioStarted: stateRef.current.audioStarted })} />
      )}
    </div>
  );
}
