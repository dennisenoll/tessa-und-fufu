import {
  ActionResult,
  BellDuelPair,
  BellDuelState,
  ComboDef,
  GameState,
  Hotspot,
  InventoryItem,
  PendingAction,
  TargetKind,
  Verb,
} from './types';
import {
  ACHIEVEMENT_LABELS,
  COMBOS,
  DOG_DESCRIPTIONS,
  DOG_SELF_REFUSAL,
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
import { createWorldState, findWorldHotspot, resolveWorldAction, travelTo } from './world/world';
import { DACKEL_DUEL, GATE_DUEL, MILA_DUEL } from './world/duels';

export function createInitialState(): GameState {
  return {
    world: createWorldState(),
    activeDog: 'tessa',
    inventory: [...STARTING_INVENTORY],
    selectedVerb: null,
    pending: null,
    actionLine: 'Geh hin und schnüffel.',
    narration:
      'Irgendwo in der Aue wartet ein legendärer Knochen. Davor: eine Wiese ohne Flausch. Tessa hält das für einen Missstand. Fufu denkt, Tessa sei die zuständige Behörde.',
    narrationSpeaker: 'narrator',
    questStage: 0,
    passantTalkedRight: false,
    taubeDistracted: false,
    normalDuelWon: false,
    stockSockeCombined: false,
    röchelieuActive: false,
    röchelieuPending: false,
    röchelieuDefeated: false,
    knochenVisible: false,
    gateOpen: false,
    gameEnded: false,
    fluffLevel: 0,
    fellWieseCount: 0,
    pfützeSniffCount: 0,
    sniffedObjects: [],
    peedOnObjects: [],
    peeCount: 0,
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
    tessaGazedFufuAt: null,
    fufuJudgedTessaAt: null,
    tessaSniffedFufu: false,
    fufuSniffedTessa: false,
    startTime: Date.now(),
    showCredits: false,
  };
}

export function findHotspot(id: string | undefined): Hotspot | undefined {
  if (!id) return undefined;
  return (
    HOTSPOTS.find((h) => h.id === id) ?? DYNAMIC_HOTSPOTS[id] ?? findWorldHotspot(id)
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
    pairs = [...GATE_DUEL];
    opponentName = 'Röchelieu, der heisere Mops';
  } else if (opponent === 'dackel') {
    pairs = [...DACKEL_DUEL];
    opponentName = 'Dackel';
  } else {
    pairs = [...MILA_DUEL];
    opponentName = 'Mila, Karims Schäferhündin';
  }

  const first = pairs[0];
  const options = duelOptions(first);
  const correctIndex = options.indexOf(first.correctCounter);

  return {
    opponent,
    opponentName,
    pairs,
    currentIndex: 0,
    playerDignity: 2,
    opponentDignity: 2,
    options,
    correctIndex,
    drawIndex: options.indexOf(first.neutralCounter!),
    roundsWon: 0,
    roundsLost: 0,
    roundsPlayed: 0,
    lastOutcome: null,
    perfect: true,
    finished: null,
  };
}

function duelOptions(pair: BellDuelPair): string[] {
  return shuffle([pair.correctCounter, pair.neutralCounter ?? 'Wir belassen es höflich bei dieser Feststellung.', pair.weakCounter ?? 'Ich nehme alles zurück.', pair.absurdCounter ?? 'Ich bin ein diplomatischer Blumenkohl.']);
}

export function answerDuel(
  state: GameState,
  optionIndex: number,
): { newDuel: BellDuelState; correct: boolean } {
  if (!state.duel) throw new Error('No duel active');
  if (state.duel.finished || !Number.isInteger(optionIndex) || optionIndex < 0 || optionIndex >= state.duel.options.length) {
    return { newDuel: state.duel, correct: false };
  }
  const duel = { ...state.duel };
  const correct = optionIndex === duel.correctIndex;
  const draw = optionIndex === duel.drawIndex;
  duel.roundsPlayed += 1;
  duel.lastOutcome = correct ? 'win' : draw ? 'draw' : 'lose';

  if (correct) {
    duel.opponentDignity -= 1;
    duel.roundsWon += 1;
  } else if (!draw) {
    duel.playerDignity -= 1;
    duel.roundsLost += 1;
    duel.perfect = false;
  }
  if (draw) duel.perfect = false;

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

  if (duel.roundsPlayed >= 3) {
    duel.finished = 'draw';
    duel.closingLine = 'Drei Runden. Niemand hat zwei gewonnen. Die Würde bleibt vorerst unentschieden — ein neues Wortgefecht ist jederzeit möglich.';
    return { newDuel: duel, correct };
  }

  duel.currentIndex += 1;
  const next = duel.pairs[duel.currentIndex];
  duel.options = duelOptions(next);
  duel.correctIndex = duel.options.indexOf(next.correctCounter);
  duel.drawIndex = duel.options.indexOf(next.neutralCounter!);

  return { newDuel: duel, correct };
}

function tessaOnly(): ActionResult {
  return {
    narration:
      'Nur Tessa beherrscht den majestätischen Blick. Wechsle die Hundepersönlichkeit.',
  };
}

/** Commit rewards only when the player dismisses the result, so the gate
 * opens on the visible stage rather than behind the duel overlay. */
export function settleDuel(state: GameState): GameState {
  const duel = state.duel;
  if (!duel?.finished) return state;
  let next: GameState = { ...state, duel: null, nextRandomEventAt: Date.now() + 15000 };
  if (duel.finished === 'win') {
    const achievements = [...next.achievementsUnlocked];
    if (duel.perfect && !achievements.includes('würde-verteidigt')) achievements.push('würde-verteidigt');
    next = { ...next, bellDuelsWon: next.bellDuelsWon + 1 };
    if (duel.opponent === 'röchelieu') {
      for (const id of ['röchelieu-überröchelt', 'tor-zur-welt']) if (!achievements.includes(id)) achievements.push(id);
      next = { ...next, röchelieuDefeated: true, röchelieuActive: false, röchelieuPending: false,
        gateOpen: true, knochenVisible: false, questStage: 4, currentRandomEvent: null,
        inventory: [...new Set([...next.inventory, 'mopsorden'])],
        narration: '„Khrrr… Ihr dürft passieren.“ Das Tor schwingt auf. Der Weg führt zur monumentalen Eiche. Fufu denkt: „Für einen Türsteher ziemlich gesprächig.“',
        narrationSpeaker: 'narrator',
        toast: { id: Date.now(), text: ACHIEVEMENT_LABELS['röchelieu-überröchelt'] } };
    } else {
      next = { ...next, normalDuelWon: duel.opponent === 'normal' ? true : next.normalDuelWon, currentRandomEvent: null,
        narration: duel.opponent === 'normal' ? 'Mila tritt beiseite. Karim: „Das war jetzt aber sehr formal.“ Fufu denkt: „Immerhin gab es kein Formular.“' : 'Der Dackel zieht sich einen würdevollen Zentimeter zurück. Seine Halterin nennt das bereits einen Spaziergang.', narrationSpeaker: 'narrator',
        toast: duel.perfect ? { id: Date.now(), text: ACHIEVEMENT_LABELS['würde-verteidigt'] } : next.toast };
    }
    next = { ...next, achievementsUnlocked: achievements };
  }
  return { ...next, ...checkQuestProgress(next) };
}

function fufuOnly(): ActionResult {
  return {
    narration: 'Nur Fufu urteilt. Wechsle die Hundepersönlichkeit.',
  };
}

const SYMBIOSE_WINDOW_MS = 30000;

function resolveDog(
  verb: Verb,
  target: 'tessa' | 'fufu',
  state: GameState,
): ActionResult {
  if (target === state.activeDog) {
    return {
      narration: DOG_SELF_REFUSAL[verb] ?? 'Du machst das nicht an dir selbst.',
      sfx: 'click',
    };
  }

  const desc = DOG_DESCRIPTIONS[target];

  if (verb === 'look') {
    return { narration: desc.look, sfx: 'click' };
  }

  if (verb === 'sniff') {
    const result: ActionResult = { narration: desc.sniff, sfx: 'click' };
    const now = Date.now();
    if (target === 'fufu' && state.activeDog === 'tessa' && !state.tessaSniffedFufu) {
      result.setFlag = { tessaSniffedFufu: true };
    } else if (target === 'tessa' && state.activeDog === 'fufu' && !state.fufuSniffedTessa) {
      result.setFlag = { fufuSniffedTessa: true };
    }
    const willSniffedTessa = target === 'tessa' ? true : state.fufuSniffedTessa;
    const willSniffedFufu = target === 'fufu' ? true : state.tessaSniffedFufu;
    if (
      willSniffedTessa &&
      willSniffedFufu &&
      !state.achievementsUnlocked.includes('gegenseitiges-vertrauen')
    ) {
      result.achievement = 'gegenseitiges-vertrauen';
    }
    void now;
    return result;
  }

  if (verb === 'bark') {
    const sfx = state.activeDog === 'tessa' ? 'bark-tessa' : 'bark-fufu';
    return { narration: desc.bark, sfx };
  }

  if (verb === 'talk') {
    return { narration: desc.talk, sfx: 'click' };
  }

  if (verb === 'gaze') {
    if (state.activeDog === 'fufu') return { narration: 'Fufu schaut Tessa lange an. Ihr Gedanke: „Du weißt schon, dass wir auch ohne akustischen Begleitschutz sehr beeindruckend sind.“', sfx: 'click' };
    if (state.activeDog !== 'tessa') return tessaOnly();
    if (target !== 'fufu') return { narration: desc.gaze ?? '', sfx: 'click' };
    const result: ActionResult = {
      narration: desc.gaze ?? '',
      sfx: 'click',
      setFlag: { tessaGazedFufuAt: Date.now() },
    };
    if (
      state.fufuJudgedTessaAt !== null &&
      Date.now() - state.fufuJudgedTessaAt <= SYMBIOSE_WINDOW_MS &&
      !state.achievementsUnlocked.includes('symbiose')
    ) {
      result.achievement = 'symbiose';
    }
    return result;
  }

  if (verb === 'judge') {
    if (state.activeDog !== 'fufu') return fufuOnly();
    if (target !== 'tessa') return { narration: desc.judge ?? '', sfx: 'click' };
    const result: ActionResult = {
      narration: desc.judge ?? '',
      sfx: 'click',
      setFlag: { fufuJudgedTessaAt: Date.now() },
    };
    if (
      state.tessaGazedFufuAt !== null &&
      Date.now() - state.tessaGazedFufuAt <= SYMBIOSE_WINDOW_MS &&
      !state.achievementsUnlocked.includes('symbiose')
    ) {
      result.achievement = 'symbiose';
    }
    return result;
  }

  if (verb === 'take') {
    return {
      narration: target === 'tessa'
        ? 'Du nimmst Tessa nicht. Tessa nimmt dich allenfalls.'
        : 'Fufu nimmt sich selbst nicht ernst genug, um genommen zu werden.',
      sfx: 'click',
    };
  }

  if (verb === 'pee') {
    return {
      narration:
        target === 'tessa'
          ? 'Auf Tessa pinkeln? Selbst Fufu zieht da eine Grenze. Knapp.'
          : 'Auf Fufu pinkeln? Tessa erwägt es kurz. Lässt es dann doch.',
      sfx: 'click',
    };
  }

  return { narration: 'Unklarer Plan. Der andere Hund wartet.', sfx: 'click' };
}

export function resolve(
  action: PendingAction,
  state: GameState,
): ActionResult {
  const { verb, primary, primaryKind, secondary, secondaryKind } = action;
  if (verb === 'bark' && state.activeDog === 'fufu') {
    return { narration: 'Fufu bleibt still. Ihr Blick sagt: „Für die akustische Abteilung ist Tessa zuständig.“', sfx: 'click' };
  }
  const worldResult = resolveWorldAction(action, state);
  if (worldResult) return worldResult;
  if (state.world.scene !== 'parkplatz' && (primaryKind === 'hotspot' || secondaryKind === 'hotspot')) return { narration: 'Dieser Ort liegt in einer anderen Szene. Benutze die Karte oder einen Wegweiser.' };
  if (primary === 'tor' && state.gateOpen && (verb === 'use' || verb === 'take')) {
    const next = travelTo(state, 'eiche');
    return { narration: next.narration ?? '', setFlag: { world: next.world, pending: null, currentRandomEvent: null } };
  }
  if (primaryKind === 'dog' && (primary === 'tessa' || primary === 'fufu')) {
    return resolveDog(verb, primary, state);
  }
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
    case 'pee':
      return resolvePee(primary, primaryKind, state);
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
  kind: TargetKind | undefined,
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

  const dynamic = dynamicLookText(id, state);
  if (dynamic) return dynamic;

  return { narration: hot.look, sfx: 'click' };
}

function dynamicLookText(id: string, state: GameState): ActionResult | null {
  if (id === 'tafel') {
    if (state.questStage === 0) {
      return {
        narration:
          'Verblasste Schrift auf der Info-Tafel. Sinngemäß: „Vor dem Eintritt in den Park muss die Schwellenwiese gewürdigt werden. Erst dann lesen die Hunde weiter."',
        sfx: 'click',
      };
    }
    if (state.questStage === 1) {
      return {
        narration:
          'Verblasste Schrift, dazu drei frisch eingeritzte Zeilen: „Drei Prüfungen vor dem Tor: 1) Würde gegen einen frechen Hund verteidigen. 2) Die Wächterin des Weges bezähmen. 3) Den philosophischen Hybrid zusammensetzen."',
        sfx: 'click',
        questAdvance: 1,
      };
    }
    if (state.questStage === 2) {
      const trustBuilt = state.achievementsUnlocked.includes('gegenseitiges-vertrauen');
      const remaining: string[] = [];
      if (!state.normalDuelWon) {
        remaining.push(
          trustBuilt
            ? 'Würde-Beweis steht aus.'
            : 'Würde-Beweis steht aus. — Erkenne dich selbst.',
        );
      }
      if (!state.taubeDistracted) remaining.push('Wächterin nicht bezähmt.');
      if (!state.stockSockeCombined) remaining.push('Hybrid nicht zusammengesetzt.');
      const status = remaining.length === 0
        ? 'Drei Prüfungen bestanden. Etwas naht.'
        : remaining.join(' ');
      return {
        narration: 'Die drei eingeritzten Zeilen sind noch da. Daneben in kleiner Schrift: „' + status + '"',
        sfx: 'click',
      };
    }
    if (state.questStage === 3) {
      return {
        narration:
          'Drei Prüfungen bestanden. Daneben frisch dazu geschrieben: „Der letzte Hüter wartet."',
        sfx: 'click',
      };
    }
    return {
      narration: 'Verblasste Schrift, neu darüber: „Das Tor steht offen. Möget ihr nie heiser werden."',
      sfx: 'click',
    };
  }

  if (id === 'schild') {
    if (state.questStage === 0) {
      return {
        narration:
          'Hier steht: „Hunde dürfen hier nur philosophisch bellen. Und nur auf wirklich flauschigem Boden."',
        sfx: 'click',
      };
    }
    if (state.questStage >= 4) {
      return {
        narration:
          'Hier steht: „Ein Schild ist ein Schweigen, das laut tut. Heute schweigt es zustimmend — das Tor steht offen."',
        sfx: 'click',
      };
    }
    return {
      narration:
        'Hier steht: „Ein Schild kennt seinen Platz. Die Tafel am linken Pfeiler kennt das deine. Wer die Schwelle sucht, sucht zuerst die Schrift, die sie gemeint hat."',
      sfx: 'click',
    };
  }

  if (id === 'tor') {
    if (state.gateOpen) {
      return {
        narration:
          'Das Tor steht offen. Benutze den Wegweiser zur monumentalen Eiche: Die Suche nach dem Knochen beginnt jetzt erst richtig.',
        sfx: 'click',
      };
    }
    if (state.röchelieuActive) {
      return {
        narration:
          'Schmiedeeisen. Geschlossen. Davor blockiert Röchelieu — der letzte Hüter.',
        sfx: 'click',
      };
    }
    return {
      narration:
        'Schmiedeeisen. Ornament. Grenze. Geschlossen. Davor: zwei Pfeiler. Am linken hängt eine Info-Tafel — vielleicht erklärt sie, wie man rein kommt.',
      sfx: 'click',
    };
  }

  return null;
}

function resolveSniff(
  id: string | undefined,
  kind: TargetKind | undefined,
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
  kind: TargetKind | undefined,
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
    if (!state.achievementsUnlocked.includes('gegenseitiges-vertrauen')) {
      return {
        narration:
          'Mila mustert euch ruhig. „Wer einander nicht kennt, kann mich nicht prüfen.“',
        sfx,
      };
    }
    return {
      narration: 'Mila nimmt Tessas Herausforderung an. Karim tritt einen Schritt zur Seite. Fufu beobachtet schweigend.',
      sfx,
      startDuel: 'normal',
    };
  }

  if (id === 'dackel' && !state.duel) {
    if (!state.achievementsUnlocked.includes('gegenseitiges-vertrauen')) {
      return {
        narration:
          'Der Dackel knurrt, hält dann aber inne. „Erst schnüffelt ihr euch ab. Dann redet ihr mit mir."',
        sfx,
      };
    }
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
  kind: TargetKind | undefined,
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
    if (state.activeDog === 'fufu') return { narration: 'Fufu mustert Röchelieu still. Ihr Gedanke ist eindeutig: „Tessa. Der Herr wünscht eine akustische Beschwerde.“', sfx: 'click' };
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
  kind: TargetKind | undefined,
  state: GameState,
): ActionResult {
  if (!id || kind === 'item')
    return { narration: pickRandom(VERB_FAILS.take), sfx: 'click' };
  const hot = findHotspot(id);
  if (!hot) return { narration: pickRandom(VERB_FAILS.take) };

  if (id === 'knochen' && hot.take) {
    return { narration: 'Der legendäre Knochen liegt auf der Schwaneninsel. Hinter dem offenen Tor beginnt euer Weg dorthin.' };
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
  kind: TargetKind | undefined,
  state: GameState,
): ActionResult {
  if (state.activeDog === 'fufu') return {
    narration: id === 'anderer-hund'
      ? 'Fufu mustert Mila schweigend. Mila prüft ihre Aktenlage. Für das anschließende Bell-Duell ist Tessa zuständig.'
      : `Fufu betrachtet ${findItem(id)?.name ?? findHotspot(id)?.name ?? 'die Welt'} mit stiller Würde. Ihr Blick hat keine Rückfragen.`,
    sfx: 'click',
  };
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

const PEE_TARGETS_FOR_UNIVERSAL = [
  'wiese',
  'pfeiler',
  'pfeiler-rechts',
  'laterne',
  'fahrradstaender',
  'müll',
];

function resolvePee(
  id: string | undefined,
  kind: TargetKind | undefined,
  state: GameState,
): ActionResult {
  if (!id) {
    return {
      narration:
        'Du pinkelst ins Leere. Sehr existenzialistisch. Es trifft nichts.',
      sfx: 'click',
    };
  }
  if (kind === 'item') {
    const it = findItem(id);
    return {
      narration: `Auf das eigene Inventar zu pinkeln, wäre ein Affront gegen ${
        it?.name ?? 'das Stück'
      }. Du lässt es.`,
      sfx: 'click',
    };
  }
  const hot = findHotspot(id);
  const text =
    hot?.pee ??
    'Du pinkelst kurz Richtung ' +
      (hot?.name ?? 'dort hin') +
      '. Es passiert nichts Bemerkenswertes.';

  const newCount = state.peeCount + 1;
  const alreadyPeed = state.peedOnObjects.includes(id);
  const newPeedOn = alreadyPeed
    ? state.peedOnObjects
    : [...state.peedOnObjects, id];

  const result: ActionResult = {
    narration: text,
    sfx: 'click',
    setFlag: {
      peeCount: newCount,
      peedOnObjects: newPeedOn,
    },
  };

  if (newCount === 1 && !state.achievementsUnlocked.includes('erstes-pinkeln')) {
    result.achievement = 'erstes-pinkeln';
  } else if (
    newCount >= 5 &&
    !state.achievementsUnlocked.includes('hydraulisch-zuverlässig')
  ) {
    result.achievement = 'hydraulisch-zuverlässig';
  } else {
    const allUniversalsMarked = PEE_TARGETS_FOR_UNIVERSAL.every((target) =>
      newPeedOn.includes(target),
    );
    if (
      allUniversalsMarked &&
      !state.achievementsUnlocked.includes('universalmarker')
    ) {
      result.achievement = 'universalmarker';
    } else if (
      id === 'anderer-hund' &&
      !state.achievementsUnlocked.includes('pinkler-gegen-anderen-hund')
    ) {
      result.achievement = 'pinkler-gegen-anderen-hund';
    }
  }

  return result;
}

function resolveJudge(
  id: string | undefined,
  kind: TargetKind | undefined,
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
  aKind: TargetKind | undefined,
  b: string | undefined,
  bKind: TargetKind | undefined,
  state: GameState,
): ActionResult {
  if (!a || !b) return { narration: pickRandom(VERB_FAILS.use) };
  if ((aKind === 'item' && !state.inventory.includes(a)) || (bKind === 'item' && !state.inventory.includes(b))) {
    return { narration: 'Das liegt nicht mehr im Inventar. Selbst Philosophie braucht Material.' };
  }
  const combo = findCombo(a, b);
  if (combo) {
    if (combo.effect?.startDuel && !state.achievementsUnlocked.includes('gegenseitiges-vertrauen')) {
      return { narration: 'Fufu: „Erst beschnüffeln wir einander. Beide. Dann zerlegen wir fremde Egos.“', sfx: 'click' };
    }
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
    if (eff.startDuel && state.activeDog === 'fufu') {
      result.startDuel = undefined;
      result.narration = 'Fufu denkt: „Das war meine abschließende Einschätzung. Tessa übernimmt den hörbaren Teil.“';
      result.sfx = 'click';
    }
    if (eff.startDialog) result.startDialog = eff.startDialog;
    if (eff.questAdvance) result.questAdvance = eff.questAdvance;
    if (eff.setFlag) result.setFlag = eff.setFlag;
    if (eff.endGame) result.endGame = true;

    if ((a === 'tessa-fell' && b === 'wiese') || (b === 'tessa-fell' && a === 'wiese')) {
      // More fluff is an Easter egg, never another chapter transition.
      result.questAdvance = state.questStage === 0 ? 1 : undefined;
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
    gaze: 'Majestätisch Blicken',
    judge: 'Urteilen',
    pee: 'Pinkele auf',
  }[verb];
  const nameOf = (id: string) => {
    if (id === 'tessa') return 'Tessa';
    if (id === 'fufu') return 'Fufu';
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
  // Hauptpfad: Stage 2 → 3 (Bridge-Phase), wenn alle drei Prüfungen
  // erfüllt sind. Setzt nur röchelieuPending — der eigentliche Spawn von
  // Röchelieu erfolgt erst nach 3s (App.tsx useEffect auf röchelieuPending).
  // Gibt dem Spieler einen Moment, den Übergang zu spüren.
  if (
    state.questStage === 2 &&
    state.taubeDistracted &&
    state.normalDuelWon &&
    state.stockSockeCombined &&
    !state.röchelieuActive &&
    !state.röchelieuPending
  ) {
    return {
      questStage: 3,
      röchelieuPending: true,
      narration:
        'Drei Prüfungen bestanden. Die Wiese hält den Atem an. Etwas naht.',
      narrationSpeaker: 'narrator',
    };
  }

  // Self-Repair: questStage steht auf 3, aber weder röchelieuActive noch
  // röchelieuPending — der Spawn wurde verschluckt (State-Desync nach
  // Reload/Bug) → direkt reaktivieren ohne Bridge.
  if (
    state.questStage === 3 &&
    !state.röchelieuActive &&
    !state.röchelieuPending &&
    !state.röchelieuDefeated
  ) {
    return {
      röchelieuActive: true,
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
