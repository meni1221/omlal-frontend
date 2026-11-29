/**
 * OMLAL background music — a short, original, procedurally generated loop.
 * No external audio file, no license issues, works offline. Browsers only allow
 * playback after a user gesture, so `unlock()` is called from the first tap.
 */

type AudioConstructor = typeof AudioContext;
type AudioWindow = {
  AudioContext?: AudioConstructor;
  webkitAudioContext?: AudioConstructor;
};

class BackgroundMusic {
  private ctx: AudioContext | null = null;
  private master: GainNode | null = null;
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
      master.gain.value = this.volume * 0.12;
      master.connect(ctx.destination);
      this.ctx = ctx;
      this.master = master;
      return ctx;
    } catch {
      return null;
    }
  }

  /** Call from a user gesture (tap/click/key) to satisfy autoplay policies. */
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
    this.timer = window.setInterval(() => this.tick(), 300);
    this.tick();
  }

  setEnabled(enabled: boolean, volume: number): void {
    this.enabled = enabled;
    this.volume = volume;
    if (this.master && this.ctx) {
      this.master.gain.setTargetAtTime(volume * 0.12, this.ctx.currentTime, 0.05);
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

  private tone(frequency: number, duration: number, type: OscillatorType, peak: number): void {
    if (!this.ctx || !this.master) return;
    const now = this.ctx.currentTime;
    const oscillator = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    oscillator.type = type;
    oscillator.frequency.setValueAtTime(frequency, now);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(peak, now + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
    oscillator.connect(gain);
    gain.connect(this.master);
    oscillator.start(now);
    oscillator.stop(now + duration + 0.02);
  }

  private tick(): void {
    if (!this.enabled || !this.ctx) return;
    // C major pentatonic — playful without sounding like any existing theme.
    const melody = [72, 76, 79, 76, 74, 72, 69, 74, 76, 79, 81, 79, 76, 74, 72, 69];
    const note = melody[this.step % melody.length]!;
    const frequency = 440 * Math.pow(2, (note - 69) / 12);
    this.tone(frequency, 0.26, 'triangle', 0.75);

    if (this.step % 4 === 0) {
      this.tone(130.81, 0.5, 'sine', 0.32);
    }
    if (this.step % 8 === 4) {
      this.tone(196.0, 0.42, 'sine', 0.22);
    }
    this.step += 1;
  }
}

export const music = new BackgroundMusic();
