/**
 * OMLAL background music — a punchy, original party groove generated with Web Audio.
 * Driving kick/snare, chord stabs, bass and an arpeggio. No audio files, no licences.
 * Starts only after a user gesture, as browsers require.
 */

type AudioConstructor = typeof AudioContext;
type AudioWindow = {
  AudioContext?: AudioConstructor;
  webkitAudioContext?: AudioConstructor;
};

interface Chord {
  notes: [number, number, number];
  bass: number;
}

const PROGRESSION: Chord[] = [
  { notes: [57, 60, 64], bass: 45 }, // Am
  { notes: [53, 57, 60], bass: 41 }, // F
  { notes: [52, 55, 60], bass: 48 }, // C
  { notes: [55, 59, 62], bass: 43 }, // G
];

const STEP_MS = 200;
const BEATS_PER_BAR = 8;

function frequency(midi: number): number {
  return 440 * Math.pow(2, (midi - 69) / 12);
}

class BackgroundMusic {
  private ctx: AudioContext | null = null;
  private master: GainNode | null = null;
  private noise: AudioBuffer | null = null;
  private timer: number | null = null;
  private step = 0;
  private enabled = false;
  private volume = 0.45;

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (this.ctx) return this.ctx;
    const scope = window as unknown as AudioWindow;
    const Ctor = scope.AudioContext ?? scope.webkitAudioContext;
    if (!Ctor) return null;
    try {
      const ctx = new Ctor();
      const compressor = ctx.createDynamicsCompressor();
      compressor.threshold.value = -14;
      compressor.knee.value = 12;
      compressor.ratio.value = 5;
      compressor.attack.value = 0.003;
      compressor.release.value = 0.18;

      const master = ctx.createGain();
      master.gain.value = this.volume * 0.6;
      master.connect(compressor);
      compressor.connect(ctx.destination);

      const noise = ctx.createBuffer(1, Math.ceil(ctx.sampleRate * 0.25), ctx.sampleRate);
      const data = noise.getChannelData(0);
      for (let i = 0; i < data.length; i += 1) data[i] = Math.random() * 2 - 1;

      this.ctx = ctx;
      this.master = master;
      this.noise = noise;
      return ctx;
    } catch {
      return null;
    }
  }

  /** Call from a user gesture so the browser permits playback. */
  async unlock(): Promise<void> {
    if (!this.enabled) return;
    const ctx = this.ensureContext();
    if (!ctx) return;
    try {
      if (ctx.state === 'suspended') await ctx.resume();
    } catch {
      return;
    }
    if (this.timer !== null) return;
    this.timer = window.setInterval(() => this.tick(), STEP_MS);
    this.tick();
  }

  setEnabled(enabled: boolean, volume: number): void {
    this.enabled = enabled;
    this.volume = volume;
    if (this.master && this.ctx) {
      this.master.gain.setTargetAtTime(volume * 0.6, this.ctx.currentTime, 0.06);
    }
    if (!enabled) this.stop();
  }

  stop(): void {
    if (this.timer !== null) {
      window.clearInterval(this.timer);
      this.timer = null;
    }
    if (this.ctx && this.ctx.state === 'running') {
      void this.ctx.suspend().catch(() => undefined);
    }
  }

  private tone(
    midi: number,
    offset: number,
    duration: number,
    type: OscillatorType,
    peak: number,
  ): void {
    if (!this.ctx || !this.master) return;
    const ctx = this.ctx;
    const start = ctx.currentTime + offset;
    const oscillator = ctx.createOscillator();
    const gain = ctx.createGain();
    oscillator.type = type;
    oscillator.frequency.setValueAtTime(frequency(midi), start);
    gain.gain.setValueAtTime(0.0001, start);
    gain.gain.exponentialRampToValueAtTime(peak, start + 0.008);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);
    oscillator.connect(gain);
    gain.connect(this.master);
    oscillator.start(start);
    oscillator.stop(start + duration + 0.02);
  }

  private kick(offset: number): void {
    if (!this.ctx || !this.master) return;
    const ctx = this.ctx;
    const start = ctx.currentTime + offset;
    const oscillator = ctx.createOscillator();
    const gain = ctx.createGain();
    oscillator.type = 'sine';
    oscillator.frequency.setValueAtTime(150, start);
    oscillator.frequency.exponentialRampToValueAtTime(48, start + 0.14);
    gain.gain.setValueAtTime(0.85, start);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.2);
    oscillator.connect(gain);
    gain.connect(this.master);
    oscillator.start(start);
    oscillator.stop(start + 0.22);
  }

  private noiseHit(offset: number, duration: number, frequencyHz: number, peak: number): void {
    if (!this.ctx || !this.master || !this.noise) return;
    const ctx = this.ctx;
    const start = ctx.currentTime + offset;
    const source = ctx.createBufferSource();
    const filter = ctx.createBiquadFilter();
    const gain = ctx.createGain();
    source.buffer = this.noise;
    filter.type = 'highpass';
    filter.frequency.value = frequencyHz;
    gain.gain.setValueAtTime(peak, start);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);
    source.connect(filter);
    filter.connect(gain);
    gain.connect(this.master);
    source.start(start);
    source.stop(start + duration + 0.01);
  }

  private tick(): void {
    if (!this.enabled || !this.ctx) return;
    const barIndex = Math.floor(this.step / BEATS_PER_BAR) % PROGRESSION.length;
    const beat = this.step % BEATS_PER_BAR;
    const chord = PROGRESSION[barIndex]!;

    // Rhythm section.
    if (beat === 0 || beat === 4) this.kick(0);
    if (beat === 2 || beat === 6) this.noiseHit(0, 0.14, 1400, 0.42);
    this.noiseHit(0, 0.035, 6500, beat % 2 === 0 ? 0.14 : 0.24);

    // Bass and chord stabs.
    if (beat % 2 === 0) this.tone(chord.bass, 0, 0.34, 'triangle', 0.36);
    if (beat === 0 || beat === 4) {
      for (const note of chord.notes) this.tone(note, 0, 0.3, 'sawtooth', 0.09);
    }

    // Bright arpeggio on every step.
    const arpIndex = [0, 1, 2, 1, 0, 2, 1, 2][beat] ?? 0;
    this.tone(chord.notes[arpIndex]! + 12, 0, 0.18, 'triangle', 0.2);

    this.step += 1;
  }
}

export const music = new BackgroundMusic();
