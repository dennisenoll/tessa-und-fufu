import { SFX } from './types';
import { MusicTrackKey } from './musicSelector';

// Vite-Glob: all MP3s in src/music/ become inline URLs (single-file build) or
// hashed asset URLs (multi-file build). Key shape: '../music/<name>.mp3'.
const musicUrls = import.meta.glob<string>('./music/*.mp3', {
  eager: true,
  query: '?url',
  import: 'default',
});

function resolveMusicUrl(key: MusicTrackKey): string | null {
  return musicUrls[`./music/${key}.mp3`] ?? null;
}

/** Generic lookup for non-MusicTrackKey samples (e.g. one-shot SFX MP3s
 *  like tessa-bark, fufu-bark — same glob as music tracks, different
 *  semantics). */
function resolveSampleUrl(name: string): string | null {
  return musicUrls[`./music/${name}.mp3`] ?? null;
}

const MUSIC_VOLUME = 0.42;
const MUSIC_FADE_IN_MS = 800;
const MUSIC_FADE_OUT_MS = 600;

const TEMPO = 92;
const STEPS_PER_BAR = 16;
const TOTAL_STEPS = STEPS_PER_BAR * 4;
const STEP_DURATION = 60 / TEMPO / 4;

type NotePattern = (number | null)[];

function makePattern(size = TOTAL_STEPS): NotePattern {
  return new Array(size).fill(null);
}

const LEAD_MINOR = makePattern();
LEAD_MINOR[0] = 880.0;
LEAD_MINOR[4] = 698.46;
LEAD_MINOR[8] = 587.33;
LEAD_MINOR[12] = 659.25;
LEAD_MINOR[16] = 698.46;
LEAD_MINOR[20] = 587.33;
LEAD_MINOR[24] = 466.16;
LEAD_MINOR[28] = 523.25;
LEAD_MINOR[32] = 880.0;
LEAD_MINOR[36] = 698.46;
LEAD_MINOR[40] = 880.0;
LEAD_MINOR[44] = 1046.5;
LEAD_MINOR[48] = 880.0;
LEAD_MINOR[52] = 659.25;
LEAD_MINOR[56] = 554.37;
LEAD_MINOR[60] = 587.33;

const BASS_MINOR = makePattern();
BASS_MINOR[0] = 146.83;
BASS_MINOR[8] = 220.0;
BASS_MINOR[16] = 116.54;
BASS_MINOR[24] = 174.61;
BASS_MINOR[32] = 174.61;
BASS_MINOR[40] = 130.81;
BASS_MINOR[48] = 110.0;
BASS_MINOR[56] = 164.81;

const ARP_MINOR = makePattern();
const dmArp = [293.66, 349.23, 440, 349.23, 293.66, 349.23, 440, 349.23];
const bbArp = [233.08, 293.66, 349.23, 293.66, 233.08, 293.66, 349.23, 293.66];
const fArp = [174.61, 220, 261.63, 220, 174.61, 220, 261.63, 220];
const aArp = [220, 277.18, 329.63, 277.18, 220, 277.18, 329.63, 277.18];
for (let i = 0; i < 8; i++) ARP_MINOR[i * 2] = dmArp[i];
for (let i = 0; i < 8; i++) ARP_MINOR[16 + i * 2] = bbArp[i];
for (let i = 0; i < 8; i++) ARP_MINOR[32 + i * 2] = fArp[i];
for (let i = 0; i < 8; i++) ARP_MINOR[48 + i * 2] = aArp[i];

const LEAD_MAJOR = makePattern();
LEAD_MAJOR[0] = 880.0;
LEAD_MAJOR[4] = 739.99;
LEAD_MAJOR[8] = 587.33;
LEAD_MAJOR[12] = 659.25;
LEAD_MAJOR[16] = 783.99;
LEAD_MAJOR[20] = 587.33;
LEAD_MAJOR[24] = 493.88;
LEAD_MAJOR[28] = 587.33;
LEAD_MAJOR[32] = 880.0;
LEAD_MAJOR[36] = 739.99;
LEAD_MAJOR[40] = 880.0;
LEAD_MAJOR[44] = 1174.66;
LEAD_MAJOR[48] = 880.0;
LEAD_MAJOR[52] = 739.99;
LEAD_MAJOR[56] = 659.25;
LEAD_MAJOR[60] = 587.33;

