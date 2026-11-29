/**
 * OMLAL background music — an original, procedurally generated board-game tune.
 * Four chord pads (Am–F–C–G), a soft bass pulse, a plucked arpeggio and a light
 * shaker. No audio files, no licences, works offline. Starts only after a tap.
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

const STEP_MS = 260;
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
  private volume = 0.28;

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (this.ctx) return this.ctx;
    const scope = window as unknown as AudioWindow;
    const Ctor = scope.AudioContext ?? scope.webkitAudioContext;
    if (!Ctor) return null;
    try {
      const ctx = new Ctor();
      const master = ctx.createGain();
      master.gain.value = this.volume * 0.18;
      master.connect(ctx.destination);

      const noise = ctx.createBuffer(1, Math.ceil(ctx.sampleRate * 0.05), ctx.sampleRate);
      const data = noise.getChannelData(0);
      for (let i = 0; i < data.length; i += 1) {
        data[i] = Math.random() * 2 - 1;
      }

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
      this.master.gain.setTargetAtTime(volume * 0.18, this.ctx.currentTime, 0.08);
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
    gain.gain.exponentialRampToValueAtTime(peak, start + Math.min(0.12, duration * 0.25));
    gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);
    oscillator.connect(gain);
    gain.connect(this.master);
    oscillator.start(start);
    oscillator.stop(start + duration + 0.03);
  }

  private shaker(offset: number): void {
    if (!this.ctx || !this.master || !this.noise) return;
    const ctx = this.ctx;
    const start = ctx.currentTime + offset;
    const source = ctx.createBufferSource();
    const filter = ctx.createBiquadFilter();
    const gain = ctx.createGain();
    source.buffer = this.noise;
    filter.type = 'highpass';
    filter.frequency.value = 5200;
    gain.gain.setValueAtTime(0.0001, start);
    gain.gain.exponentialRampToValueAtTime(0.16, start + 0.006);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.045);
    source.connect(filter);
    filter.connect(gain);
    gain.connect(this.master);
    source.start(start);
  }

  private tick(): void {
    if (!this.enabled || !this.ctx) return;
    const barIndex = Math.floor(this.step / BEATS_PER_BAR) % PROGRESSION.length;
    const beat = this.step % BEATS_PER_BAR;
    const chord = PROGRESSION[barIndex]!;
    const barSeconds = (BEATS_PER_BAR * STEP_MS) / 1000;

    if (beat === 0) {
      for (const note of chord.notes) {
        this.tone(note, 0, barSeconds * 0.92, 'sine', 0.1);
      }
    }
    if (beat === 0 || beat === 4) {
      this.tone(chord.bass, 0, 0.55, 'triangle', 0.22);
    }
    if (beat % 2 === 0) {
      const arpIndex = [0, 1, 2, 1][beat / 2] ?? 0;
      this.tone(chord.notes[arpIndex]! + 12, 0, 0.24, 'triangle', 0.11);
    }
    if (beat % 2 === 1) {
      this.shaker(0);
    }
    this.step += 1;
  }
}

export const music = new BackgroundMusic();
