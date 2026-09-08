import { build } from 'esbuild';
import assert from 'node:assert/strict';
import { mkdir } from 'node:fs/promises';
await mkdir('tmp/qa', { recursive: true });
await Promise.all(['engine', 'savegame', 'world/world', 'world/dogMovement', 'walkbox'].map((name) => build({ entryPoints: [`src/${name}.ts`], bundle: true, platform: 'node', format: 'esm', outfile: `tmp/qa/${name.replace('/', '-')}.mjs` })));
const { createInitialState, resolve, applyResult, checkQuestProgress, buildDuel, answerDuel, settleDuel } = await import('../tmp/qa/engine.mjs');
const { travelTo, getWorldChoices, chooseWorldDialog, completeBridge, getWorldExits, getWorldHotspots, getWorldObjective, getWorldWalkboxes, WORLD_LOCATIONS, RACCOON_QUESTIONS } = await import('../tmp/qa/world-world.mjs');
const { isWalkable, findPath } = await import('../tmp/qa/walkbox.mjs');
const { DOG_WALK_SPEED, getEntryRun, getDogAnchorReason } = await import('../tmp/qa/world-dogMovement.mjs');
const { saveGame, loadGame } = await import('../tmp/qa/savegame.mjs');
let checks = 0;
const expect = (actual, expected, description) => { assert.deepEqual(actual, expected, description); checks++; };

