import type { PlaybackStep, SpeechAudio, SpeechLine, SpeechPlayerOptions, SpeechStatus, SpeechUtterance, SpeechVisibility } from './types';

type PlaybackItem = Pick<SpeechLine, 'id' | 'file' | 'text' | 'speaker'> & { effect?: boolean; gapAfterMs?: number };

const exactText = (text: string) => text.normalize('NFC').replace(/\s+/gu, ' ').trim();
const speakerKey = (speaker: string) => speaker.normalize('NFC').trim().toLocaleLowerCase('de');

/** Prerecorded speech only. Subtitles are owned by the game and never wait for audio. */
export class SpeechPlayer {
  private readonly lines = new Map<string, SpeechLine>();
  private readonly textIndex = new Map<string, SpeechLine[]>();
  private readonly utteranceIndex = new Map<string, SpeechUtterance[]>();
  private readonly listeners = new Set<(status: SpeechStatus) => void>();
  private readonly visibility: SpeechVisibility | null;
  private current: { line: PlaybackItem; audio: SpeechAudio; ticket: number } | null = null;
  private queue: PlaybackItem[] = [];
  private gapTimer: ReturnType<typeof setTimeout> | null = null;
  private gapPending = false;
  private gapMs = 0;
  private ticket = 0;
  private playAttempt = 0;
  private scene: string | null = null;
  private loadTimer: ReturnType<typeof setTimeout> | null = null;
  private disposed = false;
  private utteranceId: string | null = null;
  private status: SpeechStatus = {
    state: 'idle', enabled: true, volume: 0.85, availableLines: 0,
    lineId: null, text: null, speaker: null,
  };

  constructor(private readonly options: SpeechPlayerOptions) {
    for (const line of options.lines) {
      if (this.lines.has(line.id) || !options.resolveUrl(line.file)) continue;
      this.lines.set(line.id, line);
      const key = exactText(line.text);
      this.textIndex.set(key, [...(this.textIndex.get(key) ?? []), line]);
    }
    for (const utterance of options.utterances ?? []) {
      if (!utterance.lineIds.length || !utterance.lineIds.every(id => this.lines.has(id))) continue;
      const key = exactText(utterance.text);
      this.utteranceIndex.set(key, [...(this.utteranceIndex.get(key) ?? []), utterance]);
    }
    this.status.availableLines = this.lines.size;
    this.visibility = options.visibility === undefined
      ? (typeof document === 'undefined' ? null : document)
      : options.visibility;
    this.visibility?.addEventListener('visibilitychange', this.onVisibilityChange);
  }

  getStatus(): SpeechStatus { return { ...this.status }; }

  subscribe(listener: (status: SpeechStatus) => void): () => void {
    this.listeners.add(listener);
    listener(this.getStatus());
    return () => { this.listeners.delete(listener); };
  }

  /** Resolve without changing playback, including intentional partial narration. */
  getLineIds(text: string | null | undefined, speaker?: string | null): string[] {
    if (!text?.trim()) return [];
    const utterances = (this.utteranceIndex.get(exactText(text)) ?? []).filter(item =>
      !speaker || (item.speaker && speakerKey(item.speaker) === speakerKey(speaker)));
    if (utterances.length) return utterances.length === 1 ? [...utterances[0].lineIds] : [];
    const lines = (this.textIndex.get(exactText(text)) ?? []).filter(line => !speaker || speakerKey(line.speaker) === speakerKey(speaker));
    return lines.length === 1 ? [lines[0].id] : [];
  }

  /** One cancellable owner for barking and speech; repeat clicks do not restart it. */
  playSequence(key: string, steps: readonly PlaybackStep[]): boolean {
    if (!this.status.enabled || this.disposed) return false;
    const sequenceId = `sequence:${key}`;
    if (this.utteranceId === sequenceId && (this.current || this.gapPending)) return true;
    const items: PlaybackItem[] = [];
    for (const step of steps) {
      if (step.kind === 'line') {
        const line = this.lines.get(step.id);
        if (line) items.push(line);
      } else if (this.options.resolveEffectUrl?.(step.file)) {
        items.push({ id: `effect:${step.file}`, file: step.file, text: '', speaker: 'tessa', effect: true, gapAfterMs: Math.max(0, step.gapAfterMs ?? 0) });
      }
    }
    if (!items.length) return this.unavailable();
    this.clearPlayback();
    this.utteranceId = sequenceId;
    this.queue = items.slice(1);
    return this.begin(items[0]);
  }

