import type { ActionResult, GameState, Hotspot, PendingAction, Polygon, WorldDialogId, WorldSceneId, WorldState } from '../types';

export interface WorldChoice { id: string; label: string }
export interface WorldExit { id: string; label: string; target: WorldSceneId; locked: boolean; reason?: string }
export interface WorldLocation {
  id: WorldSceneId; title: string; subtitle: string;
  mapPosition: { x: number; y: number };
  hotspots: Hotspot[];
  exits: { target: WorldSceneId; label: string }[];
}

export const WORLD_SCENE_IDS: WorldSceneId[] = ['parkplatz', 'eiche', 'schildkroeten', 'brombeeren', 'kirschgarten', 'bruecke', 'schwaneninsel'];
const hot = (id: string, name: string, x: number, y: number, w: number, h: number, look: string): Hotspot => ({ id, name, x, y, w, h, look });

/** Foot positions traced against the current 1600×900 backgrounds, not geography.
 * Keep the turtle bank diagonal; projecting to y=78 everywhere permits water walking.
 * Parkplatz uses its existing blockedAreas in App in addition to these original floors. */
const WORLD_WALKBOXES: Record<WorldSceneId, Polygon[]> = {
  parkplatz: [
    [{ x: 0, y: 62 }, { x: 100, y: 62 }, { x: 100, y: 100 }, { x: 0, y: 100 }],
    [{ x: 0, y: 38 }, { x: 30, y: 38 }, { x: 30, y: 62 }, { x: 0, y: 62 }],
  ],
  eiche: [[{ x: 1, y: 78 }, { x: 99, y: 82 }, { x: 99, y: 99 }, { x: 1, y: 99 }]],
  schildkroeten: [[{ x: 1, y: 73 }, { x: 77, y: 96 }, { x: 65, y: 99 }, { x: 1, y: 83 }]],
  brombeeren: [[{ x: 1, y: 72 }, { x: 99, y: 91 }, { x: 99, y: 99 }, { x: 1, y: 99 }]],
  kirschgarten: [[{ x: 1, y: 78 }, { x: 99, y: 78 }, { x: 99, y: 96 }, { x: 1, y: 96 }]],
  bruecke: [[{ x: 12, y: 87 }, { x: 88, y: 87 }, { x: 88, y: 99 }, { x: 12, y: 99 }]],
  schwaneninsel: [
    [{ x: 1, y: 80 }, { x: 99, y: 80 }, { x: 99, y: 99 }, { x: 1, y: 99 }],
    [{ x: 35, y: 82 }, { x: 58, y: 65 }, { x: 64, y: 67 }, { x: 50, y: 84 }],
  ],
};

export function getWorldWalkboxes(scene: WorldSceneId): Polygon[] {
  return WORLD_WALKBOXES[scene];
}

