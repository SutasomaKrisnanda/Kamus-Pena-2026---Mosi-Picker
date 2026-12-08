type WebkitAudioWindow = Window & {
  webkitAudioContext?: typeof AudioContext;
};

const MASTER_VOLUME = 0.62;

/**
 * Tiny synthesised sound engine built exclusively on the Web Audio API.
 * No audio files or CDNs are used, so it keeps working without internet.
 */
class SoundEngine {
  private context: AudioContext | null = null;
  private master: GainNode | null = null;
  private reverb: ConvolverNode | null = null;
  private muted = false;

  setMuted(muted: boolean): void {
    this.muted = muted;

    if (!this.context || !this.master) {
      return;
    }

    const now = this.context.currentTime;
    this.master.gain.cancelScheduledValues(now);
    this.master.gain.setValueAtTime(this.master.gain.value, now);
    this.master.gain.linearRampToValueAtTime(muted ? 0 : MASTER_VOLUME, now + 0.12);
  }

  async unlock(): Promise<void> {
    const context = this.ensureContext();
    if (!context) {
      return;
    }

    if (context.state === 'suspended') {
      try {
        await context.resume();
      } catch {
        // The browser can still refuse if this was not a user gesture.
      }
    }
  }

  tick(progress = 0): void {
    if (this.muted) {
      return;
    }

    const context = this.ensureContext();
    if (!context) {
      return;
    }

    const now = context.currentTime + 0.002;
    const oscillator = context.createOscillator();
    const gain = context.createGain();
    const frequency = 1480 - progress * 520;

    oscillator.type = 'triangle';
    oscillator.frequency.setValueAtTime(frequency, now);
    oscillator.frequency.exponentialRampToValueAtTime(Math.max(360, frequency * 0.62), now + 0.055);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(0.1, now + 0.005);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.07);

