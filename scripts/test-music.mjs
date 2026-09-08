import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { build } from 'esbuild';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const { outputFiles } = await build({ entryPoints: [resolve(root, 'src/musicSelector.ts')], bundle: true,
  platform: 'node', format: 'esm', target: 'es2020', write: false, logLevel: 'silent' });
const { selectMusicTrack } = await import(`data:text/javascript;base64,${Buffer.from(outputFiles[0].contents).toString('base64')}`);
const base = { showCredits: false, gameEnded: false, questStage: 0, duel: null,
  world: { scene: 'parkplatz' }, röchelieuActive: false, currentRandomEvent: null, gateOpen: false };
const cases = [
  ['opening', {}, 'stage-chill'],
  ['fluffy lawn', { questStage: 1 }, 'stage-flausch'],
  ['gate trials', { questStage: 2 }, 'stage-normal'],
  ['gatekeeper entrance', { questStage: 3 }, 'duel-finale'],
  ['dachshund passing', { currentRandomEvent: { id: 'seniorin-dackel' } }, 'stage-dackel'],
  ['gate opened', { gateOpen: true, questStage: 4, röchelieuActive: true }, 'stage-chill'],
  ['Mila duel', { duel: { opponent: 'normal', finished: null } }, 'stage-normal'],
  ['dachshund duel', { duel: { opponent: 'dackel', finished: null } }, 'stage-dackel'],
  ['gatekeeper duel', { duel: { opponent: 'röchelieu', finished: null } }, 'duel-finale'],
];
const sceneTracks = {
  parkplatz: 'stage-chill', eiche: 'stage-chill', schildkroeten: 'stage-chill',
  brombeeren: 'stage-flausch', kirschgarten: 'duel-finale', bruecke: 'stage-normal', schwaneninsel: 'stage-finale',
};
for (const [scene, track] of Object.entries(sceneTracks)) {
  cases.push([`${scene} after gate victory`, { world: { scene }, gateOpen: true, questStage: 4, röchelieuActive: true, currentRandomEvent: { id: 'seniorin-dackel' } }, track]);
  cases.push([`${scene} actual end`, { world: { scene }, gameEnded: true }, 'stage-finale']);
  cases.push([`${scene} credits`, { world: { scene }, showCredits: true, duel: { opponent: 'normal', finished: null } }, 'stage-finale']);
}
let checks = 0;
const tracks = new Set();
for (const [name, patch, expected] of cases) {
  const actual = selectMusicTrack({ ...base, ...patch });
  assert.equal(actual, expected, name); checks++;
  tracks.add(actual);
}
for (const track of tracks) {
  assert.ok(existsSync(resolve(root, `src/music/${track}.mp3`)), `Selected track must be present: ${track}`); checks++;
}
console.log(`${checks} music checks passed: opening/trials/duels, all seven locations after the gate victory, ending priority and six local MP3 tracks.`);