// Foot positions and prohibited points are chosen from visual background inspection.
const sceneEntries = {
  eiche: [{ x: 18, y: 89 }, { x: 28, y: 94 }],
  schildkroeten: [{ x: 14, y: 79 }, { x: 24, y: 85 }],
  brombeeren: [{ x: 43, y: 89 }, { x: 35, y: 96 }],
  kirschgarten: [{ x: 21, y: 91 }, { x: 31, y: 91 }],
  bruecke: [{ x: 34, y: 92 }, { x: 24, y: 94 }],
  schwaneninsel: [{ x: 34, y: 88 }, { x: 23, y: 90 }],
};
expect(isWalkable({ x: 60, y: 60 }, getWorldWalkboxes('schildkroeten'), []), false, 'Turtle pond is not a floor');
expect(isWalkable({ x: 95, y: 78 }, getWorldWalkboxes('schildkroeten'), []), false, 'Far right waterline cannot use generic y=78 floor');
expect(isWalkable({ x: 75, y: 79 }, getWorldWalkboxes('brombeeren'), []), false, 'Fufu cannot stand inside the blackberry bush');
expect(isWalkable({ x: 75, y: 92 }, getWorldWalkboxes('brombeeren'), []), true, 'Fufu can focus on berries from the visible path');
expect(isWalkable({ x: 65, y: 91 }, getWorldWalkboxes('kirschgarten'), []), true, 'Tessa reaches the trunk foot without climbing');
expect(isWalkable({ x: 50, y: 79 }, getWorldWalkboxes('kirschgarten'), []), false, 'Foreground bench is not a walkable floor');
expect(isWalkable({ x: 50, y: 60 }, getWorldWalkboxes('bruecke'), []), false, 'Adventure walk does not bypass bridge crossing');
expect(isWalkable({ x: 17, y: 68 }, getWorldWalkboxes('schwaneninsel'), []), false, 'Island water at left is not walkable');
for (const [scene, entries] of Object.entries(sceneEntries)) {
  const boxes = getWorldWalkboxes(scene);
  for (const entry of entries) {
    expect(isWalkable(entry, boxes, []), true, `${scene} entry has solid ground`);
    for (const hotspot of WORLD_LOCATIONS[scene].hotspots) {
      const target = { x: hotspot.x + hotspot.w / 2, y: Math.max(78, hotspot.y + hotspot.h) };
      const path = findPath(entry, target, boxes, []);
      expect(path.length > 0 && isWalkable(path.at(-1), boxes, []), true, `${scene}/${hotspot.id} interaction lands on its floor`);
      const staysDry = path.every((end, i) => i === 0 || Array.from({ length: 9 }, (_, j) => {
        const start = path[i - 1], t = j / 8;
        return isWalkable({ x: start.x + (end.x - start.x) * t, y: start.y + (end.y - start.y) * t }, boxes, []);
      }).every(Boolean));
      expect(staysDry, true, `${scene}/${hotspot.id} path segments stay on the visible floor`);
    }
  }
}
function act(s, verb, primary, primaryKind = 'hotspot', secondary, secondaryKind) {
  const result = resolve({ verb, primary, primaryKind, secondary, secondaryKind }, s);
  let next = applyResult(s, result);
  if (result.startDuel) next = { ...next, duel: buildDuel(result.startDuel) };
  return { ...next, ...checkQuestProgress(next) };
}
function choose(s, id) {
  expect(getWorldChoices(s).some((c) => c.id === id), true, `Choice ${id} is reachable through the UI`);
  return chooseWorldDialog(s, id);
}
function travel(s, target) {
  expect(getWorldExits(s).find((e) => e.target === target)?.locked, false, `Exit to ${target} is unlocked`);
  const next = travelTo(s, target); expect(next.world.scene, target, `Travel arrives at ${target}`); return next;
}
function win(s) {
  while (!s.duel.finished) s = { ...s, duel: answerDuel(s, s.duel.correctIndex).newDuel };
  return settleDuel(s);
}
function openGate(reverse = false, birdFirst = false) {
  let s = createInitialState();
  expect(travelTo(s, 'eiche').world.scene, 'parkplatz', 'Closed gate cannot be bypassed on map');
  const fluff = () => { s = act(s, 'use', reverse ? 'wiese' : 'tessa-fell', reverse ? 'hotspot' : 'item', reverse ? 'tessa-fell' : 'wiese', reverse ? 'item' : 'hotspot'); };
  fluff(); fluff(); fluff();
  expect(s.questStage, 1, 'Repeated fluff does not skip the tablet');
  expect(s.fellWieseCount, 3, 'Both operand orders preserve fluff');
  expect(s.fluffLevel, 90, 'Fluff presentation is retained');
  expect(s.achievementsUnlocked.includes('flauschlevel-bedenklich'), true, 'Fluff achievement is retained');
  s = act(s, 'look', 'tafel'); expect(s.questStage, 2, 'Tablet introduces trials');
  fluff(); expect(s.questStage, 2, 'Repeated fluff never skips trials');
  expect(act(s, 'bark', 'anderer-hund').duel, null, 'Trust needed before challenge');
  expect(act(s, 'use', 'fufu-blick', 'item', 'anderer-hund', 'hotspot').duel, null, 'Inventory shortcut also requires trust');
  s = act(s, 'sniff', 'fufu', 'dog'); s = { ...s, activeDog: 'fufu' }; s = act(s, 'sniff', 'tessa', 'dog');
  expect(s.achievementsUnlocked.includes('gegenseitiges-vertrauen'), true, 'Both dogs build trust');
  expect(act(s, 'bark', 'anderer-hund').duel, null, 'Fufu does not bark or start a bark duel');
  expect(resolve({ verb: 'bark', primary: 'tessa', primaryKind: 'dog' }, s).sfx, 'click', 'Fufu has no barking sound');
  s = { ...s, activeDog: 'tessa' };
  if (birdFirst) s = act(s, 'use', 'stock', 'item', 'taube', 'hotspot');
  s = act(s, 'sniff', 'müll'); s = act(s, 'combine', 'socke', 'item', 'stock', 'item');
  expect(s.stockSockeCombined, true, 'Hybrid is solvable in either order');
  expect(s.inventory.includes('stock'), false, 'Consumed item leaves inventory');
  if (!birdFirst) {
    expect(act(s, 'use', 'stock', 'item', 'taube', 'hotspot').taubeDistracted, false, 'Consumed stick cannot be reused');
    for (let i = 0; i < 3; i++) s = act(s, 'bark', 'taube');
  }
  s = act(s, 'bark', 'anderer-hund'); expect(s.duel.opponentName, 'Mila, Karims Schäferhündin', 'Normal duel is Mila');
  s = win(s); expect(s.questStage, 3, 'All three trials complete');
  expect(s.röchelieuPending, true, 'Boss keeps entrance beat');
  expect(act(s, 'take', 'knochen').gameEnded, false, 'No premature bone');
  s = { ...s, röchelieuPending: false, röchelieuActive: true };
  s = act(s, 'bark', 'röchelieu');
  while (!s.duel.finished) s = { ...s, duel: answerDuel(s, s.duel.correctIndex).newDuel };
  expect(s.gateOpen, false, 'Gate reward waits for closing the dialog');
  s = settleDuel(s);
  expect(s.gateOpen, true, 'Gate opens'); expect(s.knochenVisible, false, 'Gate no longer reveals final bone');
  expect(act(s, 'take', 'knochen').gameEnded, false, 'Legacy bone hotspot cannot finish expanded game');
  expect(settleDuel(s).bellDuelsWon, 2, 'Reward commits only once');
  expect(s.inventory.includes('mopsorden'), true, 'Original medal is preserved');
  return s;
}