    oscillator.connect(gain);
    gain.connect(this.master ?? context.destination);
    oscillator.start(now);
    oscillator.stop(now + 0.085);
  }

  click(): void {
    if (this.muted) {
      return;
    }

    const context = this.ensureContext();
    if (!context) {
      return;
    }

    const now = context.currentTime + 0.002;
    const oscillator = context.createOscillator();
    const gain = context.createGain();

    oscillator.type = 'sine';
    oscillator.frequency.setValueAtTime(560, now);
    oscillator.frequency.exponentialRampToValueAtTime(380, now + 0.08);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(0.055, now + 0.008);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.1);

    oscillator.connect(gain);
    gain.connect(this.master ?? context.destination);
    oscillator.start(now);
    oscillator.stop(now + 0.11);

    this.sendToReverb(gain, 0.08);
  }

  whoosh(): void {
    if (this.muted) {
      return;
    }

    const context = this.ensureContext();
    if (!context || !this.master) {
      return;
    }

    const duration = 0.55;
    const buffer = context.createBuffer(1, Math.floor(context.sampleRate * duration), context.sampleRate);
    const data = buffer.getChannelData(0);

    for (let index = 0; index < data.length; index += 1) {
      const progress = index / data.length;
      data[index] = (Math.random() * 2 - 1) * Math.sin(Math.PI * progress) ** 2;
    }

    const source = context.createBufferSource();
    const filter = context.createBiquadFilter();
    const gain = context.createGain();
    const now = context.currentTime + 0.01;

    source.buffer = buffer;
    filter.type = 'bandpass';
    filter.Q.value = 0.8;
    filter.frequency.setValueAtTime(360, now);
    filter.frequency.exponentialRampToValueAtTime(2100, now + 0.2);
    filter.frequency.exponentialRampToValueAtTime(560, now + duration);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(0.15, now + 0.08);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    source.connect(filter);
    filter.connect(gain);
    gain.connect(this.master);
    this.sendToReverb(gain, 0.16);

    source.start(now);
    source.stop(now + duration);
  }

  fanfare(): void {
    if (this.muted) {
      return;
    }

    const context = this.ensureContext();
    if (!context) {
      return;
    }

    const now = context.currentTime + 0.03;

    this.playGong(now);
    this.playChime(now + 0.12, 587.33, 1.15, 0.07);
    this.playChime(now + 0.29, 698.46, 1.1, 0.062);
    this.playChime(now + 0.46, 783.99, 1.15, 0.058);
    this.playChime(now + 0.66, 880, 1.25, 0.054);
    this.playChime(now + 0.9, 1174.66, 1.65, 0.05);
    this.playChime(now + 0.9, 587.33, 1.8, 0.035);
  }

  bell(): void {
    if (this.muted) {
      return;
    }

    const context = this.ensureContext();
    if (!context) {
      return;
    }

    const now = context.currentTime + 0.02;

    this.playChime(now, 987.77, 0.8, 0.075);
    this.playChime(now + 0.18, 783.99, 0.95, 0.068);
    this.playChime(now + 0.4, 523.25, 1.45, 0.058);
    this.playChime(now + 0.4, 261.63, 1.55, 0.038);
  }

  private ensureContext(): AudioContext | null {
    if (this.context) {
      return this.context;
    }

    if (typeof window === 'undefined') {
      return null;
    }

    const AudioContextClass =
      window.AudioContext ?? (window as WebkitAudioWindow).webkitAudioContext;

    if (!AudioContextClass) {
      return null;
    }

    try {
      const context = new AudioContextClass();
      const master = context.createGain();
      const reverb = context.createConvolver();
      const wet = context.createGain();

      master.gain.value = this.muted ? 0 : MASTER_VOLUME;
      reverb.buffer = this.createImpulse(context, 2.1, 2.8);
      wet.gain.value = 0.2;

      reverb.connect(wet);
      wet.connect(master);
      master.connect(context.destination);

      this.context = context;
      this.master = master;
      this.reverb = reverb;

      return context;
    } catch {
      return null;
    }
  }

  private createImpulse(context: AudioContext, seconds: number, decay: number): AudioBuffer {
    const length = Math.floor(context.sampleRate * seconds);
    const impulse = context.createBuffer(2, length, context.sampleRate);

    for (let channel = 0; channel < impulse.numberOfChannels; channel += 1) {
      const data = impulse.getChannelData(channel);
      for (let index = 0; index < length; index += 1) {
        data[index] = (Math.random() * 2 - 1) * (1 - index / length) ** decay;
      }
    }

    return impulse;
  }

  private sendToReverb(node: AudioNode, amount: number): void {
    if (!this.context || !this.reverb) {
      return;
    }

    const send = this.context.createGain();
    send.gain.value = amount;
    node.connect(send);
    send.connect(this.reverb);
  }

  private playGong(when: number): void {
    if (!this.context) {
      return;
    }

    const context = this.context;
    const gain = context.createGain();
    const body = context.createOscillator();
    const overtone = context.createOscillator();

    body.type = 'sine';
    body.frequency.setValueAtTime(112, when);
    body.frequency.exponentialRampToValueAtTime(76, when + 2.3);

    overtone.type = 'sine';
    overtone.frequency.setValueAtTime(224, when);
    overtone.frequency.exponentialRampToValueAtTime(168, when + 2);

    gain.gain.setValueAtTime(0.0001, when);
    gain.gain.exponentialRampToValueAtTime(0.17, when + 0.025);
    gain.gain.exponentialRampToValueAtTime(0.0001, when + 2.7);

    body.connect(gain);
    const overtoneGain = context.createGain();
    overtoneGain.gain.value = 0.22;
    overtone.connect(overtoneGain);
    overtoneGain.connect(gain);

    gain.connect(this.master ?? context.destination);
    this.sendToReverb(gain, 0.4);

    body.start(when);
    overtone.start(when);
    body.stop(when + 2.8);
    overtone.stop(when + 2.8);
  }

  private playChime(when: number, frequency: number, duration: number, level: number): void {
    if (!this.context) {
      return;
    }

    const context = this.context;
    const gain = context.createGain();
    const fundamental = context.createOscillator();
    const shimmer = context.createOscillator();

    fundamental.type = 'sine';
    fundamental.frequency.value = frequency;
    shimmer.type = 'triangle';
    shimmer.frequency.value = frequency * 2;

    gain.gain.setValueAtTime(0.0001, when);
    gain.gain.exponentialRampToValueAtTime(level, when + 0.025);
    gain.gain.exponentialRampToValueAtTime(0.0001, when + duration);

    const shimmerGain = context.createGain();
    shimmerGain.gain.value = 0.12;

    fundamental.connect(gain);
    shimmer.connect(shimmerGain);
    shimmerGain.connect(gain);

    gain.connect(this.master ?? context.destination);
    this.sendToReverb(gain, 0.34);

    fundamental.start(when);
    shimmer.start(when);
    fundamental.stop(when + duration + 0.05);
    shimmer.stop(when + duration + 0.05);
  }
}

export const soundEngine = new SoundEngine();
