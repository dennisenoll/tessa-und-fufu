import {
  ActionResult,
  BellDuelPair,
  BellDuelState,
  ComboDef,
  GameState,
  Hotspot,
  InventoryItem,
  PendingAction,
  Verb,
} from './types';
import {
  ACHIEVEMENT_LABELS,
  BELL_DUEL_BOSS,
  BELL_DUEL_EASY,
  BELL_DUEL_RHYME,
  COMBOS,
  DUEL_VICTORY_LINES,
  DYNAMIC_HOTSPOTS,
  FUFU_FLAUSCH_COMMENT,
  HOTSPOTS,
  ITEMS,
  RÖCHELIEU_WIN_LINE,
  SOCKE_FROM_MÜLL_SNIFF,
  STARTING_INVENTORY,
  UNFITTING_DEFAULTS,
  VERB_FAILS,
} from './gameData';

export function createInitialState(): GameState {
  return {
    activeDog: 'tessa',
    inventory: [...STARTING_INVENTORY],
    selectedVerb: null,
    pending: null,
    actionLine: 'Geh hin und schnüffel.',
    narration:
      'Tessa und Fufu stehen auf dem Parkplatz. Hinter dem Tor liegt die Parkanlage. Davor: alles, was zählt.',
    narrationSpeaker: 'narrator',
    questStage: 0,
    passantTalkedRight: false,
    taubeDistracted: false,
    normalDuelWon: false,
    stockSockeCombined: false,
    röchelieuActive: false,
    röchelieuDefeated: false,
    knochenVisible: false,
    gameEnded: false,
    fluffLevel: 0,
    fellWieseCount: 0,
    pfützeSniffCount: 0,
    sniffedObjects: [],
    uselessCombos: 0,
    bellDuelsWon: 0,
    dignityLostTotal: 0,
    hotspotFlags: {},
    achievementsUnlocked: [],
    toast: null,
    duel: null,
    passantDialogOpen: false,
    currentRandomEvent: null,
    nextRandomEventAt: Date.now() + 8000,
    musicOn: true,
    audioStarted: false,
    konamiActive: false,
    bergvogelfedernShown: false,
    hundAuflegenTriggered: false,
    startTime: Date.now(),
    showCredits: false,
  };
}

export function findHotspot(id: string | undefined): Hotspot | undefined {
  if (!id) return undefined;
  return (
    HOTSPOTS.find((h) => h.id === id) ?? DYNAMIC_HOTSPOTS[id]
  );
}

export function findItem(id: string | undefined): InventoryItem | undefined {
  if (!id) return undefined;
  return ITEMS[id];
}

export function getHotspotFlag(
  state: GameState,
  hotspotId: string,
  key: string,
): boolean | number | undefined {
  return state.hotspotFlags[hotspotId]?.[key];
}

function findCombo(a: string, b: string): ComboDef | undefined {
  return COMBOS.find(
    (c) =>
      (c.a === a && c.b === b) ||
      (c.a === b && c.b === a),
  );
}

