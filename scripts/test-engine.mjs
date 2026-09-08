import { build } from 'esbuild';
import assert from 'node:assert/strict';
import { mkdir } from 'node:fs/promises';
await mkdir('tmp/qa', { recursive: true });
await build({ entryPoints: ['src/engine.ts'], bundle: true, platform: 'node', format: 'esm', outfile: 'tmp/qa/engine.mjs' });
const { createInitialState, resolve, applyResult, checkQuestProgress, buildDuel, answerDuel, settleDuel } = await import('../tmp/qa/engine.mjs');
let checks = 0;
function act(state, verb, primary, primaryKind = 'hotspot', secondary, secondaryKind) {
  const result = resolve({ verb, primary, primaryKind, secondary, secondaryKind }, state);
  const next = applyResult(state, result);
  return { state: { ...next, ...checkQuestProgress(next) }, result };
}
function expect(value, expected, message) { assert.deepEqual(value, expected, message); checks++; }

for (const reversed of [false, true]) {
  let s = createInitialState();
  const fluff = () => {
    s = act(s, 'use', reversed ? 'wiese' : 'tessa-fell', reversed ? 'hotspot' : 'item', reversed ? 'tessa-fell' : 'wiese', reversed ? 'item' : 'hotspot').state;
  };
  fluff(); fluff(); fluff();
  expect(s.questStage, 1, 'Repeated fluff never skips the tablet');
  expect(s.fellWieseCount, 3, 'Both operand orders count fluff');
  expect(s.fluffLevel, 90, 'Both operand orders increase fluff');
  expect(s.achievementsUnlocked.includes('flauschlevel-bedenklich'), true, 'Fluff Easter egg remains reachable');
  s = act(s, 'look', 'tafel').state;
  expect(s.questStage, 2, 'Reading tablet starts the three trials');
  fluff(); expect(s.questStage, 2, 'Fluff cannot skip the trials');
  expect(act(s, 'bark', 'anderer-hund').result.startDuel, undefined, 'Barking respects trust');
  expect(act(s, 'use', 'fufu-blick', 'item', 'anderer-hund', 'hotspot').result.startDuel, undefined, 'Inventory route also respects trust');
  s = act(s, 'sniff', 'fufu', 'dog').state;
  s = { ...s, activeDog: 'fufu' };
  s = act(s, 'sniff', 'tessa', 'dog').state;
  expect(s.achievementsUnlocked.includes('gegenseitiges-vertrauen'), true, 'Reciprocal sniffing establishes trust');
  expect(act(s, 'bark', 'anderer-hund').result.startDuel, 'normal', 'Trusted dogs can challenge');
  s = act(s, 'sniff', 'müll').state;
  s = act(s, 'combine', 'socke', 'item', 'stock', 'item').state;
  expect(s.stockSockeCombined, true, 'Hybrid can be built before the bird trial');
  expect(s.inventory.includes('stock'), false, 'Consumed stick leaves inventory');
  expect(act(s, 'use', 'stock', 'item', 'taube', 'hotspot').state.taubeDistracted, false, 'Consumed objects cannot solve trials');
  for (let i = 0; i < 3; i++) s = act(s, 'bark', 'taube').state;
  expect(s.taubeDistracted, true, 'Bird remains solvable after using the stick elsewhere');
  s = { ...s, duel: buildDuel('normal') };
  while (!s.duel.finished) s.duel = answerDuel(s, s.duel.correctIndex).newDuel;
  s = settleDuel(s);
  expect(s.questStage, 3, 'All three trials unlock the final act');
  expect(s.röchelieuPending, true, 'Boss entrance starts with a dramatic pause');
  expect(act(s, 'take', 'knochen').state.gameEnded, false, 'No premature ending');
  s = { ...s, duel: buildDuel('röchelieu') };
  while (!s.duel.finished) s.duel = answerDuel(s, s.duel.correctIndex).newDuel;
  expect(s.gateOpen, false, 'Gate remains closed while the victory dialog is open');
  s = settleDuel(s);
  expect(s.gateOpen, true, 'Dismissing the victory starts the visible gate opening');
  expect(s.inventory.includes('mopsorden'), true, 'Boss awards the medal');
  expect(settleDuel(s).bellDuelsWon, 2, 'Repeated dismissal cannot duplicate rewards');
  s = act(s, 'take', 'knochen').state;
  expect(s.gameEnded, true, 'Bone completes the quest');
  expect(s.inventory.includes('knochen'), true, 'The ending actually awards the bone');
}

for (const opponent of ['normal', 'dackel', 'röchelieu']) {
  for (const win of [true, false]) {
    let s = { ...createInitialState(), duel: buildDuel(opponent) };
    const rounds = opponent === 'röchelieu' ? 6 : 3;
    for (let i = 0; i < rounds; i++) {
      expect(new Set(s.duel.options).size, 3, 'Every round offers three distinct replies');
      s.duel = answerDuel(s, win ? s.duel.correctIndex : (s.duel.correctIndex + 1) % 3).newDuel;
    }
    expect(s.duel.finished, win ? 'win' : 'lose', 'Duel reaches the expected outcome');
    expect(answerDuel(s, 0).newDuel, s.duel, 'Finished duels cannot be scored twice');
  }
}
await build({ entryPoints: ['src/savegame.ts'], bundle: true, platform: 'node', format: 'esm', outfile: 'tmp/qa/savegame.mjs' });
const { saveGame, loadGame } = await import('../tmp/qa/savegame.mjs');
let stored = null;
globalThis.localStorage = { getItem: () => stored, setItem: (_key, value) => { stored = value; } };
expect(loadGame(), null, 'Missing save starts cleanly');
const checkpoint = { ...createInitialState(), questStage: 2, stockSockeCombined: true, duel: buildDuel('normal') };
expect(saveGame(checkpoint), true, 'Save succeeds');
expect(loadGame().questStage, 2, 'Chapter survives reload');
expect(loadGame().stockSockeCombined, true, 'Puzzle progress survives reload');
expect(loadGame().duel, null, 'Transient duel closes safely on reload');
stored = '{broken'; expect(loadGame(), null, 'Corrupt JSON is ignored');
stored = JSON.stringify({ version: 1, elapsed: 0, values: {} }); expect(loadGame(), null, 'Incomplete saves are rejected');
globalThis.localStorage = { getItem: () => { throw Error('Denied'); }, setItem: () => { throw Error('Quota'); } };
expect(loadGame(), null, 'Storage restrictions do not crash startup');
expect(saveGame(checkpoint), false, 'Storage failure is reported honestly');
console.log(`${checks} quest, duel and save assertions passed.`);
