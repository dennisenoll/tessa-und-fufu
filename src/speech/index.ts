import rawManifest from './manifest.json';
import { SpeechPlayer } from './SpeechPlayer';
import type { SpeechManifest } from './types';

const clips = import.meta.glob<string>('./generated/**/*.mp3', {
  eager: true, query: '?url', import: 'default',
});

export const speechManifest = rawManifest as SpeechManifest;
export const speech = new SpeechPlayer({
  lines: speechManifest.lines,
  utterances: speechManifest.utterances,
  resolveUrl: file => clips[`./generated/${file}`] ?? null,
});

export { SpeechPlayer } from './SpeechPlayer';
export type { SpeechLine, SpeechManifest, SpeechUtterance, SpeechStatus } from './types';
