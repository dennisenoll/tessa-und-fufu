import { createHash } from 'node:crypto';
import { readFileSync, mkdirSync, writeFileSync } from 'node:fs';
import { resolve, join } from 'node:path';
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';

// External tools and the read-only production root are explicit arguments.
const [delivery, bin] = process.argv.slice(2);
if (!delivery || !bin) throw new Error('Usage: node scripts/check-audio-delivery.mjs <production-root> <ffmpeg-bin>');
const run = promisify(execFile);
const hash = file => createHash('sha256').update(readFileSync(file)).digest('hex');
const manifest = JSON.parse(readFileSync('src/speech/manifest.json', 'utf8'));
const entries = manifest.lines.map(line => ({ id: line.id, durationMs: line.durationMs, file: resolve('src/speech/generated', line.file), source: join(delivery, 'runtime/generated', line.file), kind: 'speech' }));
for (let i = 1; i <= 5; i++) {
  const name = `bark.tessa.single-${i}.mp3`;
  entries.push({ id: name, file: resolve('src/speech/effects/duels', name), source: join(delivery, 'sfx/duels', name), kind: 'bark' });
}
const report = { checkedAt: new Date().toISOString(), manifestUnchanged: hash('src/speech/manifest.json') === hash(join(delivery, 'runtime/manifest.json')), clips: [], hearingApproval: 'pending - technical decoding is not listening' };
let cursor = 0;
await Promise.all(Array.from({ length: 4 }, async () => {
  while (cursor < entries.length) {
    const entry = entries[cursor++];
    const result = { id: entry.id, kind: entry.kind, sha256: hash(entry.file), sameBytesAsDelivery: hash(entry.file) === hash(entry.source) };
    try {
      const probe = await run(join(bin, 'ffprobe.exe'), ['-v', 'error', '-show_entries', 'format=duration:stream=codec_name,sample_rate,channels', '-of', 'json', entry.file], { windowsHide: true, timeout: 30000 });
      const info = JSON.parse(probe.stdout);
      result.durationMs = Math.round(Number(info.format.duration) * 1000);
      result.format = info.streams[0];
      const decode = await run(join(bin, 'ffmpeg.exe'), ['-v', 'error', '-xerror', '-i', entry.file, '-f', 'null', '-'], { windowsHide: true, timeout: 30000 });
      result.fullyDecoded = !decode.stderr.trim();
      result.durationMatches = entry.kind === 'bark' || Math.abs(result.durationMs - entry.durationMs) <= 50;
      result.passed = result.sameBytesAsDelivery && result.fullyDecoded && result.durationMatches && result.format.codec_name === 'mp3' && result.format.channels === 1 && result.format.sample_rate === '44100';
    } catch (error) { result.passed = false; result.error = String(error.message).slice(0, 300); }
    report.clips.push(result);
  }
}));
report.clips.sort((a, b) => a.id.localeCompare(b.id));
report.passed = entries.length === 117 && report.manifestUnchanged && report.clips.every(c => c.passed);
mkdirSync('tmp/qa', { recursive: true });
writeFileSync('tmp/qa/audio-decode.json', JSON.stringify(report, null, 2) + '\n');
console.log(JSON.stringify({ passed: report.passed, checked: entries.length, manifestUnchanged: report.manifestUnchanged, failures: report.clips.filter(c => !c.passed), report: 'tmp/qa/audio-decode.json' }, null, 2));
if (!report.passed) process.exitCode = 1;
