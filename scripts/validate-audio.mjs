import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { dirname, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import { build } from 'esbuild';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
let checks = 0;
const check = (condition, message) => { assert.ok(condition, message); checks++; };
const manifest = JSON.parse(readFileSync(resolve(root, 'src/speech/manifest.json'), 'utf8'));
check(manifest.version === 1 && manifest.language === 'de' && Array.isArray(manifest.lines), 'Unsupported speech manifest');
const ids = new Set();
const texts = new Set();
const generated = resolve(root, 'src/speech/generated');
for (const line of manifest.lines) {
  check(/^[a-z0-9][a-z0-9.-]*$/.test(line.id), `Invalid stable ID: ${line.id}`);
  check(!ids.has(line.id), `Duplicate stable ID: ${line.id}`); ids.add(line.id);
  check(typeof line.speaker === 'string' && line.speaker.trim().length > 0, `Missing speaker: ${line.id}`);
  check(typeof line.text === 'string' && line.text.trim().length > 0, `Missing subtitle: ${line.id}`);
  const textKey = `${line.speaker.toLocaleLowerCase('de')}\0${line.text.normalize('NFC').replace(/\s+/gu, ' ').trim()}`;
  check(!texts.has(textKey), `Ambiguous duplicate text/speaker: ${line.id}`); texts.add(textKey);
  check(/^speech\/[a-z0-9-]+\/[a-z0-9.-]+\.mp3$/.test(line.file), `Invalid relative MP3 path: ${line.id}`);
  const path = resolve(generated, line.file);
  check(path.startsWith(generated + sep), `Path leaves generated folder: ${line.id}`);
  check(existsSync(path), `Missing recording: ${line.file}`);
  const bytes = readFileSync(path);
  check(bytes.length > 100 && (bytes.subarray(0, 3).toString() === 'ID3' || (bytes[0] === 0xff && (bytes[1] & 0xe0) === 0xe0)), `Not an MP3 file: ${line.file}`);
  check(Number.isFinite(line.durationMs) && line.durationMs > 0 && line.durationMs < 180000, `Invalid duration: ${line.id}`);
  check(line.provider === 'elevenlabs' && typeof line.model === 'string' && line.model.length > 0 && typeof line.voiceId === 'string' && line.voiceId.length > 0, `Missing production provenance: ${line.id}`);
}
if (process.argv.includes('--require-recordings')) check(manifest.lines.length > 0, 'No ElevenLabs recordings delivered yet');
const utteranceKeys = new Set();
for (const utterance of manifest.utterances ?? []) {
  check(typeof utterance.id === 'string' && typeof utterance.text === 'string' && utterance.text.length > 0, 'Invalid utterance');
  check(Array.isArray(utterance.lineIds) && utterance.lineIds.length > 0 && utterance.lineIds.every(id => ids.has(id)), `Unrecorded utterance fragment: ${utterance.id}`);
  const key = `${utterance.speaker ?? ''}\0${utterance.text.normalize('NFC').replace(/\s+/gu, ' ').trim()}`;
  check(!utteranceKeys.has(key), `Ambiguous utterance: ${utterance.id}`); utteranceKeys.add(key);
}

const { outputFiles } = await build({
  entryPoints: [resolve(root, 'src/speech/SpeechPlayer.ts')], bundle: true,
  platform: 'node', format: 'esm', target: 'es2020', write: false, logLevel: 'silent',
});
const { SpeechPlayer } = await import(`data:text/javascript;base64,${Buffer.from(outputFiles[0].contents).toString('base64')}`);
const flush = async () => { await Promise.resolve(); await Promise.resolve(); };
const lines = [
  { id: 'tessa.one.v1', speaker: 'tessa', text: 'Eine Brücke.', file: 'speech/tessa/one.mp3' },
  { id: 'fufu.one.v1', speaker: 'fufu', text: 'Eine Brücke.', file: 'speech/fufu/one.mp3' },
  { id: 'fufu.two.v1', speaker: 'fufu', text: 'Die Brombeeren warten.', file: 'speech/fufu/two.mp3' },
];
const audios = [];
const visibility = {
  hidden: false, listener: null,
  addEventListener(_event, callback) { this.listener = callback; },
  removeEventListener() { this.listener = null; },
  change(hidden) { this.hidden = hidden; this.listener?.(); },
};
let pending = false;
const createAudio = () => {
  const audio = {
    src: '', volume: 1, currentTime: 0, preload: '', onended: null, onerror: null,
    plays: 0, pauses: 0, resolve: null, reject: null,
    play() {
      this.plays++;
      if (!pending) return Promise.resolve();
      return new Promise((resolve, reject) => { this.resolve = resolve; this.reject = reject; });
    },
    pause() { this.pauses++; },
  };
  audios.push(audio);
  return audio;
};
const player = new SpeechPlayer({ lines, resolveUrl: file => `local:${file}`, createAudio, visibility });
check(player.getStatus().availableLines === 3, 'Available recording count');
check(!player.playText('Eine Brücke.'), 'Ambiguous text must not guess the speaker');
check(player.playText('Eine  Brücke.', 'Tessa'), 'Whitespace and speaker case normalize safely');
await flush();
check(player.getStatus().state === 'playing', 'Accepted local clip plays');
const first = audios.at(-1);
check(player.playText('Eine Brücke.', 'tessa') && first.plays === 1, 'Double click does not restart a line');
check(player.queueLine('fufu.two.v1'), 'Queue accepts next dialogue');
first.onended(); await flush();
check(player.getStatus().lineId === 'fufu.two.v1', 'Ended clip advances explicit queue');
player.setVolume(2);
check(player.getStatus().volume === 1 && audios.at(-1).volume === 1, 'Volume clamps and applies to active voice');
player.setVolume(Number.NaN);
check(player.getStatus().volume === 1, 'Invalid volume cannot poison audio state');
visibility.change(true);
check(player.getStatus().state === 'paused', 'Hidden document pauses narration');
visibility.change(false); await flush();
check(player.getStatus().state === 'playing', 'Visible document resumes narration');
player.queueLine('tessa.one.v1');
const beforeScene = audios.at(-1);
const staleEnd = beforeScene.onended;
player.setScene('kirschgarten');
check(beforeScene.src === '' && player.getStatus().state === 'idle', 'Scene change releases old clip and queue');
staleEnd(); await flush();
check(player.getStatus().lineId === null, 'Old end callback cannot resume old scene');
player.play('tessa.one.v1'); await flush();
const old = audios.at(-1);
check(!player.playText('Neue Fassung ohne Ton.', 'tessa'), 'Unrecorded revised text uses subtitle fallback');
check(old.src === '' && player.getStatus().state === 'unavailable', 'Fallback interrupts obsolete audio');
player.setEnabled(false);
check(!player.play('tessa.one.v1') && player.getStatus().state === 'muted', 'Disabled speech remains off');
player.setEnabled(true);
pending = true;
player.play('tessa.one.v1');
const delayed = audios.at(-1);
player.stop(); delayed.resolve(); await flush();
check(player.getStatus().state === 'idle' && delayed.src === '', 'Late play resolution cannot undo Stop');
player.play('tessa.one.v1');
const lateFailure = audios.at(-1);
player.play('fufu.two.v1');
lateFailure.reject(new Error('old request')); await flush();
check(player.getStatus().lineId === 'fufu.two.v1', 'Late failure cannot interrupt replacement line');
audios.at(-1).resolve(); await flush();
check(player.getStatus().state === 'playing', 'Replacement remains playable');
player.stop();
player.play('tessa.one.v1');
const hiddenPending = audios.at(-1);
const rejectBeforePause = hiddenPending.reject;
visibility.change(true); visibility.change(false);
rejectBeforePause(new Error('aborted before resume')); await flush();
check(player.getStatus().state === 'loading', 'Pre-pause failure cannot cancel a newer resume');
hiddenPending.resolve(); await flush();
check(player.getStatus().state === 'playing', 'New resume completes after old rejection');
visibility.change(true); player.stop(); visibility.change(false);
check(player.getStatus().state === 'idle', 'Stopped hidden line never resumes');
pending = false;
player.play('tessa.one.v1'); await flush();
audios.at(-1).onerror();
check(player.getStatus().state === 'error' && audios.at(-1).src === '', 'Decode/play error releases resources');
player.dispose();
check(visibility.listener === null && !player.play('tessa.one.v1'), 'Dispose removes listeners and blocks playback');
const conversation = new SpeechPlayer({ lines, resolveUrl: file => `local:${file}`, createAudio, visibility: null,
  utterances: [{ id: 'mixed.one', text: 'Tessa: Eine Brücke. Fufu: Die Brombeeren warten.', speaker: 'narrator', lineIds: ['tessa.one.v1', 'fufu.two.v1'] }],
});
check(conversation.playText('Tessa: Eine Brücke. Fufu: Die Brombeeren warten.', 'narrator'), 'Mixed paragraph starts recorded character sequence');
await flush();
audios.at(-1).onended(); await flush();
check(conversation.getStatus().speaker === 'fufu', 'Second thought uses its own character voice');
const midConversation = audios.at(-1);
conversation.playText('Tessa: Eine Brücke. Fufu: Die Brombeeren warten.', 'narrator');
check(audios.at(-1) === midConversation && midConversation.plays === 1, 'Repeated paragraph does not restart mid-conversation');
conversation.setScene('next');
check(conversation.getStatus().state === 'idle' && midConversation.src === '', 'Scene cancels mixed dialogue');
conversation.dispose();

const casting = JSON.parse(readFileSync(resolve(root, 'src/speech/casting.json'), 'utf8'));
check(new Set(casting.characters.map(item => item.id)).size === casting.characters.length, 'Casting IDs are unique');
const effects = JSON.parse(readFileSync(resolve(root, 'src/speech/sfx-briefs.json'), 'utf8'));
check(new Set(effects.briefs.map(item => item.id)).size === effects.briefs.length, 'Sound IDs are unique');
for (const effect of effects.briefs) {
  check(effect.prompt.length <= 450 && effect.seconds > 0 && effect.seconds <= 30, `SFX prompt/duration constraints: ${effect.id}`);
}
console.log(`${checks} audio checks passed. ${manifest.lines.length} recorded lines, ${casting.characters.length} casting profiles, ${effects.briefs.length} sound briefs.`);
if (manifest.lines.length === 0) console.log('Speech production is pending. Passing tests confirm the player and handoff, not finished voice recordings.');