// Every win / draw / loss ordering, including early completion, stays within three rounds.
for (const opponent of ['normal', 'dackel', 'röchelieu']) {
  for (const a of ['win', 'draw', 'lose']) for (const b of ['win', 'draw', 'lose']) for (const c of ['win', 'draw', 'lose']) {
    let s = { ...createInitialState(), duel: buildDuel(opponent) };
    for (const outcome of [a, b, c]) {
      if (s.duel.finished) break;
      expect(new Set(s.duel.options).size, 4, 'Four distinct rhetorical replies');
      const index = outcome === 'win' ? s.duel.correctIndex : outcome === 'draw' ? s.duel.drawIndex : s.duel.options.findIndex((_, i) => i !== s.duel.correctIndex && i !== s.duel.drawIndex);
      s = { ...s, duel: answerDuel(s, index).newDuel };
      expect(s.duel.lastOutcome, outcome, 'Neutral and losing replies are distinguished');
    }
    expect(s.duel.roundsPlayed <= 3, true, 'Maximum three rounds');
    expect(s.duel.finished, s.duel.roundsWon >= 2 ? 'win' : s.duel.roundsLost >= 2 ? 'lose' : 'draw', 'Two wins needed; unresolved contest draws');
    expect(answerDuel(s, 0).newDuel, s.duel, 'Finished duel cannot rescore');
    if (s.duel.finished !== 'win') expect(settleDuel(s).normalDuelWon, false, 'Draw or loss does not grant progress');
  }
}
let dackel = { ...createInitialState(), duel: buildDuel('dackel') };
dackel = win(dackel); expect(dackel.normalDuelWon, false, 'Dackel does not replace required Mila trial');

// Basti, Sunny and Morpheus first appear at the later blackberry scene.
for (const stage of [createInitialState(), { ...createInitialState(), normalDuelWon: true, questStage: 2 }, { ...createInitialState(), gateOpen: true, questStage: 4 }]) {
  expect(getWorldHotspots(stage).some(h => ['basti', 'sunny', 'morpheus'].includes(h.id)), false, 'Trio is absent from every gate stage');
  expect(act(stage, 'talk', 'basti').world.dialog, null, 'Remote Basti cannot open dialogue at the gate');
}
expect(getWorldExits({ ...createInitialState(), normalDuelWon: true, gateOpen: true })[0].locked, false, 'Gate is independent of later Basti encounter');