  /** Returns whether a local clip was accepted, not whether the browser has played it yet. */
  play(id: string): boolean {
    const line = this.lines.get(id);
    if (!line) return this.unavailable();
    if (this.current?.line.id === id && this.status.enabled && !this.disposed) return true;
    this.clearPlayback();
    return this.begin(line);
  }

  /** Exact text + speaker prevents a revised joke from playing an obsolete take. */
  playText(text: string | null | undefined, speaker?: string | null): boolean {
    if (!text?.trim()) { this.stop(); return false; }
    const utterances = (this.utteranceIndex.get(exactText(text)) ?? []).filter(item =>
      !speaker || (item.speaker && speakerKey(item.speaker) === speakerKey(speaker)));
    if (utterances.length > 1) return this.unavailable(text, speaker ?? null);
    if (utterances.length === 1) {
      const utterance = utterances[0];
      if (this.utteranceId === utterance.id && this.current && this.status.enabled) return true;
      this.clearPlayback();
      this.utteranceId = utterance.id;
      const sequence = utterance.lineIds.map(id => this.lines.get(id)!);
      this.queue = sequence.slice(1);
      return this.begin(sequence[0]);
    }
    const candidates = this.textIndex.get(exactText(text)) ?? [];
    const matches = speaker
      ? candidates.filter(line => speakerKey(line.speaker) === speakerKey(speaker))
      : candidates;
    // Ambiguous dialogue must remain subtitles, never acquire an arbitrary voice.
    if (matches.length !== 1) return this.unavailable(text, speaker ?? null);
    return this.play(matches[0].id);
  }

  /** Explicit multi-line conversations can queue; ordinary UI narration uses playText. */
  queueLine(id: string): boolean {
    const line = this.lines.get(id);
    if (!line || this.disposed || !this.status.enabled) return false;
    if (!this.current && !this.gapPending) return this.begin(line);
    if (this.current?.line.id === id || this.queue.some(item => item.id === id)) return true;
    this.queue.push(line);
    return true;
  }

  stop(): void {
    this.clearPlayback();
    this.update({ state: this.status.enabled ? 'idle' : 'muted', lineId: null, text: null, speaker: null });
  }

  setScene(scene: string): void {
    if (scene === this.scene) return;
    this.scene = scene;
    this.stop();
  }

  setEnabled(enabled: boolean): void {
    if (enabled === this.status.enabled) return;
    this.status.enabled = enabled;
    this.stop();
  }

  setVolume(volume: number): void {
    if (!Number.isFinite(volume)) return;
    this.status.volume = Math.min(1, Math.max(0, volume));
    if (this.current) this.current.audio.volume = this.status.volume;
    this.update({});
  }

  dispose(): void {
    this.stop();
    this.disposed = true;
    this.visibility?.removeEventListener('visibilitychange', this.onVisibilityChange);
    this.listeners.clear();
  }

  private unavailable(text: string | null = null, speaker: string | null = null): false {
    this.clearPlayback();
    this.update({ state: this.status.enabled ? 'unavailable' : 'muted', lineId: null, text, speaker });
    return false;
  }

  private begin(line: PlaybackItem): boolean {
    if (this.disposed || !this.status.enabled) return false;
    const url = line.effect ? this.options.resolveEffectUrl?.(line.file) : this.options.resolveUrl(line.file);
    if (!url) return this.unavailable(line.text, line.speaker);
    let audio: SpeechAudio;
    try {
      audio = this.options.createAudio ? this.options.createAudio() : new Audio();
      audio.preload = 'auto';
      audio.src = url;
      audio.volume = this.status.volume;
    } catch {
      this.update({ state: 'error', lineId: line.id, text: line.text, speaker: line.speaker });
      return false;
    }
    const ticket = ++this.ticket;
    this.current = { line, audio, ticket };
    audio.onended = () => this.finish(ticket, false);
    audio.onerror = () => this.finish(ticket, true);
    this.update({ state: 'loading', lineId: line.id, text: line.text, speaker: line.speaker });
    if (this.visibility?.hidden) this.update({ state: 'paused' });
    else this.startCurrent();
    return true;
  }

