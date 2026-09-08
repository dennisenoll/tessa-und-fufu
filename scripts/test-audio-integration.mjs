import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { build } from 'esbuild';

const load = async file => {
  const { outputFiles } = await build({ entryPoints: [file], bundle: true, platform: 'node', format: 'esm', write: false });
  return import('data:text/javascript;base64,' + Buffer.from(outputFiles[0].text).toString('base64'));
};
const [{ SpeechPlayer }, cues, { buildDuel, createInitialState }, { getDuelDelivery }, world] = await Promise.all([
  load('src/speech/SpeechPlayer.ts'), load('src/speech/cues.ts'), load('src/engine.ts'), load('src/world/duelPresentation.ts'), load('src/world/world.ts'),
]);
const manifest = JSON.parse(readFileSync('src/speech/manifest.json', 'utf8'));
let checks = 0;
const eq = (actual, expected, message) => { assert.deepEqual(actual, expected, message); checks++; };
const nativeSetTimeout = globalThis.setTimeout, nativeClearTimeout = globalThis.clearTimeout;
let now = 0, timerId = 0;
const timers = new Map();
globalThis.setTimeout = (fn, ms) => { const id = ++timerId; timers.set(id, { at: now + ms, fn }); return id; };
globalThis.clearTimeout = id => timers.delete(id);
const advance = ms => {
  const until = now + ms;
  while (true) { const next = [...timers].filter(([, t]) => t.at <= until).sort((a, b) => a[1].at - b[1].at)[0]; if (!next) break; now = next[1].at; timers.delete(next[0]); next[1].fn(); }
  now = until;
};
const audios = [], visibilityHandlers = new Set();
const visibility = { hidden: false, addEventListener: (_, fn) => visibilityHandlers.add(fn), removeEventListener: (_, fn) => visibilityHandlers.delete(fn) };
let defer = false;
const options = {
  lines: manifest.lines, utterances: [...manifest.utterances, ...cues.additionalNarration(manifest.lines)],
  resolveUrl: file => existsSync('src/speech/generated/' + file) ? file : null,
  resolveEffectUrl: file => existsSync('src/speech/effects/duels/' + file) ? file : null,
  visibility,
  createAudio: () => {
    const a = { src: '', volume: 1, preload: '', onended: null, onerror: null, plays: 0, paused: false,
      play() { this.plays++; this.paused = false; return defer ? new Promise(resolve => { this.resolve = resolve; }) : Promise.resolve(); },
      pause() { this.paused = true; } };
    audios.push(a); return a;
  },
};
const player = new SpeechPlayer(options);
const lookup = (text, speaker) => player.getLineIds(text, speaker);
const covered = new Set();
const end = () => { assert.equal(typeof audios.at(-1).onended, 'function'); audios.at(-1).onended(); };
try {
  eq(player.getStatus().availableLines, 112, 'All real speech files resolve');
  for (const line of manifest.lines) {
    eq(player.play(line.id), true, line.id + ' accepted');
    eq(player.getStatus().lineId, line.id, line.id + ' is actual first clip');
    player.stop();
  }
  for (const u of manifest.utterances) {
    eq(player.playText(u.text, u.speaker), true, u.id + ' accepted');
    for (const id of u.lineIds) { eq(player.getStatus().lineId, id, u.id + ' speaker order'); covered.add(id); end(); }
    eq(player.getStatus().state, 'idle', u.id + ' completes');
  }
  for (const opponent of ['normal', 'dackel', 'röchelieu']) {
    const source = buildDuel(opponent);
    for (let round = 0; round < 3; round++) {
      const pair = source.pairs[round];
      const choices = [pair.correctCounter, pair.neutralCounter, pair.weakCounter, pair.absurdCounter];
      // Change button order; audio must follow the selected text, not position.
      for (let shift = 0; shift < 4; shift++) {
        const ordered = [...choices.slice(shift), ...choices.slice(0, shift)];
        const duel = { ...source, currentIndex: round, roundsPlayed: round, options: ordered, correctIndex: ordered.indexOf(pair.correctCounter), drawIndex: ordered.indexOf(pair.neutralCounter) };
        cues.duelStart(duel, lookup).forEach(step => { if (step.kind === 'line') covered.add(step.id); });
        for (let i = 0; i < 4; i++) {
          const steps = cues.duelReply(duel, i, 'tessa', lookup);
          const effects = steps.filter(step => step.kind === 'effect');
          const lines = steps.filter(step => step.kind === 'line').map(step => step.id);
          const expectedCount = /^drei/.test(getDuelDelivery(pair, ordered[i]).bark) ? 3 : /^zwei/.test(getDuelDelivery(pair, ordered[i]).bark) ? 2 : 1;
          eq(effects.length, expectedCount, 'Barks follow authored count');
          eq(effects.map(step => step.gapAfterMs), effects.map((_, j) => j < effects.length - 1 ? 150 : 0), '150 ms only between barks');
          eq(lines[0], lookup(ordered[i], 'tessa')[0], 'Selected counter precedes feedback');
          eq(lines[1], `duell.runde.${i === duel.correctIndex ? 'treffer' : i === duel.drawIndex ? 'gleichstand' : 'verloren'}.v1`, 'Correct outcome feedback');
          lines.forEach(id => covered.add(id));
          eq(cues.duelReply(duel, i, 'fufu', lookup).some(step => step.kind === 'effect'), false, 'Fufu never barks');
        }
      }
    }
    for (const finished of ['win', 'lose', 'draw']) {
      const closings = manifest.lines.filter(l => l.id.startsWith('duell.ergebnis.sieg.') || l.id === 'duell.roechelieu.sieg.v1');
      for (const closing of closings.filter(l => opponent === 'röchelieu' ? l.speaker === 'roechelieu' : l.speaker === 'narrator')) {
        const steps = cues.duelStart({ ...source, finished, closingLine: closing.text }, lookup);
        eq(steps.length, 1, 'Every ending has one correct clip');
        covered.add(steps[0].id);
      }
    }
  }
  Object.values(cues.HEAR).flat().forEach(id => covered.add(id));
  const turtleState = createInitialState();
  turtleState.world.scene = 'schildkroeten'; turtleState.world.dialog = 'schildkroeten';
  const turtleCases = [
    ['turtles-island', { berriesGiven: true }, [], 'schildkroete.insel.nachbeeren.v1'],
    ['turtles-island', { crossingReady: true }, [], 'schildkroete.insel.wegoffen.v1'],
    ['turtles-island', { crossingReady: true, bridgeCompleted: true }, [], 'schildkroete.insel.rueckblick.v1'],
    ['turtles-drain', { berriesGiven: true }, [], 'schildkroete.wasseruhr.ohnekurbel.v1'],
    ['turtles-drain', { berriesGiven: true }, ['zauberkurbel'], 'schildkroete.wasseruhr.mitkurbel.v1'],
  ];
  for (const [choice, flags, inventory, id] of turtleCases) {
    const result = world.chooseWorldDialog({ ...turtleState, inventory, world: { ...turtleState.world, flags } }, choice);
    eq(lookup(result.narration, result.narrationSpeaker), [id], 'Actual world narration: ' + choice + ' ' + id);
    covered.add(id);
  }
  const revisit = world.resolveWorldAction({ verb: 'look', primary: 'schildkroetenfamilie', primaryKind: 'hotspot' }, { ...turtleState, world: { ...turtleState.world, flags: { turtlesMet: true } } });
  eq(lookup(revisit.narration, 'narrator'), ['schildkroete.betrachten.wiederbesuch.v1'], 'Actual turtle revisit quote');
  covered.add('schildkroete.betrachten.wiederbesuch.v1');
  // Standalone narration bypasses paragraph sequences. Its exact text must still
  // occur in the game source and resolve to the intended recording.
  const narrationSource = ['src/world/world.ts', 'src/gameData.ts', 'src/App.tsx'].map(file => readFileSync(file, 'utf8')).join('\n');
  for (const line of manifest.lines.filter(l => !covered.has(l.id))) {
    eq(narrationSource.includes(line.text), true, line.id + ' remains present in narration');
    eq(lookup(line.text, line.speaker), [line.id], line.id + ' exact standalone mapping');
    covered.add(line.id);
  }
  eq(manifest.lines.filter(l => !covered.has(l.id)).map(l => l.id), [], 'Every delivered clip has a cue or exact narration mapping');
  const first = manifest.lines[0].id, second = manifest.lines[1].id;
  const sequence = [{ kind: 'effect', file: 'bark.tessa.single-1.mp3', gapAfterMs: 150 }, { kind: 'effect', file: 'bark.tessa.single-2.mp3' }, ...cues.spoken([first, second])];
  eq(player.playSequence('ordered', sequence), true, 'Mixed sequence starts');
  const before = audios.length; player.playSequence('ordered', sequence);
  eq(audios.length, before, 'Repeated click cannot restart a sequence');
  end(); advance(149); eq(audios.length, before, 'Gap is not shorter than 150 ms');
  player.playSequence('ordered', sequence); eq(audios.length, before, 'Repeated click during gap stays idempotent');
  advance(1); eq(audios.at(-1).src, 'bark.tessa.single-2.mp3', 'Second bark after gap');
  end(); eq(player.getStatus().lineId, first, 'Speech waits for actual bark ending');
  end(); eq(player.getStatus().lineId, second, 'Feedback follows actual counter ending'); end();
  for (const cancel of [() => player.stop(), () => player.setScene('another-' + now), () => player.setEnabled(false)]) {
    player.setEnabled(true); player.playSequence('cancel', sequence); end(); const n = audios.length; cancel(); advance(1000);
    eq(audios.length, n, 'Cancelling the gap prevents all late clips');
  }
  player.setEnabled(true); player.playSequence('hidden', sequence); end();
  visibility.hidden = true; visibilityHandlers.forEach(fn => fn()); const n = audios.length; advance(1000);
  eq(audios.length, n, 'No sound starts in hidden tab gap');
  visibility.hidden = false; visibilityHandlers.forEach(fn => fn()); advance(150); eq(audios.length, n + 1, 'Resume gap on return'); player.stop();
  defer = true; player.play(first); const old = audios.at(-1); const oldEnd = old.onended;
  player.stop(); defer = false; player.play(second); old.resolve(); oldEnd(); await Promise.resolve(); await Promise.resolve();
  eq(player.getStatus().lineId, second, 'Late play resolution and old end cannot revive previous voice');
  player.stop(); player.setEnabled(false); const mutedCount = audios.length;
  eq(player.playSequence('muted', sequence), false, 'Muted sequence rejected'); eq(audios.length, mutedCount, 'Muted sequence creates no audio'); player.setEnabled(true);
  eq(player.playSequence('missing', [{ kind: 'effect', file: 'missing.mp3' }, { kind: 'line', id: 'missing' }, ...cues.spoken([first])]), true, 'Missing optional files do not block valid speech');
  eq(player.getStatus().lineId, first, 'Valid speech still selected');
  const failing = audios.at(-1); failing.onerror(); eq(player.getStatus().state, 'error', 'Playback failure releases current audio');
  player.playSequence('dispose', sequence); end(); const disposedCount = audios.length; player.dispose(); advance(1000);
  eq(audios.length, disposedCount, 'Dispose cancels queued sound');
  eq(timers.size, 0, 'No timers leaked');
  console.log(`${checks} audio integration checks passed: 112 clips, 37 full sequences, all duel choices/endings, cue coverage, interruption, mute and missing audio.`);
} finally {
  player.dispose(); globalThis.setTimeout = nativeSetTimeout; globalThis.clearTimeout = nativeClearTimeout;
}