const BASS_MAJOR = makePattern();
BASS_MAJOR[0] = 146.83;
BASS_MAJOR[8] = 220.0;
BASS_MAJOR[16] = 98.0;
BASS_MAJOR[24] = 146.83;
BASS_MAJOR[32] = 110.0;
BASS_MAJOR[40] = 164.81;
BASS_MAJOR[48] = 146.83;
BASS_MAJOR[56] = 220.0;

const ARP_MAJOR = makePattern();
const dMajArp = [293.66, 369.99, 440, 369.99, 293.66, 369.99, 440, 369.99];
const gMajArp = [196.0, 246.94, 293.66, 246.94, 196.0, 246.94, 293.66, 246.94];
const aMajArp = [220, 277.18, 329.63, 277.18, 220, 277.18, 329.63, 277.18];
for (let i = 0; i < 8; i++) ARP_MAJOR[i * 2] = dMajArp[i];
for (let i = 0; i < 8; i++) ARP_MAJOR[16 + i * 2] = gMajArp[i];
for (let i = 0; i < 8; i++) ARP_MAJOR[32 + i * 2] = aMajArp[i];
for (let i = 0; i < 8; i++) ARP_MAJOR[48 + i * 2] = dMajArp[i];

const RÖCHEL_BASS = makePattern();
for (let bar = 0; bar < 4; bar++) {
  RÖCHEL_BASS[bar * 16] = 146.83;
  RÖCHEL_BASS[bar * 16 + 8] = 155.56;
}

const KICK = new Array(TOTAL_STEPS).fill(false);
const SNARE = new Array(TOTAL_STEPS).fill(false);
const HAT = new Array(TOTAL_STEPS).fill(false);
for (let bar = 0; bar < 4; bar++) {
  KICK[bar * 16] = true;
  KICK[bar * 16 + 8] = true;
  SNARE[bar * 16 + 4] = true;
  SNARE[bar * 16 + 12] = true;
  for (let s = 0; s < 16; s += 2) HAT[bar * 16 + s] = true;
}