/** Map coordinates are a schematic orientation, never a surveyed reconstruction. */
export const WORLD_LOCATIONS: Record<WorldSceneId, WorldLocation> = {
  parkplatz: {
    id: 'parkplatz', title: 'Das Tor zur Aue', subtitle: 'Eine flauschige Angelegenheit', mapPosition: { x: 86, y: 89 },
    hotspots: [
      hot('schieberkasten', 'Vergessener Kurbelkasten', 78, 73, 8, 12, 'Ein rostiger Kasten. „Nur für märchenhafte Wasserstände.“ Tessa findet behördliche Poesie bedenklich.'),
      hot('basti', 'Basti mit Fahrrad', 9, 38, 17, 35, 'Basti schiebt sein Fahrrad an den Rand. „Ach, ihr auch hier? Nur eine Sache …“ Fufu erkennt einen zeitlich unbefristeten Nebensatz.'),
      hot('sunny', 'Sunny', 7, 72, 12, 16, 'Sunny wartet freundlich neben Basti. Dunkles Fell, hellere Partien an den Beinen und bemerkenswerte Geduld mit menschlichen Gesprächen.'),
      hot('morpheus', 'Morpheus mit Gegenstand im Fang', 26, 68, 14, 18, 'Morpheus ist cremefarben und hält seinen Gegenstand fest. Ihr bleibt auf dem freien Teil des Weges und lasst Abstand.'),
    ],
    exits: [{ target: 'eiche', label: 'Durch das Tor zur Eiche' }],
  },
  eiche: {
    id: 'eiche', title: 'Die monumentale Eiche', subtitle: 'Ein Baum mit Zimmern, aber ohne Rezeption', mapPosition: { x: 37, y: 27 },
    hotspots: [
      hot('eichenhoehle', 'Die große Baumhöhle', 37.5, 49, 7.5, 23, 'Ein hohler Stamm ist kein leerer Stamm. Im Holzmulm alter Bäume können spezialisierte Tiere leben. Pfoten bleiben draußen.'),
      hot('eremit', 'Der Eremit und sein Zuhause', 33.5, 62, 4, 7, 'Der Eremit ist ein Käfer, dessen Larven sich im Mulm geeigneter alter Baumhöhlen entwickeln. Der kleine Bewohner verschwindet wieder im Schatten. Beobachten genügt.'),
      hot('geocache', 'Die separate Geocache-Nische', 47, 60, 5, 9, 'Neben der bewohnten Höhle liegt eine klar getrennte Geocache-Nische. Ihr könnt den Zettel lesen, ohne im Lebensraum zu graben.'),
      hot('eichentafel', 'Notiz am Weg', 22, 64, 7, 13, '„Wer etwas finden will, sollte wissen, was er besser nicht anfasst.“ Darunter: drei Wellen, eine Insel und ein sehr amtlich aussehender Knochen.'),
    ],
    exits: [{ target: 'parkplatz', label: 'Zurück zum gelben Tor' }, { target: 'schildkroeten', label: 'Zum Teich und den Schildkröten' }, { target: 'kirschgarten', label: 'Zum Kirschgarten / Baumkreis' }],
  },
  schildkroeten: {
    id: 'schildkroeten', title: 'Die Sonnenphilosophen', subtitle: 'Geduld hat einen Panzer', mapPosition: { x: 62, y: 58 },
    hotspots: [
      hot('schildkroetenfamilie', 'Schildkrötenfamilie auf dem Ast', 27, 38, 20, 18, 'Mehrere Wasserschildkröten teilen sich einen Sonnenplatz. Sie mögen Sonne, Abstand und die Freiheit, einen Satz in Ruhe zu beenden.'),
      hot('wasserzeichen', 'Wasserzeichen am Ufer', 22, 68, 6, 12, 'Eine rätselhafte Wasseruhr: links eine Schneeflocke, rechts eine Kurbel. Fufu: „Endlich ein Verwaltungsakt mit zwei Ausgängen.“'),
      hot('schwanenblick', 'Blick zur Schwaneninsel', 58, 4, 25, 14, 'Die Insel scheint nah. Für trockene Pfoten ist „scheint“ kein tragfähiges Material.'),
    ],
    exits: [{ target: 'eiche', label: 'Zur monumentalen Eiche' }, { target: 'brombeeren', label: 'Am Ufer zu den Brombeeren' }, { target: 'bruecke', label: 'Zum südlichen Brückenanfang' }],
  },
  brombeeren: {
    id: 'brombeeren', title: 'Fufus Brombeer-Republik', subtitle: 'Ein Gespräch, aus dem man herausfinden muss', mapPosition: { x: 77, y: 59 },
    hotspots: [
      hot('brombeerbusch', 'Der Brombeerbusch', 56, 36, 40, 47, 'Ein Busch voller Gründe, jede andere Priorität neu zu bewerten. Fufu beschleunigt. Würde ist offenbar kein Tempolimit.'),
      hot('teleskopmensch', 'Der Teleskop-Armaffe', 52, 46, 11, 39, 'Ein Mensch mit zwei langen Armen. Fufu betrachtet ihn als ausfahrbare Pflückhilfe mit gelegentlichem Redebedarf.'),
      hot('basti', 'Basti mit Fahrrad', 13, 42, 18, 34, 'Basti lehnt am Fahrrad. „Nur ganz kurz …“ Der Satz entfaltet bereits einen zweiten Nachmittag.'),
      hot('sunny', 'Sunny', 12, 68, 12, 15, 'Sunny, Bastis freundliche Hündin: dunkles Fell mit helleren Partien an den Beinen. Sie wartet gelassen, während Basti seinen Nebensatz gießt.'),
      hot('morpheus', 'Morpheus mit Gegenstand im Fang', 32, 70, 15, 16, 'Morpheus ist cremefarben und hält einen Gegenstand im Fang. Fufu hält Abstand. Hier wird nichts weggenommen und niemand zum Duell aufgefordert.'),
    ],
    exits: [{ target: 'schildkroeten', label: 'Zurück zu den Schildkröten' }],
  },
  kirschgarten: {
    id: 'kirschgarten', title: 'Kirschgarten · der Baumkreis', subtitle: 'Tessa unten. Waschbär oben. Die Physik bleibt stur.', mapPosition: { x: 62, y: 13 },
    hotspots: [
      hot('waschbaerbaum', 'Baumstamm mit Tessa davor', 58, 2, 12, 73, 'Tessa steht unten am Stamm und bellt nach oben. Sie kann nicht klettern. Der Stamm hat die Debatte vorerst gewonnen.'),
      hot('waschbaer', 'Waschbär auf dem Ast', 72, 14, 10, 17, 'Ein Waschbär sitzt auf einem Ast. Ruhig genug, um in Tessas Augen verdächtig zu sein.'),
      hot('beobachtungsplatz', 'Beobachtungsplatz am Weg', 14.5, 58, 11, 12, 'Hier beobachtest du die Szene mit Abstand. Drei Gedankenfragen helfen beim Einordnen. Beobachten geht vor vorschnellem Handeln.'),
      hot('frieda', 'Frieda', 76, 69, 14, 18, 'Frieda hat schwarzes, welliges Fell und eine weiße Brust. Sie schaut vom Weg herüber und bietet mit einer kleinen Verbeugung eine Spielpause an.'),
    ],
    exits: [{ target: 'eiche', label: 'Seitenpfad für heute verlassen' }],
  },
  bruecke: {
    id: 'bruecke', title: 'Der Weg über das Wasser', subtitle: 'Von Süden nach Norden · Pfoten über dem Wasser', mapPosition: { x: 45, y: 82 },
    hotspots: [hot('brueckenanfang', 'Südlicher Brückenanfang', 38, 73, 27, 12, 'Aus Richtung Siebenbergen führt der schmale Weg nordwärts zur Schwaneninsel. Ein paar Lücken verlangen nach entschlossenen Pfoten.')],
    exits: [{ target: 'schildkroeten', label: 'Zurück ans sichere Ufer' }, { target: 'schwaneninsel', label: 'Zur Schwaneninsel' }],
  },
  schwaneninsel: {
    id: 'schwaneninsel', title: 'Die Schwaneninsel', subtitle: 'Der letzte Meter gehört der Freundschaft', mapPosition: { x: 45, y: 65 },
    hotspots: [
      hot('tempel', 'Der Tempel', 55.5, 16, 24, 50, 'Ein ruhiger Ort nach erstaunlich vielen Worten. Tessa: „Ist der Knochen hier?“ Fufu denkt: „Sie hat einen unzerstörbaren roten Faden.“'),
      hot('inselversteck', 'Eine Nische am Tempel', 63.5, 60, 3, 5, 'Hier liegt nichts im Weg. Vielleicht liegt gerade deshalb etwas darin.'),
      hot('inselknochen', 'Der legendäre Knochen der Aue', 63, 60, 4, 5, 'Ein Knochen, zwei Hunde und kein sinnvoller Grund, darüber zu streiten.'),
    ],
    exits: [{ target: 'bruecke', label: 'Zurück über den Spielweg' }],
  },
};