  private startCurrent(): void {
    const current = this.current;
    if (!current || this.visibility?.hidden || !this.status.enabled) return;
    this.clearLoadTimer();
    const attempt = ++this.playAttempt;
    this.update({ state: 'loading' });
    this.loadTimer = setTimeout(() => this.finish(current.ticket, true), this.options.loadTimeoutMs ?? 20000);
    try {
      void current.audio.play().then(() => {
        if (this.current !== current || this.playAttempt !== attempt) return;
        this.clearLoadTimer();
        // A pending play promise can resolve after the tab has been hidden.
        if (this.visibility?.hidden) {
          current.audio.pause();
          this.update({ state: 'paused' });
        } else this.update({ state: 'playing' });
      }).catch(() => {
        if (this.current !== current || this.playAttempt !== attempt) return;
        if (this.visibility?.hidden) {
          this.clearLoadTimer();
          this.update({ state: 'paused' });
        } else this.finish(current.ticket, true);
      });
    } catch { this.finish(current.ticket, true); }
  }

  private finish(ticket: number, error: boolean): void {
    if (!this.current || this.current.ticket !== ticket) return;
    const gap = error ? 0 : this.current.line.gapAfterMs ?? 0;
    this.releaseCurrent();
    if (gap > 0 && this.queue.length) {
      this.gapPending = true;
      this.gapMs = gap;
      this.update({ state: this.visibility?.hidden ? 'paused' : 'playing', lineId: null, text: null, speaker: null });
      this.scheduleGap();
      return;
    }
    this.advance(error);
  }

  private advance(error = false): void {
    const next = this.queue.shift();
    if (next) this.begin(next);
    else {
      this.utteranceId = null;
      this.update({ state: error ? 'error' : 'idle', lineId: null, text: null, speaker: null });
    }
  }

  private scheduleGap(): void {
    if (this.gapTimer !== null) clearTimeout(this.gapTimer);
    this.gapTimer = null;
    if (!this.gapPending || this.visibility?.hidden) return;
    const ticket = this.ticket;
    this.gapTimer = setTimeout(() => {
      this.gapTimer = null;
      if (ticket !== this.ticket || !this.gapPending) return;
      this.gapPending = false;
      this.advance();
    }, this.gapMs);
  }

  private onVisibilityChange = (): void => {
    if (this.gapPending) {
      this.scheduleGap();
      this.update({ state: this.visibility?.hidden ? 'paused' : 'playing' });
      return;
    }
    if (!this.current) return;
    if (this.visibility?.hidden) {
      ++this.playAttempt;
      this.clearLoadTimer();
      this.current.audio.pause();
      this.update({ state: 'paused' });
    } else this.startCurrent();
  };

  private clearLoadTimer(): void {
    if (this.loadTimer !== null) clearTimeout(this.loadTimer);
    this.loadTimer = null;
  }

  private releaseCurrent(): void {
    ++this.playAttempt;
    this.clearLoadTimer();
    const old = this.current;
    this.current = null;
    if (!old) return;
    old.audio.onended = null;
    old.audio.onerror = null;
    old.audio.pause();
    old.audio.src = '';
  }

  private clearPlayback(): void {
    ++this.ticket;
    this.queue = [];
    this.utteranceId = null;
    if (this.gapTimer !== null) clearTimeout(this.gapTimer);
    this.gapTimer = null;
    this.gapPending = false;
    this.releaseCurrent();
  }

  private update(update: Partial<SpeechStatus>): void {
    this.status = { ...this.status, ...update };
    for (const listener of this.listeners) listener(this.getStatus());
  }
}
