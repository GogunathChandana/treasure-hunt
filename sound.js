// Web Audio API synthesizer for crisp, zero-dependency game sound effects

class SoundManager {
  constructor() {
    this.ctx = null;
    this.enabled = true;
  }

  setEnabled(value) {
    this.enabled = Boolean(value);
  }

  getContext() {
    if (!this.enabled) return null;
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  playTone(freq, duration = 0.12, type = 'sine', volume = 0.12, delay = 0) {
    const ctx = this.getContext();
    if (!ctx) return;

    const now = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);

    gain.gain.setValueAtTime(0.001, now);
    gain.gain.exponentialRampToValueAtTime(volume, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  click() {
    this.playTone(540, 0.07, 'triangle', 0.08);
  }

  collect() {
    this.playTone(587.33, 0.1, 'sine', 0.12, 0);
    this.playTone(880, 0.16, 'sine', 0.12, 0.07);
  }

  hint() {
    this.playTone(523.25, 0.12, 'triangle', 0.1, 0);
    this.playTone(659.25, 0.16, 'triangle', 0.1, 0.09);
  }

  success() {
    this.playTone(523.25, 0.12, 'sine', 0.13, 0);
    this.playTone(659.25, 0.12, 'sine', 0.13, 0.09);
    this.playTone(783.99, 0.22, 'sine', 0.14, 0.18);
  }

  error() {
    this.playTone(220, 0.15, 'sawtooth', 0.09, 0);
    this.playTone(175, 0.2, 'sawtooth', 0.09, 0.12);
  }

  levelUnlock() {
    const notes = [440, 554.37, 659.25, 880];
    notes.forEach((n, idx) => {
      this.playTone(n, 0.18, 'triangle', 0.13, idx * 0.08);
    });
  }

  victory() {
    const fanfare = [523.25, 659.25, 783.99, 1046.5, 783.99, 1046.5];
    const times = [0, 0.11, 0.22, 0.34, 0.52, 0.65];
    fanfare.forEach((freq, i) => {
      this.playTone(freq, i === fanfare.length - 1 ? 0.45 : 0.15, 'triangle', 0.15, times[i]);
    });
  }

  gameOver() {
    const notes = [392, 349.23, 311.13, 261.63];
    notes.forEach((n, idx) => {
      this.playTone(n, 0.25, 'sine', 0.12, idx * 0.16);
    });
  }
}

export const sound = new SoundManager();
