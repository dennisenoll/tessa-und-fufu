import rawManifest from './manifest.json';
import { SpeechPlayer } from './SpeechPlayer';
import { additionalNarration } from './cues';
import type { SpeechManifest } from './types';

const clips = import.meta.glob<string>('./generated/**/*.mp3', {
  eager: true, query: '?url', import: 'default',
});
const effects = import.meta.glob<string>('./effects/duels/*.mp3', {
  eager: true, query: '?url', import: 'default',
});

export const speechManifest = rawManifest as SpeechManifest;
export const speech = new SpeechPlayer({
  lines: speechManifest.lines,
  utterances: [...speechManifest.utterances ?? [], ...additionalNarration(speechManifest.lines)],
  resolveUrl: file => clips[`./generated/${file}`] ?? null,
  resolveEffectUrl: file => effects[`./effects/duels/${file}`] ?? null,
});

// Local developer diagnostics for integration QA; omitted from release builds.
if (import.meta.env.DEV) speech.subscribe(status => console.debug('[speech]', status.state, status.lineId ?? '-'));

export { SpeechPlayer } from './SpeechPlayer';
export type { SpeechLine, SpeechManifest, SpeechUtterance, SpeechStatus } from './types';