export function createWorldState(): WorldState {
  return { scene: 'parkplatz', visited: ['parkplatz'], flags: {}, journal: ['Hinter dem gelben Tor beginnt die Suche nach dem legendären Knochen der Aue.'], weather: 'klar', dialog: null };
}

function patchWorld(state: GameState, flags: Record<string, boolean> = {}, journal?: string, extra: Partial<WorldState> = {}): WorldState {
  return { ...state.world, ...extra, flags: { ...state.world.flags, ...flags }, journal: journal && !state.world.journal.includes(journal) ? [...state.world.journal, journal] : state.world.journal };
}
function say(state: GameState, narration: string, flags: Record<string, boolean> = {}, journal?: string, extra: Partial<WorldState> = {}): GameState {
  return { ...state, world: patchWorld(state, flags, journal, extra), narration, narrationSpeaker: 'narrator', pending: null, actionLine: '', nextRandomEventAt: Date.now() + 15000 };
}
function result(state: GameState, narration: string, flags: Record<string, boolean> = {}, journal?: string, extra: Partial<WorldState> = {}): ActionResult {
  return { narration, sfx: 'click', setFlag: { world: patchWorld(state, flags, journal, extra) } };
}

export function getWorldExits(state: GameState): WorldExit[] {
  const f = state.world.flags;
  return WORLD_LOCATIONS[state.world.scene].exits.map((exit) => {
    let reason: string | undefined;
    if (state.world.scene === 'parkplatz' && !state.gateOpen) reason = 'Erst die Prüfungen am Tor abschließen.';
    if (exit.target === 'brombeeren' && !f.turtlesMet) reason = 'Die Schildkröten auf dem Ast haben euch noch nicht begrüßt.';
    if (state.world.scene === 'brombeeren' && !f.bastiEvaded) reason = 'Basti holt zum nächsten Nebensatz aus. Fufus Brombeer-Ausrede könnte helfen.';
    if (exit.target === 'bruecke' && !f.crossingReady) reason = 'Die Schildkröten kennen einen märchenhaften Weg über das Wasser.';
    if (exit.target === 'schwaneninsel' && !f.bridgeCompleted) reason = 'Zuerst den Brückenabschnitt gemeinsam überqueren.';
    return { id: `exit-${exit.target}`, ...exit, locked: !!reason, reason };
  });
}

export function travelTo(state: GameState, target: WorldSceneId): GameState {
  const exit = getWorldExits(state).find((e) => e.target === target);
  if (!exit || exit.locked || state.duel || state.gameEnded) return exit?.reason ? say(state, exit.reason) : state;
  const first = !state.world.visited.includes(target);
  let world = patchWorld(state, {}, first ? `Besucht: ${WORLD_LOCATIONS[target].title}.` : undefined, {
    scene: target, visited: [...new Set([...state.world.visited, target])], dialog: null,
  });
  let narration = WORLD_LOCATIONS[target].subtitle;
  if (target === 'eiche') narration = 'Die Eiche hat mehr Zimmer als mancher Altbau. Fufu denkt: „Und niemand hat Klingelschilder angebracht.“';
  if (target === 'schildkroeten') narration = world.flags.turtlesMet ? 'Die Schildkröten haben ihren Satz noch nicht beendet. Offenbar wart ihr nur kurz weg.' : 'Auf einem Ast liegt eine kleine Familie in der Sonne. „Ihr habt es eilig“, sagt die älteste Schildkröte. „Das erkennt man am Ziel.“';
  if (target === 'brombeeren') { world = { ...world, flags: { ...world.flags, fufuBerryFocus: true } }; narration = 'Fufu sieht Brombeeren. Aus der Grande Dame wird ein zielstrebiger Pfeil. Basti hebt schon die Hand: „Ach, wo ich euch gerade treffe …“'; }
  if (target === 'kirschgarten') {
    world = { ...world, weather: world.flags.crossingReady ? world.weather : 'daemmerung', flags: { ...world.flags, raccoonSeen: true, tessaAtTrunk: true } };
    narration = 'Knack. Ein Schatten auf einem Ast. Tessa startet, stoppt am Stamm und bellt nach oben. Der Waschbär schaut herunter: offensichtlich ohne Termine.';
  }
  if (target === 'bruecke') narration = world.weather === 'frost' ? 'Eine magische Eisstraße schimmert über dem Wasser. Der Weg führt von Süden nach Norden. Bleibt auf den hellen Platten.' : 'Die Wasseruhr lässt den Teich wie einen Vorhang zurückweichen. Ein altertümlicher Weg wird sichtbar: von Süden nach Norden. Fufu denkt: „Eine Abkürzung mit erstaunlich viel Vorgeschichte.“';
  if (target === 'schwaneninsel') narration = 'Am Tempel wird es still. Tessa schnüffelt. Fufu lässt die Stille freundlicherweise bestehen.';
  return { ...state, world, selectedVerb: null, pending: null, actionLine: '', narration, narrationSpeaker: 'narrator', currentRandomEvent: null, passantDialogOpen: false, nextRandomEventAt: Date.now() + 15000 };
}

