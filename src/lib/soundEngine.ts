/**
 * Lightweight synthetic Web Audio API UI sound engine + voice-clip hook
 * for ∫ KurokuMATH. Zero external sound files required.
 */

const MUTE_STORAGE_KEY = "kurokumath:audioMuted";

class SoundEngine {
  private ctx: AudioContext | null = null;
  private muted = false;
  private hydrated = false;
  private typewriterEnabled = true;
  private lastTickTime = 0;
  private activeVoiceAudio: HTMLAudioElement | null = null;

  private hydratePreferences() {
    if (this.hydrated || typeof window === "undefined") return;
    this.hydrated = true;
    try {
      const saved = window.localStorage.getItem(MUTE_STORAGE_KEY);
      if (saved === "true") {
        this.muted = true;
      }
    } catch {
      // Ignore storage access failures in private browsing modes
    }
  }

  private getContext(): AudioContext | null {
    if (typeof window === "undefined") return null;
    this.hydratePreferences();
    if (this.muted) return null;

    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return null;
      try {
        this.ctx = new AudioCtx();
      } catch {
        return null;
      }
    }

    if (this.ctx.state === "suspended") {
      this.ctx.resume().catch(() => {});
    }

    return this.ctx;
  }

  public isMuted(): boolean {
    this.hydratePreferences();
    return this.muted;
  }

  public setMuted(nextMuted: boolean): void {
    this.hydrated = true;
    this.muted = nextMuted;
    if (nextMuted) {
      this.stopVoice();
    }
    if (typeof window !== "undefined") {
      try {
        window.localStorage.setItem(MUTE_STORAGE_KEY, String(nextMuted));
      } catch {
        // Ignore storage write errors
      }
    }
  }

  public toggleMuted(): boolean {
    const next = !this.isMuted();
    this.setMuted(next);
    return next;
  }

  public isTypewriterTickEnabled(): boolean {
    return this.typewriterEnabled;
  }

  public setTypewriterTickEnabled(enabled: boolean): void {
    this.typewriterEnabled = enabled;
  }

  /**
   * Extremely quiet, soft paper/graphite typewriter tap (throttled so fast typing stays serene).
   */
  public playTypewriterTick(): void {
    if (!this.typewriterEnabled) return;
    const nowMs = typeof performance !== "undefined" ? performance.now() : Date.now();
    if (nowMs - this.lastTickTime < 54) return;
    this.lastTickTime = nowMs;

    const ctx = this.getContext();
    if (!ctx || ctx.state !== "running") return;

    const t = ctx.currentTime;
    const osc = ctx.createOscillator();
    const filter = ctx.createBiquadFilter();
    const gain = ctx.createGain();

    // Subtle organic pitch jitter around ~590 Hz
    const baseFreq = 570 + Math.random() * 55;
    osc.type = "triangle";
    osc.frequency.setValueAtTime(baseFreq, t);
    osc.frequency.exponentialRampToValueAtTime(baseFreq * 0.72, t + 0.022);

    filter.type = "lowpass";
    filter.frequency.setValueAtTime(1250, t);

    gain.gain.setValueAtTime(0.0001, t);
    gain.gain.linearRampToValueAtTime(0.012, t + 0.004);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.026);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);

    osc.start(t);
    osc.stop(t + 0.03);
  }

  /**
   * Warm, concise two-note editorial chime for correct answers.
   */
  public playCorrectChime(): void {
    const ctx = this.getContext();
    if (!ctx) return;

    const t = ctx.currentTime;
    const notes = [
      { freq: 523.25, delay: 0, peak: 0.075, duration: 0.28 }, // C5
      { freq: 659.25, delay: 0.072, peak: 0.08, duration: 0.36 }, // E5
    ];

    for (const note of notes) {
      const start = t + note.delay;
      const osc = ctx.createOscillator();
      const overtone = ctx.createOscillator();
      const filter = ctx.createBiquadFilter();
      const gain = ctx.createGain();
      const overtoneGain = ctx.createGain();

      osc.type = "sine";
      osc.frequency.setValueAtTime(note.freq, start);

      overtone.type = "triangle";
      overtone.frequency.setValueAtTime(note.freq * 2, start);
      overtoneGain.gain.setValueAtTime(0.16, start);

      filter.type = "lowpass";
      filter.frequency.setValueAtTime(2400, start);

      gain.gain.setValueAtTime(0.0001, start);
      gain.gain.linearRampToValueAtTime(note.peak, start + 0.012);
      gain.gain.exponentialRampToValueAtTime(0.0001, start + note.duration);

      osc.connect(filter);
      overtone.connect(overtoneGain);
      overtoneGain.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);

      osc.start(start);
      overtone.start(start);
      osc.stop(start + note.duration + 0.02);
      overtone.stop(start + note.duration + 0.02);
    }
  }

  /**
   * Soft, muffled low wooden thud for wrong answers (calm, never harsh).
   */
  public playWrongThud(): void {
    const ctx = this.getContext();
    if (!ctx) return;

    const t = ctx.currentTime;
    const osc = ctx.createOscillator();
    const filter = ctx.createBiquadFilter();
    const gain = ctx.createGain();

    osc.type = "sine";
    osc.frequency.setValueAtTime(152, t);
    osc.frequency.exponentialRampToValueAtTime(84, t + 0.14);

    filter.type = "lowpass";
    filter.frequency.setValueAtTime(300, t);

    gain.gain.setValueAtTime(0.0001, t);
    gain.gain.linearRampToValueAtTime(0.095, t + 0.01);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.16);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);

    osc.start(t);
    osc.stop(t + 0.18);
  }

  /**
   * Delicate airy pop + soft shimmer for `+♥` affection gains.
   */
  public playAffectionPop(): void {
    const ctx = this.getContext();
    if (!ctx) return;

    const t = ctx.currentTime;

    // Gentle upward pop
    const popOsc = ctx.createOscillator();
    const popGain = ctx.createGain();
    popOsc.type = "sine";
    popOsc.frequency.setValueAtTime(420, t);
    popOsc.frequency.exponentialRampToValueAtTime(760, t + 0.075);

    popGain.gain.setValueAtTime(0.0001, t);
    popGain.gain.linearRampToValueAtTime(0.055, t + 0.01);
    popGain.gain.exponentialRampToValueAtTime(0.0001, t + 0.095);

    popOsc.connect(popGain);
    popGain.connect(ctx.destination);
    popOsc.start(t);
    popOsc.stop(t + 0.11);

    // Subtle crystalline shimmer tail
    const sparkleOsc = ctx.createOscillator();
    const sparkleGain = ctx.createGain();
    sparkleOsc.type = "sine";
    sparkleOsc.frequency.setValueAtTime(1046.5, t + 0.045);

    sparkleGain.gain.setValueAtTime(0.0001, t + 0.045);
    sparkleGain.gain.linearRampToValueAtTime(0.028, t + 0.06);
    sparkleGain.gain.exponentialRampToValueAtTime(0.0001, t + 0.22);

    sparkleOsc.connect(sparkleGain);
    sparkleGain.connect(ctx.destination);
    sparkleOsc.start(t + 0.045);
    sparkleOsc.stop(t + 0.24);
  }

  /**
   * Voice-acting hook: automatically plays a StoryNode's optional `voiceUrl`
   * when present and audio is unmuted. Fails silently if blocked or missing.
   */
  public playVoice(url?: string): void {
    this.stopVoice();
    if (!url || typeof window === "undefined") return;
    this.hydratePreferences();
    if (this.muted) return;

    try {
      const audio = new window.Audio(url);
      audio.volume = 0.88;
      this.activeVoiceAudio = audio;
      audio.play().catch(() => {
        // Autoplay restriction or missing clip: degrade gracefully with zero console noise
      });
    } catch {
      // Ignore audio construction failures
    }
  }

  public stopVoice(): void {
    if (!this.activeVoiceAudio) return;
    try {
      this.activeVoiceAudio.pause();
      this.activeVoiceAudio.currentTime = 0;
    } catch {
      // Ignore cleanup errors
    }
    this.activeVoiceAudio = null;
  }
}

export const soundEngine = new SoundEngine();
