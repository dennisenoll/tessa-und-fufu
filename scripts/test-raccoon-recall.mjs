import { build } from 'esbuild';
import assert from 'node:assert/strict';
import { mkdir } from 'node:fs/promises';

await mkdir('tmp/qa', { recursive: true });
await build({ entryPoints: ['src/world/raccoonRecall.ts'], bundle: true, platform: 'node', format: 'esm', outfile: 'tmp/qa/raccoon-recall.mjs' });
const {
  RACCOON_RECALL_WORD, RECALL_TEMPORARY_FLAGS, getRecallPhase, getRecallChoices,
  chooseRecallAction, completeRecallReturn, completeRecallRelapse, getRecallTarget, resetRecallForEntry, recallNarration,
} = await import('../tmp/qa/raccoon-recall.mjs');

let checks = 0;
const expect = (actual, expected, label) => { assert.deepEqual(actual, expected, label); checks++; };
const fresh = (flags = {}, activeDog = 'tessa') => ({
  activeDog, inventory: [], pending: null, actionLine: '', narration: '', narrationSpeaker: 'narrator',
  world: { scene: 'kirschgarten', flags: { tessaAtTrunk: true, ...flags }, journal: ['Die bisherigen Abenteuer bleiben erhalten.'], visited: ['parkplatz', 'kirschgarten'], weather: 'daemmerung', dialog: 'waschbaer-quiz' },
});
const choose = (state, id) => {
  expect(getRecallChoices(state).some(choice => choice.id === id), true, `Player can choose ${id}`);
  return chooseRecallAction(state, id);
};
const preservedQuiz = { quizCompleted: true, 'quiz-appetenz': true, 'quiz-lernen': true, 'quiz-signale': true };

expect(RACCOON_RECALL_WORD, 'Zuuuuuu mir', 'Dennis’ exact trained cue is retained');
let state = fresh(preservedQuiz);
expect(getRecallPhase(state), 'fixated', 'Knowing all quiz answers does not retrieve Tessa');
expect(recallNarration(state).includes('bereits geübt'), true, 'Recall was trained before this encounter');
expect(recallNarration(state).includes('Leckerlibeutel'), true, 'Dennis prepared a separate recall reward');
expect(chooseRecallAction(state, 'recall-call'), state, 'Cue cannot be executed before orientation');
expect(chooseRecallAction(state, 'recall-reward'), state, 'Food before return does not solve the encounter');
expect(completeRecallReturn(state), state, 'Spurious arrival does not skip observation');
expect(completeRecallRelapse(state), state, 'Spurious relapse completion does not alter progress');

state = choose(state, 'recall-observe');
expect(getRecallPhase(state), 'observing', 'Reduced arousal alone does not make Tessa ready');
expect(getRecallTarget(state), null, 'Observation does not start a return walk');
expect(chooseRecallAction(state, 'recall-call'), state, 'Still no cue while the eyes are on the tree');
state = choose(state, 'recall-too-early');
expect(getRecallPhase(state), 'fixated', 'Premature intention restarts observation');
expect(state.narration.includes(RACCOON_RECALL_WORD), false, 'Precious cue is not actually uttered early');
expect(state.narration.includes('unausgesprochen'), true, 'The withheld premature cue is clear to the player');
for (const [flag, value] of Object.entries(preservedQuiz)) expect(state.world.flags[flag], value, 'A failed attempt preserves knowledge');

state = choose(state, 'recall-observe');
state = choose(state, 'recall-observe');
expect(getRecallPhase(state), 'oriented', 'A distinct observation establishes actual lookback');
expect(recallNarration(state).includes('schaut zurück'), true, 'Player is told about the observable lookback');
expect(chooseRecallAction(state, 'recall-reward'), state, 'Lookback is not yet rewarded arrival');
expect(chooseRecallAction(state, 'recall-too-early'), state, 'Stale wrong-phase button is a no-op');
state = choose(state, 'recall-call');
expect(getRecallPhase(state), 'returning', 'Cue requests a visible return, not instant completion');
expect(state.narration.includes(RACCOON_RECALL_WORD), true, 'The trained cue is actually given at the right phase');
expect(getRecallTarget(state), { x: 22, y: 93 }, 'Return targets Dennis at the path');
expect(chooseRecallAction(state, 'recall-reward'), state, 'No reward before the checked walk completes');
expect(chooseRecallAction(state, 'recall-call'), state, 'Repeated cue while moving is ignored');
expect(state.world.flags.recallCompleted, false, 'Calling is not successful completion');