export function getWorldHotspots(state: GameState): Hotspot[] {
  return WORLD_LOCATIONS[state.world.scene].hotspots.filter((h) => {
    if (h.id === 'inselknochen') return state.world.flags.boneLocated;
    if (state.world.scene === 'parkplatz' && ['basti', 'sunny', 'morpheus'].includes(h.id)) {
      return state.normalDuelWon && !state.röchelieuActive && !state.röchelieuPending && !state.duel && !state.world.flags.gateBastiEvaded;
    }
    return true;
  });
}
export function findWorldHotspot(id: string): Hotspot | undefined {
  return WORLD_SCENE_IDS.flatMap((scene) => WORLD_LOCATIONS[scene].hotspots).find((h) => h.id === id);
}

export const RACCOON_QUESTIONS = [
  { id: 'appetenz', question: 'Was beschreibt Jagd-Appetenz?', choices: [
    { id: 'appetenz-richtig', label: 'Bereitschaft und Suchverhalten: der Hund richtet sich auf mögliche Beute aus.' },
    { id: 'appetenz-falsch-1', label: 'Absichtlichen Ungehorsam, um Menschen zu ärgern.' },
    { id: 'appetenz-falsch-2', label: 'Ein festes Zeitfenster, das bei jedem Hund gleich lang ist.' },
  ], feedback: 'Appetenz meint die Bereitschaft und das Suchen nach auslösenden Reizen. Das ist keine moralische Entscheidung gegen den Menschen.' },
  { id: 'lernen', question: 'Was kann klassische Konditionierung hier erklären?', choices: [
    { id: 'lernen-richtig', label: 'Wiederholt gemeinsam auftretende Reize können gelernte Erwartungen und Reaktionen auslösen.' },
    { id: 'lernen-falsch-1', label: 'Dass der Hund zuerst einen gesprochenen Befehl verstehen muss.' },
    { id: 'lernen-falsch-2', label: 'Dass jede sichtbare Reaktion vollständig erlernt sein muss.' },
  ], feedback: 'Gelernte Reizverknüpfungen können Reaktionen beeinflussen. Sie erklären nicht automatisch das gesamte Jagdverhalten.' },
  { id: 'signale', question: 'Was hilft beim Beobachten vor dem Losrennen?', choices: [
    { id: 'signale-richtig', label: 'Blick, Körperausrichtung, Spannung und Bewegung zusammen im jeweiligen Kontext lesen.' },
    { id: 'signale-falsch-1', label: 'Ein einziges Rutensignal als sichere Vorhersage nehmen.' },
    { id: 'signale-falsch-2', label: 'Annehmen, dass ein stiller Hund immer entspannt ist.' },
  ], feedback: 'Körpersignale brauchen Kontext. Eine einzelne Geste ist kein sicherer Schlüssel zu jedem Hund. Was als Nächstes hilft, hängt von der konkreten Situation ab.' },
] as const;

export function getRaccoonQuestion(state: GameState) {
  return RACCOON_QUESTIONS.find((q) => !state.world.flags[`quiz-${q.id}`]) ?? null;
}

export function getWorldChoices(state: GameState): WorldChoice[] {
  const f = state.world.flags;
  switch (state.world.dialog) {
    case 'cache': return [{ id: 'cache-observe', label: 'Zettel in der getrennten Nische lesen und abschreiben.' }, { id: 'close', label: 'Alles an seinem Platz lassen.' }];
    case 'basti': return [
      { id: 'basti-listen', label: '„Und was geschah dann mit dem Fahrradschlauch?“' },
      { id: 'basti-berries', label: 'Fufus Brombeer-Ausrede: „Wir müssen jetzt dringend pflücken.“' },
      ...(f.raccoonSeen ? [{ id: 'basti-raccoon', label: 'Tessas Waschbären-Vorfall: „Den Rest erzählen wir beim nächsten Mal!“' }] : []),
      { id: 'close', label: 'Gespräch kurz unterbrechen.' },
    ];
    case 'mensch': return [{ id: 'pick-berries', label: 'Lange Arme ausfahren. Drei Zauber-Brombeeren pflücken lassen.' }, { id: 'close', label: 'Die Arme zunächst wieder einfahren.' }];
    case 'schildkroeten': return [
      { id: 'turtles-island', label: '„Wie kommen wir zur Schwaneninsel?“' },
      ...(!f.berriesGiven ? [{ id: 'turtles-berries', label: 'Die drei Zauber-Brombeeren anbieten.' }] : []),
      ...(f.berriesGiven && !f.crossingReady ? [{ id: 'turtles-frost', label: 'Fufu: Den märchenhaften Frostweg erdenken.' }, { id: 'turtles-drain', label: 'Tessa: Die rätselhafte Wasseruhr untersuchen.' }] : []),
      ...(f.quizCompleted ? [{ id: 'turtles-bonus', label: 'Vom Waschbären im Kirschgarten erzählen.' }] : []),
      { id: 'close', label: 'Die Sonne weiterarbeiten lassen.' },
    ];
    case 'waschbaer-quiz': {
      const q = getRaccoonQuestion(state);
      return q ? [...q.choices, { id: 'close', label: 'Beobachtung unterbrechen; später weitermachen.' }] : [{ id: 'raccoon-pause', label: 'Beobachtungen notieren und zum Weg zurückkehren.' }];
    }
    case 'tempel': return [{ id: 'temple-together', label: 'Tessa schnüffelt, Fufu behält den Überblick.' }, { id: 'close', label: 'Noch einen Moment die Stille betrachten.' }];
    default: return [];
  }
}

