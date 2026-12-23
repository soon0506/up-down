// Zero-dependency Web Audio API party SFX synthesizer with iOS Safari audio unlock

// Tiny valid silent WAV (44-byte header + 1 sample) to help unlock iOS Safari media session
const SILENT_WAV_DATA_URI =
  'data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA';

class SoundEngine {
  private ctx: AudioContext | null = null;
  private enabled = true;
  private unlocked = false;

  setEnabled(enabled: boolean) {
    this.enabled = enabled;
  }

  private getContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext })
          .webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }
    return this.ctx;
  }

  /**
   * Call inside a user click/tap handler to unlock audio on iOS Safari.
   */
  unlock() {
    const ctx = this.getContext();
    if (ctx && ctx.state === 'suspended') {
      void ctx.resume();
    }
    if (!this.unlocked && typeof Audio !== 'undefined') {
      this.unlocked = true;
      try {
        const audio = new Audio(SILENT_WAV_DATA_URI);
        audio.setAttribute('playsinline', 'true');
        audio.volume = 0.01;
        void audio.play().catch(() => {
          // Ignore if autoplay blocked before real gesture
        });
      } catch {
        // Ignore
      }
    }
  }

  private tone(
    freq: number,
    startOffset: number,
    duration: number,
    type: OscillatorType = 'sine',
    gainPeak = 0.22,
    endFreq?: number,
  ) {
    if (!this.enabled) return;
    const ctx = this.getContext();
    if (!ctx) return;

    const now = ctx.currentTime + startOffset;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    if (endFreq !== undefined) {
      osc.frequency.exponentialRampToValueAtTime(endFreq, now + duration);
    }

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(gainPeak, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  playTap() {
    this.tone(540, 0, 0.06, 'triangle', 0.12, 680);
  }

  playCountdownTick(step: number) {
    const freq = step === 1 ? 740 : step === 2 ? 620 : 520;
    this.tone(freq, 0, 0.14, 'triangle', 0.26);
  }

  playGo() {
    this.tone(523.25, 0, 0.18, 'triangle', 0.24);
    this.tone(659.25, 0.06, 0.22, 'triangle', 0.24);
    this.tone(783.99, 0.12, 0.26, 'triangle', 0.26);
    this.tone(1046.5, 0.18, 0.36, 'sine', 0.28);
  }

  playCorrect() {
    // Crisp, celebratory rising ding-dong!
    this.tone(783.99, 0, 0.13, 'triangle', 0.28); // G5
    this.tone(1046.5, 0.09, 0.28, 'sine', 0.32); // C6
    this.tone(1318.51, 0.12, 0.26, 'sine', 0.18); // E6 shimmer
  }

  playPass() {
    // Distinct, friendly downward boop
    this.tone(420, 0, 0.14, 'sawtooth', 0.12, 310);
    this.tone(310, 0.11, 0.18, 'triangle', 0.2, 220);
  }

  playWarningTick() {
    this.tone(880, 0, 0.07, 'square', 0.11);
  }

  playTimeUp() {
    // Energetic game-show end chime
    this.tone(660, 0, 0.18, 'sawtooth', 0.16);
    this.tone(554.37, 0.16, 0.18, 'sawtooth', 0.16);
    this.tone(440, 0.32, 0.45, 'sawtooth', 0.18, 392);
  }

  playFanfare() {
    const notes = [523.25, 659.25, 783.99, 1046.5, 783.99, 1046.5];
    const times = [0, 0.1, 0.2, 0.32, 0.46, 0.58];
    const durs = [0.14, 0.14, 0.14, 0.18, 0.14, 0.48];
    notes.forEach((n, idx) => {
      this.tone(n, times[idx], durs[idx], 'triangle', 0.26);
    });
  }
}

export const soundEngine = new SoundEngine();