const returning = state;
state = completeRecallReturn(state);
expect(getRecallPhase(state), 'arrived', 'Checked arrival exposes the reward decision');
expect(getRecallTarget(state), null, 'Arrival has no further automatic movement');
expect(completeRecallReturn(state), state, 'Duplicate arrival callback is harmless');
expect(state.world.flags.tessaAtTrunk, true, 'Ordinary movement remains protected until reward decision');
const arrived = state;
state = choose(state, 'recall-skip-reward');
expect(getRecallPhase(state), 'relapsing', 'Leaving without reward causes a visible failed attempt');
expect(getRecallTarget(state), { x: 65, y: 91 }, 'Missed reward requests the actual return to the trunk');
expect(chooseRecallAction(state, 'recall-reward'), state, 'Reward cannot teleport a running dog back');
expect(completeRecallReturn(state), state, 'Stale outward arrival cannot complete the relapse');
expect(state.world.flags.recallCompleted, false, 'Missing reward never counts as success');
const relapsing = state;
state = completeRecallRelapse(state);
expect(getRecallPhase(state), 'fixated', 'At the trunk another observation attempt is available');
expect(completeRecallRelapse(state), state, 'Duplicate relapse callback is harmless');
for (const [flag, value] of Object.entries(preservedQuiz)) expect(state.world.flags[flag], value, 'Relapse preserves every quiz answer');
expect(state.world.journal, fresh().world.journal, 'Failure does not award the success journal entry');

state = choose(state, 'recall-observe');
state = choose(state, 'recall-observe');
state = choose(state, 'recall-call');
state = completeRecallReturn(state);
state = choose(state, 'recall-reward');
expect(getRecallPhase(state), 'complete', 'Arrival followed by food completes this encounter');
expect(state.world.flags.tessaAtTrunk, false, 'Successful reinforcement releases ordinary movement');
expect(state.world.flags.retrievalPending, false, 'Successful attempt clears the pending retrieval');
expect(state.inventory, [], 'The recall reward is available even after the gate treat was spent');
expect(state.world.journal.length, 2, 'One concise success observation is recorded');
expect(state.world.journal.at(-1).includes('keine Erfolgsgarantie'), true, '1,000-Euro heuristic is not a guarantee');
expect(chooseRecallAction(state, 'recall-reward'), state, 'Completion and its reward are idempotent');
expect(chooseRecallAction(state, 'recall-skip-reward'), state, 'Stale skip button cannot undo completion');
expect(getRecallChoices(state), [], 'No repeat reward or cue is offered after completion');

for (const snapshot of [fresh(), returning, arrived, relapsing, state]) {
  const elsewhere = { ...snapshot, world: { ...snapshot.world, scene: 'eiche' } };
  expect(getRecallChoices(elsewhere), [], 'No recall commands outside the encounter');
  expect(getRecallTarget(elsewhere), null, 'No recall movement outside the encounter');
  for (const id of ['recall-observe', 'recall-call', 'recall-reward', 'recall-skip-reward'])
    expect(chooseRecallAction(elsewhere, id), elsewhere, `${id} cannot act after travel`);
  expect(completeRecallReturn(elsewhere), elsewhere, 'Stale return callback cannot affect another scene');
  expect(completeRecallRelapse(elsewhere), elsewhere, 'Stale relapse callback cannot affect another scene');
}

for (const snapshot of [fresh(preservedQuiz), returning, arrived, relapsing]) {
  const resumed = resetRecallForEntry(JSON.parse(JSON.stringify(snapshot)));
  expect(getRecallPhase(resumed), 'fixated', 'An interrupted attempt resumes with fresh observation');
  expect(RECALL_TEMPORARY_FLAGS.every(key => resumed.world.flags[key] === false), true, 'No temporary phase leaks through re-entry');
  expect(resumed.world.flags.tessaAtTrunk, true, 'Unresolved re-entry retains the encounter anchor');
  for (const [flag, value] of Object.entries(preservedQuiz)) expect(resumed.world.flags[flag], value, 'Re-entry preserves solved questions');
}
const completedReentry = resetRecallForEntry(JSON.parse(JSON.stringify(state)));
expect(getRecallPhase(completedReentry), 'complete', 'Successful recall survives persistence and revisit');
expect(completedReentry.world.flags.tessaAtTrunk, false, 'A completed visit never creates another fixation');
expect(completedReentry.world.journal, state.world.journal, 'Reload never duplicates the achievement');
expect(resetRecallForEntry({ ...returning, world: { ...returning.world, scene: 'eiche' } }).world.flags.tessaAtTrunk, false, 'Reset outside Kirschgarten cannot anchor Tessa there');
const beforeEncounter = fresh();
beforeEncounter.world.scene = 'parkplatz';
beforeEncounter.world.flags = {};
expect(resetRecallForEntry(beforeEncounter).world.flags.retrievalPending, false, 'Loading a new game does not invent an unresolved wildlife encounter');

const fufuView = fresh({}, 'fufu');
expect(getRecallPhase(choose(fufuView, 'recall-observe')), 'observing', 'Human-handling choices work while either dog is selected');
expect(chooseRecallAction(fufuView, 'unknown-action'), fufuView, 'Unknown or stale action is harmless');
console.log(`${checks} raccoon recall checks passed.`);