function pickRandom<T>(arr: readonly T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

function shuffle<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function buildDuel(
  opponent: 'normal' | 'röchelieu' | 'dackel',
): BellDuelState {
  let pairs: BellDuelPair[];
  let opponentName: string;

  if (opponent === 'röchelieu') {
    pairs = [...BELL_DUEL_BOSS];
    opponentName = 'Röchelieu, der heisere Mops';
  } else if (opponent === 'dackel') {
    pairs = shuffle([...BELL_DUEL_EASY, ...BELL_DUEL_RHYME]).slice(0, 3);
    opponentName = 'Dackel';
  } else {
    pairs = shuffle(BELL_DUEL_EASY).slice(0, 3);
    opponentName = 'Fremder Hund';
  }

  const first = pairs[0];
  const decoyPool = [
    ...BELL_DUEL_EASY,
    ...BELL_DUEL_RHYME,
    ...BELL_DUEL_BOSS,
  ]
    .filter((p) => p.correctCounter !== first.correctCounter)
    .map((p) => p.correctCounter);

  const decoys = shuffle(decoyPool).slice(0, 2);
  const options = shuffle([first.correctCounter, ...decoys]);
  const correctIndex = options.indexOf(first.correctCounter);

  return {
    opponent,
    opponentName,
    pairs,
    currentIndex: 0,
    playerDignity: 3,
    opponentDignity: 3,
    options,
    correctIndex,
    perfect: true,
    finished: null,
  };
}

export function answerDuel(
  state: GameState,
  optionIndex: number,
): { newDuel: BellDuelState; correct: boolean } {
  if (!state.duel) throw new Error('No duel active');
  const duel = { ...state.duel };
  const correct = optionIndex === duel.correctIndex;

  if (correct) {
    duel.opponentDignity -= 1;
  } else {
    duel.playerDignity -= 1;
    duel.perfect = false;
  }

  if (duel.opponentDignity <= 0) {
    duel.finished = 'win';
    duel.closingLine =
      duel.opponent === 'röchelieu'
        ? RÖCHELIEU_WIN_LINE
        : pickRandom(DUEL_VICTORY_LINES);
    return { newDuel: duel, correct };
  }

  if (duel.playerDignity <= 0) {
    duel.finished = 'lose';
    return { newDuel: duel, correct };
  }

  duel.currentIndex += 1;
  if (duel.currentIndex >= duel.pairs.length) {
    duel.currentIndex = duel.currentIndex % duel.pairs.length;
  }

  const next = duel.pairs[duel.currentIndex];
  const decoyPool = [
    ...BELL_DUEL_EASY,
    ...BELL_DUEL_RHYME,
    ...BELL_DUEL_BOSS,
  ]
    .filter((p) => p.correctCounter !== next.correctCounter)
    .map((p) => p.correctCounter);
  const decoys = shuffle(decoyPool).slice(0, 2);
  duel.options = shuffle([next.correctCounter, ...decoys]);
  duel.correctIndex = duel.options.indexOf(next.correctCounter);

  return { newDuel: duel, correct };
}

function tessaOnly(): ActionResult {
  return {
    narration:
      'Nur Tessa beherrscht den majestätischen Blick. Wechsle die Hundepersönlichkeit.',
  };
}

function fufuOnly(): ActionResult {
  return {
    narration: 'Nur Fufu urteilt. Wechsle die Hundepersönlichkeit.',
  };
}

export function resolve(
  action: PendingAction,
  state: GameState,
): ActionResult {
  const { verb, primary, primaryKind, secondary, secondaryKind } = action;
  switch (verb) {
    case 'look':
      return resolveLook(primary, primaryKind, state);
    case 'sniff':
      return resolveSniff(primary, primaryKind, state);
    case 'bark':
      return resolveBark(primary, primaryKind, state);
    case 'talk':
      return resolveTalk(primary, primaryKind, state);
    case 'take':
      return resolveTake(primary, primaryKind, state);
    case 'gaze':
      return resolveGaze(primary, primaryKind, state);
    case 'judge':
      return resolveJudge(primary, primaryKind, state);
    case 'use':
      return resolveUse(
        primary,
        primaryKind,
        secondary,
        secondaryKind,
        state,
      );
    case 'combine':
      return resolveUse(primary, 'item', secondary, 'item', state);
  }
}

function resolveLook(
  id: string | undefined,
  kind: 'item' | 'hotspot' | undefined,
  state: GameState,
): ActionResult {
  if (!id) return { narration: 'Schau an was?' };
  if (kind === 'item') {
    const item = findItem(id);
    if (!item) return { narration: pickRandom(VERB_FAILS.look) };
    const result: ActionResult = {
      narration: item.description,
      sfx: 'click',
    };
    if (id === 'stock' && !state.achievementsUnlocked.includes('stock-entdeckt')) {
      result.achievement = 'stock-entdeckt';
    }
    return result;
  }
  const hot = findHotspot(id);
  if (!hot || !hot.look) return { narration: pickRandom(VERB_FAILS.look) };
  return { narration: hot.look, sfx: 'click' };
}

function resolveSniff(
  id: string | undefined,
  kind: 'item' | 'hotspot' | undefined,
  state: GameState,
): ActionResult {
  if (!id || kind === 'item')
    return { narration: pickRandom(VERB_FAILS.sniff), sfx: 'click' };
  const hot = findHotspot(id);
  if (!hot) return { narration: pickRandom(VERB_FAILS.sniff) };

  if (id === 'pfütze' && hot.sniffStages) {
    const nextCount = state.pfützeSniffCount + 1;
    const text =
      hot.sniffStages[
        Math.min(nextCount - 1, hot.sniffStages.length - 1)
      ];
    const result: ActionResult = {
      narration: text,
      sfx: 'click',
      setFlag: { pfützeSniffCount: nextCount },
    };
    if (
      nextCount >= 3 &&
      !state.achievementsUnlocked.includes('pfützenmetaphysik')
    ) {
      result.achievement = 'pfützenmetaphysik';
    }
    return result;
  }

  if (id === 'müll') {
    const sniffedBefore = state.sniffedObjects.includes('müll');
    if (!sniffedBefore && !state.inventory.includes('socke')) {
      return {
        narration:
          (hot.sniff ?? '') + ' ' + SOCKE_FROM_MÜLL_SNIFF.narration,
        sfx: 'pickup',
        addItem: 'socke',
        setFlag: {
          sniffedObjects: [...state.sniffedObjects, 'müll'],
        },
      };
    }
  }

  const newSniffed = state.sniffedObjects.includes(id)
    ? state.sniffedObjects
    : [...state.sniffedObjects, id];

  return {
    narration: hot.sniff ?? pickRandom(VERB_FAILS.sniff),
    sfx: 'click',
    setFlag: { sniffedObjects: newSniffed },
  };
}

function resolveBark(
  id: string | undefined,
  kind: 'item' | 'hotspot' | undefined,
  state: GameState,
): ActionResult {
  const sfx = state.activeDog === 'tessa' ? 'bark-tessa' : 'bark-fufu';
  if (!id) return { narration: 'Du bellst in den Raum. Der Raum bellt nicht zurück.', sfx };

  if (kind === 'item') {
    return {
      narration: 'Du bellst in Richtung deines Inventars. Es bleibt diskret.',
      sfx,
    };
  }

  const hot = findHotspot(id);
  if (!hot) return { narration: pickRandom(VERB_FAILS.bark), sfx };

  if (id === 'fahrradstaender' && !state.achievementsUnlocked.includes('echo-allein')) {
    return {
      narration: hot.bark ?? '',
      sfx,
      achievement: 'echo-allein',
    };
  }

  if (id === 'taube') {
    const count = (state.hotspotFlags['taube']?.barkCount as number) ?? 0;
    const newCount = count + 1;
    if (newCount >= 3 && !state.taubeDistracted) {
      return {
        narration:
          'Beim dritten Mal blinzelt die Taube. Einmal. Sie nickt fast unmerklich und gibt den Weg frei.',
        sfx,
        setFlag: {
          taubeDistracted: true,
          hotspotFlags: {
            ...state.hotspotFlags,
            taube: { ...state.hotspotFlags['taube'], barkCount: newCount },
          },
        },
      };
    }
    return {
      narration: hot.bark ?? 'Die Taube weicht exakt null Zentimeter zurück.',
      sfx,
      setFlag: {
        hotspotFlags: {
          ...state.hotspotFlags,
          taube: { ...state.hotspotFlags['taube'], barkCount: newCount },
        },
      },
    };
  }

  if (id === 'röchelieu') {
    if (!state.duel) {
      return {
        narration:
          'Röchelieu räuspert sich. Khrrr. Das Boss-Bell-Duell beginnt.',
        sfx,
        startDuel: 'röchelieu',
      };
    }
  }

  if (id === 'anderer-hund' && !state.duel) {
    return {
      narration: 'Der fremde Hund nimmt die Herausforderung an.',
      sfx,
      startDuel: 'normal',
    };
  }

  if (id === 'dackel' && !state.duel) {
    return {
      narration: 'Der Dackel knurrt und stellt sich. Es geht los.',
      sfx,
      startDuel: 'dackel',
    };
  }

  return { narration: hot.bark ?? pickRandom(VERB_FAILS.bark), sfx };
}

function resolveTalk(
  id: string | undefined,
  kind: 'item' | 'hotspot' | undefined,
  state: GameState,
): ActionResult {
  if (!id || kind === 'item')
    return { narration: pickRandom(VERB_FAILS.talk), sfx: 'click' };
  const hot = findHotspot(id);
  if (!hot) return { narration: pickRandom(VERB_FAILS.talk) };

  if (id === 'passant') {
    return { startDialog: 'passant', sfx: 'click' };
  }

  if (id === 'röchelieu' && !state.duel) {
    return {
      narration:
        'Khrrr... Sprecht nicht. Bellt. Das Duell beginnt, ob ihr wollt oder nicht.',
      startDuel: 'röchelieu',
      sfx: 'click',
    };
  }

  return { narration: hot.talk ?? pickRandom(VERB_FAILS.talk), sfx: 'click' };
}

function resolveTake(
  id: string | undefined,
  kind: 'item' | 'hotspot' | undefined,
  state: GameState,
): ActionResult {
  if (!id || kind === 'item')
    return { narration: pickRandom(VERB_FAILS.take), sfx: 'click' };
  const hot = findHotspot(id);
  if (!hot) return { narration: pickRandom(VERB_FAILS.take) };

  if (id === 'knochen' && hot.take) {
    return {
      narration: hot.take.narration,
      sfx: 'pickup',
      endGame: true,
    };
  }

  if (hot.take) {
    return {
      narration: hot.take.narration,
      addItem: hot.take.itemId,
      sfx: 'pickup',
    };
  }

  return { narration: pickRandom(VERB_FAILS.take) };
}

function resolveGaze(
  id: string | undefined,
  kind: 'item' | 'hotspot' | undefined,
  state: GameState,
): ActionResult {
  if (state.activeDog !== 'tessa') return tessaOnly();
  if (!id) return { narration: 'Tessa blickt majestätisch ins Leere. Das Leere ist sehr beeindruckt.' };
  if (kind === 'item') {
    const it = findItem(id);
    return {
      narration: `Tessa würdigt ${it?.name ?? 'es'} mit einem Blick, der mehr sagt als die Sache verdient.`,
      sfx: 'click',
    };
  }
  const hot = findHotspot(id);
  if (!hot) return { narration: pickRandom(VERB_FAILS.gaze) };
  return {
    narration: hot.gaze ?? `Tessa blickt majestätisch auf ${hot.name}. Die Welt fühlt sich kurz gesehen.`,
    sfx: 'click',
  };
}

function resolveJudge(
  id: string | undefined,
  kind: 'item' | 'hotspot' | undefined,
  state: GameState,
): ActionResult {
  if (state.activeDog !== 'fufu') return fufuOnly();
  if (!id) return { narration: 'Fufu urteilt. Über alles. Stets.' };
  if (kind === 'item') {
    const it = findItem(id);
    return {
      narration: `Fufu urteilt: ${it?.name ?? 'das hier'} ist mittelmäßig. Höchstens.`,
      sfx: 'click',
    };
  }
  const hot = findHotspot(id);
  if (!hot) return { narration: pickRandom(VERB_FAILS.judge) };
  return {
    narration: hot.judge ?? `Fufu urteilt über ${hot.name}. Das Urteil ist trocken.`,
    sfx: 'click',
  };
}

function resolveUse(
  a: string | undefined,
  aKind: 'item' | 'hotspot' | undefined,
  b: string | undefined,
  bKind: 'item' | 'hotspot' | undefined,
  state: GameState,
): ActionResult {
  if (!a || !b) return { narration: pickRandom(VERB_FAILS.use) };
  const combo = findCombo(a, b);
  if (combo) {
    if (combo.requiresDog && combo.requiresDog !== state.activeDog) {
      return {
        narration: `Diese Aktion bleibt ${
          combo.requiresDog === 'fufu' ? 'Fufu' : 'Tessa'
        } vorbehalten.`,
        sfx: 'fail',
      };
    }
    const eff = combo.effect ?? {};
    const result: ActionResult = {
      narration: combo.result,
      sfx: eff.startDuel ? 'hit' : 'success',
    };
    if (eff.removeItems) result.removeItems = eff.removeItems;
    if (eff.addItems) result.addItems = eff.addItems;
    if (eff.achievement) result.achievement = eff.achievement;
    if (eff.toast) result.toast = eff.toast;
    if (eff.glitter) result.glitter = true;
    if (eff.startDuel) result.startDuel = eff.startDuel;
    if (eff.startDialog) result.startDialog = eff.startDialog;
    if (eff.questAdvance) result.questAdvance = eff.questAdvance;
    if (eff.setFlag) result.setFlag = eff.setFlag;
    if (eff.endGame) result.endGame = true;

    if (a === 'tessa-fell' && b === 'wiese') {
      const newCount = state.fellWieseCount + 1;
      const fluffNext = Math.min(100, state.fluffLevel + 30);
      result.setFlag = {
        ...(result.setFlag ?? {}),
        fellWieseCount: newCount,
        fluffLevel: fluffNext,
      };
      if (newCount >= 3) {
        result.glitter = true;
        if (!state.achievementsUnlocked.includes('flauschlevel-bedenklich')) {
          result.achievement = 'flauschlevel-bedenklich';
        }
        result.narration =
          combo.result +
          ' Die Wiese hat ihre Würde verloren und sich dafür entschieden, glücklich zu sein.';
      }
    }

    return result;
  }

  const itA = findItem(a);
  const itB = findItem(b);
  const hotA = findHotspot(a);
  const hotB = findHotspot(b);
  const nameA = itA?.name ?? hotA?.name ?? a;
  const nameB = itB?.name ?? hotB?.name ?? b;

  const newUseless = state.uselessCombos + 1;
  const result: ActionResult = {
    narration: pickRandom(UNFITTING_DEFAULTS),
    sfx: 'fail',
    setFlag: { uselessCombos: newUseless },
  };
  if (
    newUseless >= 10 &&
    !state.achievementsUnlocked.includes('scumm-denker')
  ) {
    result.achievement = 'scumm-denker';
  }
  return result;
}

export function actionSentence(
  verb: Verb | null,
  primary: string | undefined,
  secondary: string | undefined,
): string {
  if (!verb) return 'Geh hin und schnüffel.';
  const verbLabel = {
    look: 'Schau an',
    take: 'Nimm',
    use: 'Benutze',
    talk: 'Rede mit',
    sniff: 'Schnüffle an',
    bark: 'Bellen',
    combine: 'Kombiniere',
    gaze: 'Maj. Blicken',
    judge: 'Urteilen',
  }[verb];
  const nameOf = (id: string) => {
    const it = findItem(id);
    if (it) return it.name;
    const hot = findHotspot(id);
    if (hot) return hot.name;
    return id;
  };
  if (!primary) return verbLabel + '...';
  if (verb === 'use' || verb === 'combine') {
    if (!secondary) return `${verbLabel} ${nameOf(primary)} mit...`;
    return `${verbLabel} ${nameOf(primary)} mit ${nameOf(secondary)}`;
  }
  return `${verbLabel} ${nameOf(primary)}`;
}

export function checkQuestProgress(state: GameState): Partial<GameState> | null {
  if (
    state.questStage === 2 &&
    state.passantTalkedRight &&
    state.taubeDistracted &&
    state.normalDuelWon &&
    state.stockSockeCombined &&
    !state.röchelieuActive
  ) {
    return {
      questStage: 3,
      röchelieuActive: true,
      narration:
        'Das Tor öffnet sich knarrend. Durch das Tor humpelt eine Silhouette: Röchelieu, der heisere Mops. Khrrr.',
      narrationSpeaker: 'narrator',
      currentRandomEvent: {
        id: 'röchelieu-arrives',
        startedAt: Date.now(),
        ttl: 999999,
        hotspotId: 'röchelieu',
      },
    };
  }
  return null;
}

export function fufuFlauschComment(): string {
  return FUFU_FLAUSCH_COMMENT;
}

export function applyResult(state: GameState, r: ActionResult): GameState {
  let next: GameState = { ...state };
  if (r.setFlag) next = { ...next, ...r.setFlag };
  if (r.addItem && !next.inventory.includes(r.addItem)) {
    next = { ...next, inventory: [...next.inventory, r.addItem] };
  }
  if (r.addItems) {
    for (const it of r.addItems) {
      if (!next.inventory.includes(it)) {
        next = { ...next, inventory: [...next.inventory, it] };
      }
    }
  }
  if (r.removeItem) {
    next = { ...next, inventory: next.inventory.filter((i) => i !== r.removeItem) };
  }
  if (r.removeItems) {
    next = {
      ...next,
      inventory: next.inventory.filter((i) => !r.removeItems!.includes(i)),
    };
  }
  if (r.questAdvance) {
    next = { ...next, questStage: next.questStage + r.questAdvance };
  }
  if (r.achievement && !next.achievementsUnlocked.includes(r.achievement)) {
    next = {
      ...next,
      achievementsUnlocked: [...next.achievementsUnlocked, r.achievement],
      toast: {
        id: Date.now() + Math.random(),
        text: ACHIEVEMENT_LABELS[r.achievement] ?? r.achievement,
      },
    };
  } else if (r.toast) {
    next = {
      ...next,
      toast: { id: Date.now() + Math.random(), text: r.toast },
    };
  }
  if (r.narration) {
    next = { ...next, narration: r.narration, narrationSpeaker: 'narrator' };
  }
  if (r.endGame) {
    next = { ...next, gameEnded: true };
  }
  return next;
}