export function chooseWorldDialog(state: GameState, id: string): GameState {
  if (!getWorldChoices(state).some((choice) => choice.id === id)) return state;
  const f = state.world.flags;
  if (id === 'close') return { ...state, world: { ...state.world, dialog: null } };
  if (id === 'cache-observe') {
    if (!f.habitatObserved) return say(state, 'Erst die große Höhle und ihren Bewohner anschauen. Dann lässt sich die getrennte Nische erkennen, ohne im Mulm zu stochern.');
    const next = say(state, 'Ihr schreibt den Zettel ab: „Drei Wellen. Ein Gedanke. Ein leerer Platz für die Sonne.“ Der Cache bleibt vollständig dort. Fufu denkt: „Besitz ist überschätzt. Lesekompetenz nicht.“', { cacheRead: true }, 'Die Eichen-Notiz zeigt drei Wellen, einen Gedanken und einen Sonnenplatz. Bei den Schildkröten nachfragen.', { dialog: null });
    return { ...next, inventory: [...new Set([...next.inventory, 'eichen-notiz'])] };
  }
  if (id === 'basti-listen') return say(state, 'Basti: „Also, bevor ich zu dem Schlauch komme, muss ich kurz erklären, wie ich überhaupt zum Radfahren kam …“ Sunny setzt sich. Sie kennt die Langfassung.', { bastiTalked: true });
  if (id === 'basti-berries') {
    if (state.activeDog !== 'fufu') return say(state, 'Tessa versucht, nach Brombeeren auszusehen. Basti fragt nach. Fufu müsste den glaubwürdigen Abgang übernehmen.');
    if (state.world.scene === 'parkplatz') return say(state, 'Fufu richtet sich entschlossen zum Tor aus. „Wir müssen dringend nach den Brombeeren sehen.“ Basti nickt und hebt schon zum nächsten Satz an. Ihr verabschiedet euch, solange der Satz noch Luft holt. Sunny bleibt gelassen; Morpheus behält seinen Gegenstand.', { gateBastiEvaded: true, morpheusAvoided: true }, 'Basti am Tor freundlich mit Fufus Brombeerplan verabschiedet. Abstand zu Morpheus gehalten.', { dialog: null });
    return say(state, 'Fufu richtet sich auf den Busch aus. Der Mensch versteht: „Wir müssen die Brombeer-Angelegenheit dringend klären.“ Sunny schaut freundlich. Morpheus behält seinen Gegenstand. Ihr lasst beiden Platz.', { bastiEvaded: true, morpheusAvoided: true }, 'Basti freundlich verabschiedet. Morpheus mit Abstand passiert; nichts aus seinem Fang genommen.', { dialog: null });
  }
  if (id === 'basti-raccoon') return say(state, '„Tessa hat noch eine Angelegenheit mit einem Baum.“ Basti holt Luft. Ihr nutzt die einzige Lücke im Satzbau und verabschiedet euch mit Abstand zu den Hunden.', { [state.world.scene === 'parkplatz' ? 'gateBastiEvaded' : 'bastiEvaded']: true, morpheusAvoided: true }, 'Tessas Baumkreis-Vorfall lieferte einen höflichen Ausstieg aus Bastis Gespräch.', { dialog: null });
  if (id === 'pick-berries') {
    if (state.activeDog !== 'fufu') return say(state, 'Tessa blickt den Menschen imposant an. Der fragt, ob sie getragen werden möchte. Fufus Brombeer-Blick wäre präziser.');
    if (f.berriesGiven) return say(state, 'Fufu bekommt ihre wohlverdiente eigene Brombeer-Pause. Die Rätselportion wurde bereits überreicht.', {}, undefined, { dialog: null });
    const next = say(state, 'Der Teleskop-Armaffe pflückt drei märchenhafte Beeren. Zwischen den Zweigen hängt eine kleine Notiz: „Der Knochen ruht auf der Insel. Die Sonnenphilosophen kennen den trockenen Weg.“', { berriesPicked: true, berryClueRead: true }, 'Brombeer-Hinweis: Der Knochen liegt auf der Schwaneninsel. Erst Eichen-Notiz lesen, dann den Schildkröten die drei Zauber-Brombeeren zeigen.', { dialog: null });
    return { ...next, inventory: [...new Set([...next.inventory, 'spiel-brombeeren'])] };
  }
  if (id === 'turtles-island') {
    if (f.crossingReady) return say(state, f.bridgeCompleted ? '„Ihr kennt den Weg bereits. Manchmal ist der Rückblick der langsamere Teil einer Reise.“' : '„Euer Weg ist offen. Geht zum südlichen Brückenanfang und folgt den hellen Platten nordwärts zur Schwaneninsel.“');
    return say(state, f.berriesGiven ? '„Denkt die Notiz der Eiche zu Ende: die Sonne darf aussetzen, oder das Wasser tritt zur Seite. Die Wasseruhr hat einen ausgesprochen poetischen Mechanismus.“' : '„Erst begegnen, dann fragen, dann teilen“, sagt die älteste. „Am Brombeerbusch wartet euer nächster Gedanke. Und ein Gespräch, das länger ist als unser Ast.“', { turtlesMet: true }, 'Zuerst die Schildkröten kennengelernt. Am Brombeerbusch liegt der nächste Hinweis.');
  }
  if (id === 'turtles-berries') {
    if (!state.inventory.includes('spiel-brombeeren')) return say(state, '„Ein Angebot aus leerer Pfote ist sehr philosophisch. Die drei Zauber-Brombeeren fehlen trotzdem.“ Fufu braucht den Menschen am Busch.');
    if (!f.cacheRead) return say(state, '„Eine süße Frage. Aber ohne die Notiz aus der Eiche fehlt uns noch die Grammatik.“ Die Beeren bleiben bei euch.');
    const next = say(state, 'Die Schildkröten nehmen die drei Zauberbeeren an. „Nun können wir über unmögliches Wetter reden.“ Fufu denkt: „Endlich eine brauchbare Gesprächsfolge.“ (Echte Wildtiere bleiben ungefüttert.)', { berriesGiven: true, weatherLearned: true }, 'Die Schildkröten bieten zwei Zauberwege: Frost erdenken oder die Wasseruhr mit einer Kurbel bedienen.');
    return { ...next, inventory: next.inventory.filter((item) => item !== 'spiel-brombeeren') };
  }
  if (id === 'turtles-frost') {
    if (state.activeDog !== 'fufu') return say(state, 'Tessa denkt sehr laut an Winter. Die Schildkröten warten höflich auf Fufus stillen, kühlen Gedanken.');
    return say(state, 'Fufu denkt so kühl, dass der Teich eine magische Eisstraße bekommt. „Gedanken sind hier ausnahmsweise tragfähig“, sagt die Schildkröte. „Nun zum südlichen Brückenanfang.“', { crossingReady: true, frostSolved: true }, 'Magischer Frostweg geöffnet. Am südlichen Brückenanfang beginnt die Überquerung nordwärts zur Schwaneninsel.', { weather: 'frost', dialog: null });
  }
  if (id === 'turtles-drain') return say(state, state.inventory.includes('zauberkurbel') ? '„Die Kurbel passt zur Wasseruhr direkt hier am Ufer. Manche Probleme muss man einfach herumdrehen.“' : '„Am gelben Tor habt ihr einen Kasten übersehen. Holt die Kurbel, kehrt zu uns zurück und benutzt sie mit dem Wasserzeichen.“', { drainLearned: true }, 'Für die zweite Lösung: Kurbelkasten am gelben Tor öffnen; Zauberkurbel am Wasserzeichen bei den Schildkröten benutzen.', { dialog: null });
  if (id === 'turtles-bonus') return say(state, f.crossingReady
    ? '„Ihr habt den Weg bereits gefunden. Behaltet die Beobachtung vom Baum: Ein lauter Wunsch und eine passende Handlung sind nicht immer dasselbe.“ Fufu nickt innerlich.'
    : f.crankTaken ? '„Die Kurbel habt ihr schon. Eure Wasseruhr wartet direkt hier am Ufer.“ Tessa findet diese Form von Gedächtnisprotokoll etwas aufdringlich.'
    : '„Ein Stamm bleibt ein Stamm, auch wenn man ihn anschreit. Und ein Kasten bleibt verschlossen, solange man nur daran vorbeigeht.“ Tessa nimmt das erstaunlich persönlich.', { raccoonBonusHeard: true }, 'Baumkreis-Bonus: Der übersehene Kurbelkasten steht am gelben Tor, die passende Wasseruhr bei den Schildkröten.');
  if (id === 'raccoon-pause') {
    const next = say(state, 'Drei Beobachtungen notiert. Fufu betrachtet Baum, Waschbär und Tessa in dieser Reihenfolge. „Die Reihenfolge ist hier offenbar das eigentliche Problem.“', { retrievalPending: true }, 'Kirschgarten: Drei Wissensfragen gelöst. Den Schildkröten vom Vorfall erzählen; sie haben bestimmt noch einen Gedanken dazu.', { dialog: null });
    return travelTo(next, 'eiche');
  }
  if (id === 'temple-together') return say(state, 'Tessa findet die Spur. Fufu sieht die passende Nische. „Zusammenarbeit“, denkt Fufu, „ist, wenn beide recht haben und niemand eine Sitzung einberuft.“ Ein Knochen schimmert.', { boneLocated: true }, 'Der Knochen liegt in der Tempelnische. Tessa und Fufu haben ihn gemeinsam gefunden.', { dialog: null });
  if (state.world.dialog === 'waschbaer-quiz') {
    const q = getRaccoonQuestion(state);
    if (!q) return state;
    if (id !== `${q.id}-richtig`) return say(state, 'Tessa bellt einmal lauter. Der Waschbär rückt auf seinem Ast ein Stück höher. Kein Schaden, kein Zeitdruck. Lies die Möglichkeiten noch einmal.', { raccoonStartled: true });
    const flags = { [`quiz-${q.id}`]: true, raccoonStartled: false };
    const done = RACCOON_QUESTIONS.every((question) => question.id === q.id || f[`quiz-${question.id}`]);
    return say(state, q.feedback + (done ? ' Drei Beobachtungen gesammelt. Erst verstehen, dann handeln.' : ''), { ...flags, quizCompleted: done }, done ? 'Drei Gedankenfragen im Kirschgarten gelöst; ein zusätzlicher Schildkröten-Hinweis ist verfügbar.' : undefined);
  }
  return state;
}

