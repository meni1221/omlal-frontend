/** Original short sound effects synthesised with Web Audio — no audio files. */

type AudioConstructor = typeof AudioContext;
type AudioWindow = {
  AudioContext?: AudioConstructor;
  webkitAudioContext?: AudioConstructor;
};

class SoundEffects {
  private ctx: AudioContext | null = null;
  private enabled = true;

  setEnabled(enabled: boolean): void {
    this.enabled = enabled;
  }

  private context(): AudioContext | null {
    if (!this.enabled || typeof window === 'undefined') return null;
    if (this.ctx) return this.ctx;
    const scope = window as unknown as AudioWindow;
    const Ctor = scope.AudioContext ?? scope.webkitAudioContext;
    if (!Ctor) return null;
    try {
      this.ctx = new Ctor();
      return this.ctx;
    } catch {
      return null;
    }
  }

  private note(
    ctx: AudioContext,
    frequency: number,
    offset: number,
    duration: number,
    type: OscillatorType,
    peak: number,
  ): void {
    const start = ctx.currentTime + offset;
    const oscillator = ctx.createOscillator();
    const gain = ctx.createGain();
    oscillator.type = type;
    oscillator.frequency.setValueAtTime(frequency, start);
    gain.gain.setValueAtTime(0.0001, start);
    gain.gain.exponentialRampToValueAtTime(peak, start + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);
    oscillator.connect(gain);
    gain.connect(ctx.destination);
    oscillator.start(start);
    oscillator.stop(start + duration + 0.02);
  }

  /** A cheerful rising twinkle when the guess earns cards. */
  success(): void {
    const ctx = this.context();
    if (!ctx) return;
    void ctx.resume().catch(() => undefined);
    this.note(ctx, 659.25, 0, 0.16, 'triangle', 0.14);
    this.note(ctx, 783.99, 0.09, 0.16, 'triangle', 0.14);
    this.note(ctx, 1046.5, 0.18, 0.28, 'sine', 0.12);
  }

  /** A soft descending "aww" when the guess misses. */
  failure(): void {
    const ctx = this.context();
    if (!ctx) return;
    void ctx.resume().catch(() => undefined);
    this.note(ctx, 392, 0, 0.18, 'sine', 0.1);
    this.note(ctx, 329.63, 0.12, 0.2, 'sine', 0.09);
    this.note(ctx, 261.63, 0.24, 0.32, 'triangle', 0.08);
  }

  /** A short clock tick for the final ten seconds of a turn. */
  tick(urgent = false): void {
    const ctx = this.context();
    if (!ctx) return;
    void ctx.resume().catch(() => undefined);
    this.note(ctx, urgent ? 1046.5 : 880, 0, 0.06, 'square', 0.08);
  }

  /** A quick flick + tap, like pulling a card off the deck. */
  cardDraw(): void {
    const ctx = this.context();
    if (!ctx) return;
    void ctx.resume().catch(() => undefined);
    this.note(ctx, 880, 0, 0.05, 'square', 0.06);
    this.note(ctx, 587.33, 0.05, 0.09, 'triangle', 0.1);
  }
}

export const sfx = new SoundEffects();
