export type SpeechState = 'idle' | 'loading' | 'playing' | 'paused' | 'muted' | 'unavailable' | 'error';

/** A stable ID belongs to one exact subtitle revision and one character. */
export interface SpeechLine {
  id: string;
  speaker: string;
  text: string;
  /** Path relative to src/speech/generated; no remote URLs. */
  file: string;
  durationMs: number;
  provider: 'elevenlabs';
  model: string;
  voiceId: string;
}

export interface SpeechManifest {
  version: 1;
  language: 'de';
  lines: SpeechLine[];
  /** One visible paragraph may contain several characters' thoughts. */
  utterances?: SpeechUtterance[];
}

export interface SpeechUtterance {
  id: string;
  text: string;
  /** The UI's speaker label, not necessarily the speakers of every recording. */
  speaker?: string;
  lineIds: string[];
}

export interface SpeechStatus {
  state: SpeechState;
  enabled: boolean;
  volume: number;
  availableLines: number;
  lineId: string | null;
  text: string | null;
  speaker: string | null;
}

/** Small injectable browser surface keeps cancellation behavior testable. */
export interface SpeechAudio {
  src: string;
  volume: number;
  currentTime: number;
  preload: string;
  onended: HTMLMediaElement['onended'];
  onerror: HTMLMediaElement['onerror'];
  play(): Promise<void>;
  pause(): void;
}

export interface SpeechVisibility {
  readonly hidden: boolean;
  addEventListener(type: 'visibilitychange', listener: () => void): void;
  removeEventListener(type: 'visibilitychange', listener: () => void): void;
}

export interface SpeechPlayerOptions {
  lines: readonly SpeechLine[];
  utterances?: readonly SpeechUtterance[];
  resolveUrl(file: string): string | null;
  resolveEffectUrl?: (file: string) => string | null;
  createAudio?: () => SpeechAudio;
  visibility?: SpeechVisibility | null;
  loadTimeoutMs?: number;
}

/** Effects have separate provenance and never masquerade as ElevenLabs speech. */
export type PlaybackStep = { kind: 'line'; id: string } | { kind: 'effect'; file: string; gapAfterMs?: number };