/** Called only by the bridge UI after its checked finish line. */
export function completeBridge(state: GameState): GameState {
  if (state.world.scene !== 'bruecke' || !state.world.flags.crossingReady) return state;
  const next = say(state, 'Beide Hunde erreichen den nördlichen Ausgang. Die Schwaneninsel wartet.', { bridgeCompleted: true }, 'Den Weg von Süden nach Norden überquert. Schwaneninsel erreicht.');
  return travelTo(next, 'schwaneninsel');
}

export function getWorldObjective(state: GameState): string {
  const f = state.world.flags;
  if (state.gameEnded) return 'Der Knochen ist gefunden. Gemeinsam war der Weg größer als das Ziel.';
  if (!state.gateOpen) return state.questStage < 1 ? 'Tessas Fell mit der Wiese benutzen, dann die Tafel lesen.' : state.questStage < 2 ? 'Die Tafel am Tor lesen.' : state.questStage < 3 ? 'Drei Prüfungen: gegenseitiges Vertrauen und Mila-Duell, Taube ablenken, Stock mit Socke verbinden.' : 'Röchelieu am Tor zum letzten Wortgefecht herausfordern.';
  if (state.world.scene === 'parkplatz' && f.drainLearned && !state.inventory.includes('zauberkurbel')) return 'Die Zauberkurbel aus dem übersehenen Kasten nehmen.';
  if (state.world.scene === 'kirschgarten') return f.quizCompleted ? 'Optional: Beobachtungen notieren oder zum Hauptweg zurückkehren.' : 'Optional: Am Beobachtungsplatz drei Gedankenfragen beantworten.';
  if (!f.turtlesMet) return 'Durch das Tor zur Eiche und dann die Schildkröten am Teich begrüßen.';
  if (!f.berriesPicked) return 'Fufu am Brombeerbusch den Teleskop-Armaffen ansprechen lassen.';
  if (state.world.scene === 'brombeeren' && !f.bastiEvaded) return 'Als Fufu Basti mit der Brombeer-Ausrede freundlich verabschieden.';
  if (!f.cacheRead) return 'An der Eiche die bewohnte Höhle beobachten und die separate Cache-Notiz lesen.';
  if (!f.berriesGiven) return 'Die drei Zauber-Brombeeren den Schildkröten anbieten.';
  if (!f.crossingReady) return f.drainLearned ? 'Kurbel am gelben Tor holen und mit dem Wasserzeichen am Teich benutzen — oder Fufus Frostweg wählen.' : 'Mit den Schildkröten Fufus Frostweg oder Tessas Wasseruhr-Lösung wählen.';
  if (!f.bridgeCompleted) return 'Zum südlichen Brückenanfang gehen und den Weg nordwärts überqueren.';
  if (!f.boneLocated) return 'Am Tempel gemeinsam suchen: Tessa schnüffelt, Fufu behält den Überblick.';
  return 'Den legendären Knochen in der Tempelnische nehmen.';
}