const checkpoints = [];
for (const route of ['frost', 'drain']) {
  let s = openGate(route === 'drain', route === 'drain');
  s = travel(s, 'eiche');
  expect(act(s, 'use', 'tessa-fell', 'item', 'wiese', 'hotspot').fellWieseCount, s.fellWieseCount, 'Items cannot target the previous scene');
  s = act(s, 'look', 'geocache'); s = choose(s, 'cache-observe');
  expect(s.inventory.includes('eichen-notiz'), false, 'Observe habitat before locating safe niche');
  s = choose(s, 'close'); s = act(s, 'look', 'eremit');
  expect(s.world.flags.habitatObserved, true, 'Observation advances ecology puzzle');
  expect(act(s, 'take', 'eremit').inventory.includes('eremit'), false, 'Beetle cannot be removed');
  if (route === 'frost') { s = act(s, 'look', 'geocache'); s = choose(s, 'cache-observe'); }
  s = travel(s, 'schildkroeten');
  expect(travelTo(s, 'brombeeren').world.scene, 'schildkroeten', 'Turtles must be met before berries location');
  expect(travelTo(s, 'bruecke').world.scene, 'schildkroeten', 'Crossing cannot open before puzzle');
  s = act(s, 'talk', 'schildkroetenfamilie'); s = choose(s, 'turtles-berries');
  expect(s.world.flags.berriesGiven, undefined, 'No invented offering from empty inventory');
  s = choose(s, 'close'); s = travel(s, 'brombeeren');
  expect(getEntryRun(s)?.dog, 'fufu', 'First berry visit triggers Fufu rather than Tessa');
  expect(getEntryRun(s).speed > DOG_WALK_SPEED.fufu, true, 'Berry approach is faster than Fufu normal walk');
  expect(!!getDogAnchorReason(s, 'fufu'), true, 'Fufu waits at berries until the human picks them');
  expect(getDogAnchorReason(s, 'tessa'), null, 'Tessa stays independently movable at berries');
  for (const verb of ['bark', 'take', 'use', 'sniff']) expect(act(s, verb, 'morpheus').duel, null, `Morpheus never starts a ${verb} duel`);
  s = act(s, 'talk', 'basti'); s = choose(s, 'basti-berries');
  expect(s.world.flags.bastiEvaded, undefined, 'Bromberry excuse requires Fufu');
  s = choose(s, 'close');
  expect(travelTo(s, 'schildkroeten').world.scene, 'brombeeren', 'Need a polite conversational exit');
  s = { ...s, activeDog: 'fufu' }; s = act(s, 'talk', 'teleskopmensch'); s = choose(s, 'pick-berries');
  expect(s.inventory.includes('spiel-brombeeren'), true, 'Human arms collect berries for Fufu');
  expect(s.world.flags.fufuBerryFocus, false, 'Picking ends the persistent berry focus');
  expect(getDogAnchorReason(s, 'fufu'), null, 'Fufu can leave the bush after picking');
  expect(getEntryRun(s), null, 'Completed berry task cannot keep Fufu in her arrival sprint');
  s = act(s, 'talk', 'basti'); s = choose(s, 'basti-berries');
  expect(s.world.flags.morpheusAvoided, true, 'Avoid held-object risk by giving space');
  s = travel(s, 'schildkroeten');
  s = travel(s, 'brombeeren');
  expect(getEntryRun(s), null, 'Revisiting picked berries does not restart a compulsory sprint');
  expect(s.world.flags.fufuBerryFocus, false, 'Revisit keeps completed berry focus cleared');
  s = travel(s, 'schildkroeten');
  if (route === 'drain') {
    s = act(s, 'talk', 'schildkroetenfamilie'); s = choose(s, 'turtles-berries');
    expect(s.inventory.includes('spiel-brombeeren'), true, 'Missing cache clue does not consume berries');
    s = choose(s, 'close'); s = travel(s, 'eiche');
    s = act(s, 'look', 'geocache'); s = choose(s, 'cache-observe');
    s = travel(s, 'kirschgarten');
    expect(s.world.flags.tessaAtTrunk, true, 'Tessa remains at trunk; never climbs');
    expect(getEntryRun(s)?.dog, 'tessa', 'Raccoon arrival belongs to Tessa');
    expect(getEntryRun(s).speed > DOG_WALK_SPEED.tessa, true, 'Tessa uses turbo only for the triggered approach');
    expect(!!getDogAnchorReason(s, 'tessa'), true, 'Ordinary movement is not a pretend retrieval');
    expect(getDogAnchorReason(s, 'fufu'), null, 'Fufu can explore while Tessa remains at the trunk');
    expect(getWorldHotspots(s).some((h) => h.id === 'frieda'), true, 'Frieda appears in the Kirschgarten');
    s = act(s, 'talk', 'frieda');
    expect(s.world.flags.friedaPlayed, true, 'Fufu can accept an optional play pause');
    expect(s.world.flags.tessaAtTrunk, true, 'Frieda interaction does not fake a completed retrieval');
    expect(s.world.flags.quizCompleted, undefined, 'Playmate does not skip educational phase');
    s = act(s, 'look', 'beobachtungsplatz');
    s = choose(s, 'appetenz-falsch-1'); expect(s.gameEnded, false, 'Wrong quiz answer never causes game over');
    expect(s.world.flags['quiz-appetenz'], undefined, 'Wrong answer does not complete a question');
    for (const q of RACCOON_QUESTIONS) s = choose(s, `${q.id}-richtig`);
    expect(s.world.flags.quizCompleted, true, 'Three educational answers complete optional phase');
    s = choose(s, 'raccoon-pause'); expect(s.world.scene, 'eiche', 'Optional scene can leave without blocking main path');
    expect(s.world.flags.retrievalPending, true, 'Real retrieval intentionally remains editable, not claimed complete');
    s = travel(s, 'schildkroeten');
  }
  s = act(s, 'use', 'spiel-brombeeren', 'item', 'schildkroetenfamilie', 'hotspot');
  expect(s.world.flags.berriesGiven, true, 'SCUMM item interaction satisfies turtle gate');
  expect(s.inventory.includes('spiel-brombeeren'), false, 'Only completed offering consumes berries');
  if (route === 'frost') s = choose(s, 'turtles-frost');
  else {
    s = choose(s, 'turtles-bonus'); expect(s.world.flags.raccoonBonusHeard, true, 'Optional bonus remains reachable');
    s = choose(s, 'turtles-drain');
    s = travel(s, 'eiche'); s = travel(s, 'parkplatz');
    s = act(s, 'take', 'schieberkasten');
    expect(s.inventory.includes('zauberkurbel'), true, 'Return to level one yields required crank');
    s = travel(s, 'eiche'); s = travel(s, 'schildkroeten');
    s = act(s, 'use', 'wasserzeichen', 'hotspot', 'zauberkurbel', 'item');
  }
  expect(s.world.weather, route === 'frost' ? 'frost' : 'abgelassen', 'Both alternative weather solutions work');
  expect(s.world.flags.crossingReady, true, 'Puzzle grants bridge access');
  const solvedWeather = s.world.weather;
  let solvedVisit = act(s, 'talk', 'schildkroetenfamilie');
  expect(getWorldChoices(solvedVisit).some((c) => c.id === 'turtles-frost' || c.id === 'turtles-drain'), false, 'Solved weather path is not silently replaced by another conversation');
  solvedVisit = choose(solvedVisit, 'turtles-island');
  expect(solvedVisit.narration.includes('offen'), true, 'Turtles describe the already opened route');
  solvedVisit = choose(solvedVisit, 'close');
  if (route === 'drain') expect(act(solvedVisit, 'use', 'zauberkurbel', 'item', 'wasserzeichen', 'hotspot').world.weather, solvedWeather, 'Repeated crank does not alter completed route');
  checkpoints.push(s);
  s = travel(s, 'bruecke');
  expect(travelTo(s, 'schwaneninsel').world.scene, 'bruecke', 'Simply travelling to bridge does not skip crossing');
  expect(act(s, 'take', 'inselknochen').gameEnded, false, 'Bone cannot be remotely taken from bridge');
  s = completeBridge(s); expect(s.world.scene, 'schwaneninsel', 'Actual crossing completion reaches island');
  expect(getWorldHotspots(s).some((h) => h.id === 'inselknochen'), false, 'Bone hidden until teamwork finds it');
  s = act(s, 'sniff', 'tempel'); s = choose(s, 'temple-together');
  expect(getWorldHotspots(s).some((h) => h.id === 'inselknochen'), true, 'Island search reveals bone');
  s = act(s, 'take', 'inselknochen');
  expect(s.gameEnded, true, 'Expanded finale completes only on island');
  expect(s.inventory.filter((i) => i === 'knochen').length, 1, 'Final bone awarded once');
  expect(getWorldObjective(s).includes('gefunden'), true, 'Journal knows the actual finale');
  checkpoints.push(s);
}

