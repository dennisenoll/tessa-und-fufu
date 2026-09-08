import { build } from 'esbuild';
import assert from 'node:assert/strict';
import { mkdir } from 'node:fs/promises';
await mkdir('tmp/qa', { recursive: true });
await build({ entryPoints: ['src/world/duelPresentation.ts'], bundle: true, platform: 'node', format: 'esm', outfile: 'tmp/qa/duel-presentation.mjs' });
await build({ entryPoints: ['src/engine.ts'], bundle: true, platform: 'node', format: 'esm', outfile: 'tmp/qa/duel-presentation-engine.mjs' });
const { getDuelDelivery, getDuelInterlude } = await import('../tmp/qa/duel-presentation.mjs');
const { buildDuel, answerDuel, createInitialState } = await import('../tmp/qa/duel-presentation-engine.mjs');
let checks = 0;
const expect = (actual, expected, message) => { assert.deepEqual(actual, expected, message); checks++; };
const permutations = list => list.length ? list.flatMap((entry, i) => permutations(list.filter((_, j) => i !== j)).map(rest => [entry, ...rest])) : [[]];
const winningMotions = new Set();
const otherMotions = new Set();
const interludes = new Set();
let rounds = 0;

for (const opponent of ['normal', 'dackel', 'röchelieu']) {
  const original = buildDuel(opponent);
  for (const [round, sourcePair] of original.pairs.entries()) {
    rounds++;
    // A restored/serialized round must retain the same staging as a freshly built one.
    const pair = JSON.parse(JSON.stringify(sourcePair));
    const answers = [pair.correctCounter, pair.neutralCounter, pair.weakCounter, pair.absurdCounter];
    const expectedDelivery = new Map(answers.map(answer => [answer, getDuelDelivery(sourcePair, answer)]));
    const distinctDeliveries = new Set([...expectedDelivery.values()].map(value => JSON.stringify(value)));
    expect(distinctDeliveries.size, 4, `${opponent}/${round}: all four thoughts carry distinct body direction`);
    const interlude = getDuelInterlude(pair);
    interludes.add(interlude);
    expect(interlude, getDuelInterlude(sourcePair), `${opponent}/${round}: authored reaction survives serialization`);
    expect(sourcePair.direction.endsWith(interlude), true, `${opponent}/${round}: individual authored observer reaction is retained`);
    expect(/\bTessa\b|Beller|Belllaut|Wuff|\bbellt\b/u.test(interlude), false, `${opponent}/${round}: reaction cannot overwrite the selected player's posture or bark count`);
    winningMotions.add(expectedDelivery.get(pair.correctCounter).motion);
    for (const answer of answers.slice(1)) otherMotions.add(expectedDelivery.get(answer).motion);

    for (const options of permutations(answers)) {
      for (let index = 0; index < options.length; index++) {
        const text = options[index];
        expect(getDuelDelivery(pair, text), expectedDelivery.get(text), `${opponent}/${round}: shuffle position ${index} cannot change the chosen delivery`);
        expect(getDuelDelivery(pair, text, 'fufu').bark, 'kein Laut — nur ein langer Blick', `${opponent}/${round}: every Fufu answer stays silent`);
      }
      const duel = { ...original, pairs: original.pairs.map((p, i) => i === round ? pair : p), currentIndex: round, roundsPlayed: round, options,
        correctIndex: options.indexOf(pair.correctCounter), drawIndex: options.indexOf(pair.neutralCounter) };
      const correct = answerDuel({ ...createInitialState(), duel }, options.indexOf(pair.correctCounter));
      expect(correct.correct, true, `${opponent}/${round}: presentation does not change the rhetorical winner`);
    }
  }
}
expect(rounds, 9, 'All existing rounds covered');
expect(interludes.size, 9, 'Every round retains its own observer/opponent reaction');
expect(winningMotions.size, 4, 'Winning answers do not share a telltale winning pose');
expect([...winningMotions].every(motion => otherMotions.has(motion)), true, 'Every winning motion also occurs on a non-winning answer');
console.log(`${checks} Duell-Regie-Prüfungen bestanden: 9 Runden × sämtliche 24 Antwortanordnungen, stille Fufu, unveränderte Rhetorikwertung.`);