export class AudioEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  /** Common parent for ALL music sources (chiptune and MP3) — fades together
   *  on setMusicOn so the toggle works regardless of which path is active. */
  private musicMasterGain: GainNode | null = null;
  /** Chiptune music gain — kept around for the legacy procedural path, but
   *  the scheduler is no longer started in start(). */
  private musicGain: GainNode | null = null;
  private sfxGain: GainNode | null = null;
  private currentStep = 0;
  private nextNoteTime = 0;
  private timer: number | null = null;
  private musicOn = true;
  private outroActive = false;
  private röchelieuMode = false;
  private noiseBuffer: AudioBuffer | null = null;

  // --- MP3 track state ---
  private currentTrack: MusicTrackKey | null = null;
  private currentSource: AudioBufferSourceNode | null = null;
  private currentTrackGain: GainNode | null = null;
  private trackBuffers: Map<MusicTrackKey, AudioBuffer> = new Map();
  /** Set during async fetch+decode to prevent races between fast state flips. */
  private loadingTrack: MusicTrackKey | null = null;

  // --- One-shot sample state (bark MP3s and similar) ---
  private sampleBuffers: Map<string, AudioBuffer> = new Map();
  private sampleLoading: Set<string> = new Set();

  start(): void {
    if (this.ctx) return;
    const AnyAudio =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext })
        .webkitAudioContext;
    this.ctx = new AnyAudio();
    this.masterGain = this.ctx.createGain();
    this.masterGain.gain.value = 0.5;
    this.masterGain.connect(this.ctx.destination);
    // Music master sits between individual music sources and the master.
    // Both chiptune and MP3 routes feed into it.
    this.musicMasterGain = this.ctx.createGain();
    this.musicMasterGain.gain.value = this.musicOn ? 1 : 0;
    this.musicMasterGain.connect(this.masterGain);
    this.musicGain = this.ctx.createGain();
    this.musicGain.gain.value = 0.45;
    this.musicGain.connect(this.musicMasterGain);
    this.sfxGain = this.ctx.createGain();
    this.sfxGain.gain.value = 0.65;
    this.sfxGain.connect(this.masterGain);

    const sampleRate = this.ctx.sampleRate;
    const buf = this.ctx.createBuffer(1, sampleRate * 0.6, sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
    this.noiseBuffer = buf;

    this.nextNoteTime = this.ctx.currentTime + 0.05;
    // Chiptune scheduler intentionally NOT started — MP3 tracks own music now.
    // To revive chiptune (e.g. as a fallback or nostalgic toggle), uncomment:
    //   this.timer = window.setInterval(() => this.schedule(), 25);

    // Preload bark samples so the first bell-action has no decode lag.
    void this.preloadSample('tessa-bark');
    void this.preloadSample('fufu-bark');
  }

  stop(): void {
    if (this.timer) window.clearInterval(this.timer);
    this.timer = null;
    if (this.currentSource) {
      try {
        this.currentSource.stop();
      } catch {
        // already stopped
      }
      this.currentSource = null;
    }
    this.currentTrackGain = null;
    this.currentTrack = null;
    if (this.ctx) {
      this.ctx.close();
      this.ctx = null;
    }
  }

  setMusicOn(on: boolean): void {
    this.musicOn = on;
    if (this.musicMasterGain && this.ctx) {
      this.musicMasterGain.gain.setTargetAtTime(
        on ? 1 : 0,
        this.ctx.currentTime,
        0.05,
      );
    }
  }

  /**
   * @deprecated Music mode is now state-driven via setMusicTrack() — chiptune
   * scheduler is no longer running. Kept as a no-op so existing call sites in
   * App.tsx don't break. Internal flag is still updated for the case that a
   * future toggle revives the chiptune path.
   */
  setRöchelieuMode(on: boolean): void {
    this.röchelieuMode = on;
  }

  /** @deprecated See setRöchelieuMode. */
  startOutro(): void {
    this.outroActive = true;
  }

  /** @deprecated See setRöchelieuMode. */
  resetMode(): void {
    this.outroActive = false;
    this.röchelieuMode = false;
  }

  /**
   * Switch to the given music track, crossfading from the current one.
   * Pass null to fade out without starting anything new.
   * Loads MP3 buffers lazily and caches them, so subsequent switches are
   * instant. Re-entrant: if called again before the previous fetch completes,
   * the older request is abandoned.
   */
  async setMusicTrack(key: MusicTrackKey | null): Promise<void> {
    if (!this.ctx || !this.musicMasterGain) return;
    if (key === this.currentTrack && key === this.loadingTrack) return;
    if (key === this.currentTrack && this.currentSource) return;

    // Mark intent first so a stale fetch can detect that it's been superseded.
    this.loadingTrack = key;

    // Fade out & schedule stop of the currently playing source.
    if (this.currentSource && this.currentTrackGain) {
      const oldSource = this.currentSource;
      const oldGain = this.currentTrackGain;
      const now = this.ctx.currentTime;
      const fadeSec = MUSIC_FADE_OUT_MS / 1000;
      try {
        oldGain.gain.cancelScheduledValues(now);
        oldGain.gain.setValueAtTime(oldGain.gain.value, now);
        oldGain.gain.linearRampToValueAtTime(0, now + fadeSec);
      } catch {
        // ignore — ramp setup is best-effort
      }
      window.setTimeout(() => {
        try {
          oldSource.stop();
        } catch {
          // already stopped
        }
        try {
          oldSource.disconnect();
          oldGain.disconnect();
        } catch {
          // ignore
        }
      }, MUSIC_FADE_OUT_MS + 100);
    }

    this.currentTrack = key;
    this.currentSource = null;
    this.currentTrackGain = null;

    if (key === null) {
      this.loadingTrack = null;
      return;
    }

    // Resolve URL via Vite glob; if missing we silently leave music off.
    const url = resolveMusicUrl(key);
    if (!url) {
      console.warn(`[audio] music track missing: ${key}`);
      this.loadingTrack = null;
      return;
    }

    // Load & decode (cached). Fetch errors are swallowed — silence is OK.
    let buffer = this.trackBuffers.get(key);
    if (!buffer) {
      try {
        const resp = await fetch(url);
        const arr = await resp.arrayBuffer();
        buffer = await this.ctx.decodeAudioData(arr);
        this.trackBuffers.set(key, buffer);
      } catch (err) {
        console.warn(`[audio] failed to load ${key}`, err);
        if (this.loadingTrack === key) this.loadingTrack = null;
        return;
      }
    }

    // Race-check: if state flipped to another track during the await, abort.
    if (this.currentTrack !== key) return;
    if (!this.ctx || !this.musicMasterGain) return;

    this.playTrackBuffer(key, buffer);
    this.loadingTrack = null;
  }

  /** Internal: actually wires up an AudioBufferSourceNode for a decoded track. */
  private playTrackBuffer(key: MusicTrackKey, buffer: AudioBuffer): void {
    if (!this.ctx || !this.musicMasterGain) return;

    const source = this.ctx.createBufferSource();
    source.buffer = buffer;
    // No hard loop: when the song ends, onended restarts it from the top —
    // but only if the game state still wants this track. Avoids audible
    // loop seams on tracks that weren't authored to loop cleanly.
    source.loop = false;
    source.onended = () => {
      if (this.currentTrack === key && this.currentSource === source) {
        const cached = this.trackBuffers.get(key);
        if (cached) this.playTrackBuffer(key, cached);
      }
    };

    const gain = this.ctx.createGain();
    const now = this.ctx.currentTime;
    const fadeSec = MUSIC_FADE_IN_MS / 1000;
    gain.gain.setValueAtTime(0, now);
    gain.gain.linearRampToValueAtTime(MUSIC_VOLUME, now + fadeSec);

    source.connect(gain);
    gain.connect(this.musicMasterGain);
    source.start();

    this.currentSource = source;
    this.currentTrackGain = gain;
  }

  /** Async-lädt + decoded eine SFX-Sample-MP3 in den Cache. Idempotent:
   *  laufende Loads werden nicht doppelt angestoßen, gecachte Buffers
   *  werden sofort zurückgegeben. */
  private async preloadSample(name: string): Promise<AudioBuffer | null> {
    const cached = this.sampleBuffers.get(name);
    if (cached) return cached;
    if (this.sampleLoading.has(name)) return null;
    if (!this.ctx) return null;
    const url = resolveSampleUrl(name);
    if (!url) return null;

    this.sampleLoading.add(name);
    try {
      const resp = await fetch(url);
      const arr = await resp.arrayBuffer();
      const buf = await this.ctx.decodeAudioData(arr);
      this.sampleBuffers.set(name, buf);
      return buf;
    } catch (err) {
      console.warn(`[audio] failed to load sample ${name}`, err);
      return null;
    } finally {
      this.sampleLoading.delete(name);
    }
  }

  /** Synchroner Play. Wenn Sample noch nicht im Cache: trigger async-load
   *  für den nächsten Klick und gib false zurück (Caller spielt dann das
   *  prozedurale Fallback ab). Wenn Sample da: play one-shot über sfxGain
   *  und gib true zurück. */
  private playSample(name: string, t: number): boolean {
    if (!this.ctx || !this.sfxGain) return false;
    const buf = this.sampleBuffers.get(name);
    if (!buf) {
      // Lazy-load für die nächste Wiedergabe — diese hier ist Fallback.
      void this.preloadSample(name);
      return false;
    }
    const src = this.ctx.createBufferSource();
    src.buffer = buf;
    src.connect(this.sfxGain);
    src.start(t);
    return true;
  }

  private schedule(): void {
    if (!this.ctx || !this.musicGain) return;
    while (this.nextNoteTime < this.ctx.currentTime + 0.12) {
      const step = this.currentStep % TOTAL_STEPS;
      const t = this.nextNoteTime;
      const dim = this.röchelieuMode ? 0.55 : 1;
      const lead = this.outroActive ? LEAD_MAJOR[step] : LEAD_MINOR[step];
      const bass = this.röchelieuMode
        ? RÖCHEL_BASS[step]
        : this.outroActive
          ? BASS_MAJOR[step]
          : BASS_MINOR[step];
      const arp = this.outroActive ? ARP_MAJOR[step] : ARP_MINOR[step];
      if (lead !== null) this.playTone(lead, t, 'square', 0.06, 0.12 * dim);
      if (bass !== null) this.playTone(bass, t, 'triangle', 0.35, 0.22);
      if (arp !== null) this.playTone(arp, t, 'square', 0.05, 0.05 * dim);
      if (KICK[step]) this.playKick(t);
      if (SNARE[step]) this.playSnare(t);
      if (HAT[step]) this.playHat(t, 0.04 * dim);
      this.nextNoteTime += STEP_DURATION;
      this.currentStep++;
    }
  }

  private playTone(
    freq: number,
    time: number,
    type: OscillatorType,
    duration: number,
    velocity: number,
  ): void {
    if (!this.ctx || !this.musicGain) return;
    const osc = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    osc.type = type;
    osc.frequency.value = freq;
    osc.connect(g);
    g.connect(this.musicGain);
    g.gain.setValueAtTime(0, time);
    g.gain.linearRampToValueAtTime(velocity, time + 0.005);
    g.gain.exponentialRampToValueAtTime(0.0001, time + duration);
    osc.start(time);
    osc.stop(time + duration + 0.02);
  }

  private playKick(time: number): void {
    if (!this.ctx || !this.musicGain) return;
    const osc = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(120, time);
    osc.frequency.exponentialRampToValueAtTime(40, time + 0.15);
    g.gain.setValueAtTime(0.4, time);
    g.gain.exponentialRampToValueAtTime(0.001, time + 0.18);
    osc.connect(g);
    g.connect(this.musicGain);
    osc.start(time);
    osc.stop(time + 0.2);
  }

  private playSnare(time: number): void {
    if (!this.ctx || !this.musicGain || !this.noiseBuffer) return;
    const src = this.ctx.createBufferSource();
    src.buffer = this.noiseBuffer;
    const filt = this.ctx.createBiquadFilter();
    filt.type = 'highpass';
    filt.frequency.value = 1000;
    const g = this.ctx.createGain();
    g.gain.setValueAtTime(0.18, time);
    g.gain.exponentialRampToValueAtTime(0.0001, time + 0.12);
    src.connect(filt);
    filt.connect(g);
    g.connect(this.musicGain);
    src.start(time);
    src.stop(time + 0.15);
  }

  private playHat(time: number, vel: number): void {
    if (!this.ctx || !this.musicGain || !this.noiseBuffer) return;
    const src = this.ctx.createBufferSource();
    src.buffer = this.noiseBuffer;
    const filt = this.ctx.createBiquadFilter();
    filt.type = 'highpass';
    filt.frequency.value = 6000;
    const g = this.ctx.createGain();
    g.gain.setValueAtTime(vel, time);
    g.gain.exponentialRampToValueAtTime(0.0001, time + 0.04);
    src.connect(filt);
    filt.connect(g);
    g.connect(this.musicGain);
    src.start(time);
    src.stop(time + 0.05);
  }

  playSFX(type: SFX): void {
    if (!this.ctx || !this.sfxGain) return;
    const t = this.ctx.currentTime;
    switch (type) {
      case 'click':
        this.sfxTone(t, 'square', 880, 880, 0.05, 0.15);
        break;
      case 'bark-tessa':
        if (!this.playSample('tessa-bark', t)) {
          // Procedural fallback (MP3 not yet decoded or missing).
          this.sfxTone(t, 'square', 220, 90, 0.2, 0.3);
        }
        break;
      case 'bark-fufu':
        if (!this.playSample('fufu-bark', t)) {
          this.sfxTone(t, 'square', 520, 240, 0.15, 0.3);
        }
        break;
      case 'pickup': {
        const notes = [523.25, 659.25, 783.99, 1046.5];
        notes.forEach((f, i) =>
          this.sfxTone(t + i * 0.06, 'square', f, f, 0.1, 0.22),
        );
        break;
      }
      case 'success': {
        [523.25, 659.25, 783.99].forEach((f) =>
          this.sfxTone(t, 'square', f, f, 0.25, 0.16),
        );
        break;
      }
      case 'fail':
        this.sfxTone(t, 'square', 660, 440, 0.18, 0.3);
        break;
      case 'hit':
        this.sfxNoise(t, 0.1, 0.35, 4000);
        this.sfxTone(t, 'square', 200, 120, 0.1, 0.3);
        break;
      case 'röchel':
        this.sfxNoise(t, 0.6, 0.35, 800, true);
        break;
      case 'gate-open':
        this.sfxGateOpen(t);
        break;
    }
  }

  private sfxGateOpen(t: number): void {
    if (!this.ctx || !this.sfxGain || !this.noiseBuffer) return;
    const creak = this.ctx.createBufferSource();
    creak.buffer = this.noiseBuffer;
    creak.loop = true;
    const creakFilt = this.ctx.createBiquadFilter();
    creakFilt.type = 'bandpass';
    creakFilt.Q.value = 14;
    creakFilt.frequency.setValueAtTime(420, t);
    creakFilt.frequency.exponentialRampToValueAtTime(180, t + 0.85);
    const creakGain = this.ctx.createGain();
    creakGain.gain.setValueAtTime(0, t);
    creakGain.gain.linearRampToValueAtTime(0.22, t + 0.05);
    creakGain.gain.linearRampToValueAtTime(0.18, t + 0.7);
    creakGain.gain.exponentialRampToValueAtTime(0.001, t + 0.95);
    creak.connect(creakFilt);
    creakFilt.connect(creakGain);
    creakGain.connect(this.sfxGain);
    creak.start(t);
    creak.stop(t + 1.0);

    const wobble = this.ctx.createOscillator();
    const wobbleGain = this.ctx.createGain();
    wobble.type = 'sawtooth';
    wobble.frequency.setValueAtTime(95, t);
    wobble.frequency.exponentialRampToValueAtTime(58, t + 0.85);
    wobbleGain.gain.setValueAtTime(0, t);
    wobbleGain.gain.linearRampToValueAtTime(0.06, t + 0.08);
    wobbleGain.gain.exponentialRampToValueAtTime(0.001, t + 0.9);
    wobble.connect(wobbleGain);
    wobbleGain.connect(this.sfxGain);
    wobble.start(t);
    wobble.stop(t + 0.95);

    const thud = this.ctx.createOscillator();
    const thudGain = this.ctx.createGain();
    thud.type = 'sine';
    thud.frequency.setValueAtTime(70, t + 1.0);
    thud.frequency.exponentialRampToValueAtTime(35, t + 1.18);
    thudGain.gain.setValueAtTime(0.32, t + 1.0);
    thudGain.gain.exponentialRampToValueAtTime(0.001, t + 1.22);
    thud.connect(thudGain);
    thudGain.connect(this.sfxGain);
    thud.start(t + 1.0);
    thud.stop(t + 1.24);
  }

  private sfxTone(
    time: number,
    type: OscillatorType,
    fromFreq: number,
    toFreq: number,
    duration: number,
    velocity: number,
  ): void {
    if (!this.ctx || !this.sfxGain) return;
    const osc = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(fromFreq, time);
    if (fromFreq !== toFreq) {
      osc.frequency.exponentialRampToValueAtTime(toFreq, time + duration);
    }
    g.gain.setValueAtTime(0, time);
    g.gain.linearRampToValueAtTime(velocity, time + 0.01);
    g.gain.exponentialRampToValueAtTime(0.001, time + duration);
    osc.connect(g);
    g.connect(this.sfxGain);
    osc.start(time);
    osc.stop(time + duration + 0.05);
  }

  private sfxNoise(
    time: number,
    duration: number,
    velocity: number,
    cutoff: number,
    sweep = false,
  ): void {
    if (!this.ctx || !this.sfxGain || !this.noiseBuffer) return;
    const src = this.ctx.createBufferSource();
    src.buffer = this.noiseBuffer;
    const filt = this.ctx.createBiquadFilter();
    filt.type = 'lowpass';
    filt.frequency.setValueAtTime(cutoff, time);
    if (sweep) {
      filt.frequency.exponentialRampToValueAtTime(120, time + duration);
    }
    const g = this.ctx.createGain();
    g.gain.setValueAtTime(velocity, time);
    g.gain.exponentialRampToValueAtTime(0.001, time + duration);
    src.connect(filt);
    filt.connect(g);
    g.connect(this.sfxGain);
    src.start(time);
    src.stop(time + duration + 0.05);
  }
}

export const audio = new AudioEngine();