export function resolveWorldAction(action: PendingAction, state: GameState): ActionResult | null {
  const { verb, primary, secondary } = action;
  const f = state.world.flags;
  const ids = [primary, secondary];
  const targetId = ids.find((id) => id && findWorldHotspot(id));
  if (!targetId) return null;
  const hotspot = getWorldHotspots(state).find((h) => h.id === targetId);
  if (!hotspot) return { narration: 'Das ist von hier aus nicht erreichbar. Die Karte zeigt euch die Wege.' };
  if ((action.primaryKind === 'item' && primary && !state.inventory.includes(primary)) || (action.secondaryKind === 'item' && secondary && !state.inventory.includes(secondary))) return { narration: 'Das liegt nicht im Inventar.' };
  if (targetId === 'morpheus') return result(state, 'Morpheus hält seinen Gegenstand fest. Ihr bleibt auf Abstand und geht einen Bogen. Kein Duell, kein Griff ins Maul. Fufu denkt: „Ein kluger Sieg hat manchmal keinen Gegner.“', { morpheusObserved: true });
  if (targetId === 'sunny') return result(state, 'Sunny schaut freundlich herüber und wartet gelassen bei Basti. Tessa erwidert den Gruß. Fufu reserviert ihre Aufmerksamkeit für den Busch.');
  if (targetId === 'frieda') {
    if (verb === 'talk' || verb === 'use' || verb === 'gaze') {
      if (state.activeDog === 'fufu') return result(state, 'Fufu erlaubt sich mit Frieda eine kleine Spielpause am Weg. Zwei Schritte vor, einer zur Seite. Tessa bleibt derweil bei ihrer Angelegenheit mit dem Baum. Fufu denkt: „Es gibt mehr als eine Art, einen Nachmittag zu gestalten.“', { friedaMet: true, friedaPlayed: true }, 'Frieda im Kirschgarten getroffen: schwarzes, welliges Fell, weiße Brust und ein freundliches Spielangebot.');
      return result(state, 'Frieda wartet mit einer kleinen Spielverbeugung am Weg. Tessa kann ihren Blick gerade nicht vom Baum lösen. Fufu könnte die höfliche Vertretung übernehmen.', { friedaMet: true });
    }
    return result(state, hotspot.look!, { friedaMet: true });
  }
  if (verb === 'pee') return result(state, 'Tessa und Fufu wählen dafür eine ungestörte Stelle abseits von Tieren, Verstecken und Sehenswürdigkeiten. Das Rätsel bleibt trocken.');
  if (targetId === 'eichenhoehle' || targetId === 'eremit') {
    if (verb === 'take' || verb === 'use' || verb === 'combine') return result(state, 'Nichts herausnehmen, hineinstecken oder aufgraben. Die Höhle ist ein Lebensraum. Die Geocache-Nische liegt separat daneben.');
    return result(state, hotspot.look!, { habitatObserved: true }, 'Baumhöhlen und Holzmulm sind Lebensraum. Nur beobachten; die separate Geocache-Nische lässt sich ohne Eingriff lesen.');
  }
  if (targetId === 'geocache') return result(state, hotspot.look!, {}, undefined, { dialog: 'cache' });
  if (targetId === 'basti') return result(state, 'Basti: „Nur eine Sache noch. Also eigentlich drei. Wobei die erste eine Vorgeschichte hat.“', { bastiTalked: true }, undefined, { dialog: 'basti' });
  if (targetId === 'teleskopmensch' || targetId === 'brombeerbusch') return result(state, hotspot.look!, {}, undefined, { dialog: 'mensch' });
  if (targetId === 'schildkroetenfamilie') {
    if ((verb === 'use' || verb === 'combine') && ids.includes('spiel-brombeeren')) {
      const next = chooseWorldDialog({ ...state, world: { ...state.world, dialog: 'schildkroeten' } }, 'turtles-berries');
      return { narration: next.narration ?? '', setFlag: { world: next.world, inventory: next.inventory } };
    }
    return result(state, f.turtlesMet ? '„Willkommen zurück. Die Sonne war in der Zwischenzeit außerordentlich produktiv.“' : '„Wir sonnen uns nicht aus Faulheit. Wir haben nur ein anderes Verhältnis zu Eile.“ Die Schildkröten wenden euch langsam die Köpfe zu.', { turtlesMet: true }, 'Die Schildkröten zuerst kennengelernt. Als Nächstes zum Brombeerbusch.', { dialog: 'schildkroeten' });
  }
  if (targetId === 'schieberkasten') {
    if (!f.drainLearned || !['take', 'use'].includes(verb)) return result(state, f.drainLearned ? 'Die Schildkröten meinten diesen Kasten. Die Zauberkurbel darin kann man nehmen.' : hotspot.look!);
    return { ...result(state, 'Im Kasten liegt die Zauberkurbel. Tessa: „Ich wusste, dass ich das beim ersten Mal absichtlich übersehen habe.“', { crankTaken: true }, 'Zauberkurbel geholt. Zurück zu den Schildkröten; mit dem Wasserzeichen benutzen.'), addItem: 'zauberkurbel', sfx: 'pickup' };
  }
  if (targetId === 'wasserzeichen' && ['use', 'combine'].includes(verb) && ids.includes('zauberkurbel')) {
    if (f.crossingReady) return result(state, 'Der Weg zur Insel ist bereits frei. Fufu denkt: „Ein gelöstes Problem muss man nicht zur Sicherheit noch einmal verdrehen.“');
    if (!f.berriesGiven || !f.drainLearned) return result(state, 'Erst müssen die Schildkröten die märchenhafte Wasseruhr erklären.');
    return result(state, 'Die Kurbel dreht die Wasseruhr. Der Teich tritt zur Seite und gibt einen altertümlichen Weg frei. Fufu denkt: „Ausnahmsweise ist weniger Inhalt die Lösung.“', { crossingReady: true, drainSolved: true }, 'Die Wasseruhr gibt den Weg frei. Vom südlichen Brückenanfang nordwärts zur Schwaneninsel.', { weather: 'abgelassen', dialog: null });
  }
  if (['waschbaerbaum', 'waschbaer', 'beobachtungsplatz'].includes(targetId)) return result(state, getRaccoonQuestion(state)?.question ?? 'Drei Beobachtungen gesammelt. Die Schildkröten möchten später bestimmt davon hören.', { tessaAtTrunk: true }, undefined, { dialog: 'waschbaer-quiz' });
  if (targetId === 'tempel' || targetId === 'inselversteck') return result(state, hotspot.look!, {}, undefined, { dialog: 'tempel' });
  if (targetId === 'inselknochen' && verb === 'take') {
    if (!f.bridgeCompleted || !f.boneLocated) return result(state, 'Erst gemeinsam den Weg und die Spur finden.');
    return { ...result(state, 'Tessa nimmt den legendären Knochen der Aue. Fufu setzt sich daneben. Zwei Hunde, ein Fund. Manche Dinge werden größer, wenn man sie teilt.', { adventureCompleted: true }, 'Der legendäre Knochen auf der Schwaneninsel ist gefunden.'), addItem: 'knochen', endGame: true, sfx: 'success' };
  }
  if (verb === 'bark') return result(state, state.activeDog === 'fufu' ? 'Fufu bleibt still. Ihr Blick übernimmt das Gespräch.' : 'Tessa bellt einmal. Das Echo beantragt keine zweite Runde.');
  return result(state, hotspot.look ?? 'Ein Detail der Aue. Fufu betrachtet es sehr gründlich.');
}