// State migration and persistence at meaningful puzzle/finale checkpoints.
const storage = new Map();
globalThis.localStorage = { getItem: (key) => storage.get(key) ?? null, setItem: (key, value) => storage.set(key, value) };
expect(loadGame(), null, 'Missing save starts cleanly');
for (const s of checkpoints) {
  expect(saveGame(s), true, 'Version 2 save succeeds');
  const restored = loadGame();
  expect(restored.world.scene, s.world.scene, 'Scene survives reload');
  expect(restored.world.flags, s.world.flags, 'Puzzle gates survive reload');
  expect(restored.inventory, s.inventory, 'Puzzle inventory survives reload');
  expect(restored.gameEnded, s.gameEnded, 'Completion survives reload');
  expect(restored.world.dialog, null, 'Transient conversation closes safely');
}
storage.clear();
const legacy = { ...createInitialState(), questStage: 4, gateOpen: true, röchelieuDefeated: true, gameEnded: true, knochenVisible: true, inventory: ['knochen', 'mopsorden'] };
delete legacy.world;
storage.set('tessa-fufu.adventure.v1', JSON.stringify({ version: 1, elapsed: 1234, values: legacy }));
let restored = loadGame();
expect(restored.world.scene, 'eiche', 'Yesterday completed game migrates directly to new chapter');
expect(restored.gameEnded, false, 'Old final screen does not hide expanded world');
expect(restored.inventory.includes('knochen'), false, 'Old bone cannot pre-complete new ending');
expect(restored.inventory.includes('mopsorden'), true, 'Earned medal is retained');
expect(restored.gateOpen, true, 'No need to replay cleared chapter');
const partialLegacy = { ...createInitialState(), questStage: 2, stockSockeCombined: true }; delete partialLegacy.world;
storage.set('tessa-fufu.adventure.v1', JSON.stringify({ version: 1, elapsed: 234, values: partialLegacy }));
restored = loadGame(); expect(restored.world.scene, 'parkplatz', 'Partial old game resumes original chapter');
expect(restored.stockSockeCombined, true, 'Partial puzzle progress preserved');
storage.set('tessa-fufu.adventure.v2', '{broken'); expect(loadGame(), null, 'Corrupt newer save never silently resurrects stale older save');
storage.clear(); storage.set('tessa-fufu.adventure.v2', JSON.stringify({ version: 2, elapsed: 0, values: {} })); expect(loadGame(), null, 'Incomplete save rejected');
saveGame(checkpoints[0]); const validRaw = storage.get('tessa-fufu.adventure.v2');
for (const corrupt of [(v) => v.world.scene = 'nowhere', (v) => v.world.flags.bad = 42, (v) => v.world.visited = [], (v) => v.world.weather = 'rain', (v) => v.gateOpen = false]) {
  const data = JSON.parse(validRaw); corrupt(data.values); storage.set('tessa-fufu.adventure.v2', JSON.stringify(data)); expect(loadGame(), null, 'Invalid world payload rejected');
}
globalThis.localStorage = { getItem: () => { throw Error('Denied'); }, setItem: () => { throw Error('Quota'); } };
expect(loadGame(), null, 'Blocked storage does not crash startup'); expect(saveGame(checkpoints[0]), false, 'Failed save is reported honestly');
console.log(`${checks} assertions passed: legacy chapter, all duel outcomes, both world routes, optional quiz, final gate, and save migration.`);
