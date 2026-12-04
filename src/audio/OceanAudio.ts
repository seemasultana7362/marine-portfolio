export class OceanAudio {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private isPlaying = false;
  private lfoInterval: number | null = null;

  public get active(): boolean {
    return this.isPlaying;
  }

  public start(): void {
    if (this.isPlaying) return;
    try {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!this.ctx) {
        this.ctx = new AudioCtx();
        this.setupGraph(this.ctx);
      }
      if (this.ctx.state === 'suspended') {
        void this.ctx.resume();
      }
      if (this.masterGain && this.ctx) {
        this.masterGain.gain.cancelScheduledValues(this.ctx.currentTime);
        this.masterGain.gain.setTargetAtTime(0.24, this.ctx.currentTime, 0.8);
      }
      this.isPlaying = true;
    } catch {
      this.isPlaying = false;
    }
  }

  public stop(): void {
    if (!this.isPlaying || !this.ctx || !this.masterGain) return;
    this.masterGain.gain.cancelScheduledValues(this.ctx.currentTime);
    this.masterGain.gain.setTargetAtTime(0.0001, this.ctx.currentTime, 0.45);
    this.isPlaying = false;
  }

  public toggle(): boolean {
    if (this.isPlaying) {
      this.stop();
    } else {
      this.start();
    }
    return this.isPlaying;
  }

  public playSonarPing(pitch = 520): void {
    if (!this.isPlaying || !this.ctx || !this.masterGain) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    const filter = this.ctx.createBiquadFilter();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(pitch, now);
    osc.frequency.exponentialRampToValueAtTime(pitch * 0.72, now + 0.65);

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(1400, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(0.08, now + 0.03);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.75);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(this.masterGain);

    osc.start(now);
    osc.stop(now + 0.8);
  }

  public playTick(): void {
    if (!this.isPlaying || !this.ctx || !this.masterGain) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = 'triangle';
    osc.frequency.setValueAtTime(860, now);
    osc.frequency.exponentialRampToValueAtTime(420, now + 0.06);

    gain.gain.setValueAtTime(0.035, now);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.065);

    osc.connect(gain);
    gain.connect(this.masterGain);

    osc.start(now);
    osc.stop(now + 0.07);
  }

  private setupGraph(ctx: AudioContext): void {
    const master = ctx.createGain();
    master.gain.setValueAtTime(0.0001, ctx.currentTime);
    master.connect(ctx.destination);
    this.masterGain = master;

    // 1. Deep filtered ocean current noise (brownian-like spectrum)
    const bufferSize = ctx.sampleRate * 4;
    const noiseBuffer = ctx.createBuffer(2, bufferSize, ctx.sampleRate);
    for (let ch = 0; ch < 2; ch++) {
      const output = noiseBuffer.getChannelData(ch);
      let lastOut = 0;
      for (let i = 0; i < bufferSize; i++) {
        const white = Math.random() * 2 - 1;
        output[i] = (lastOut + 0.022 * white) / 1.022;
        lastOut = output[i];
        output[i] *= 2.8;
      }
    }

    const noiseSource = ctx.createBufferSource();
    noiseSource.buffer = noiseBuffer;
    noiseSource.loop = true;

    const lowpass = ctx.createBiquadFilter();
    lowpass.type = 'lowpass';
    lowpass.frequency.setValueAtTime(240, ctx.currentTime);
    lowpass.Q.setValueAtTime(1.1, ctx.currentTime);

    const swellLfo = ctx.createOscillator();
    const swellDepth = ctx.createGain();
    swellLfo.type = 'sine';
    swellLfo.frequency.setValueAtTime(0.11, ctx.currentTime);
    swellDepth.gain.setValueAtTime(95, ctx.currentTime);
    swellLfo.connect(swellDepth);
    swellDepth.connect(lowpass.frequency);

    const noiseGain = ctx.createGain();
    noiseGain.gain.setValueAtTime(0.52, ctx.currentTime);

    noiseSource.connect(lowpass);
    lowpass.connect(noiseGain);
    noiseGain.connect(master);

    noiseSource.start();
    swellLfo.start();

    // 2. Subtle deep harmonic pad (ethereal marine resonance)
    const padFreqs = [73.42, 110.0, 164.81]; // D2, A2, E3 open fifths
    padFreqs.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const filter = ctx.createBiquadFilter();
      const gain = ctx.createGain();

      osc.type = idx === 0 ? 'sine' : 'triangle';
      osc.frequency.setValueAtTime(freq, ctx.currentTime);

      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(260 + idx * 90, ctx.currentTime);

      gain.gain.setValueAtTime(idx === 0 ? 0.14 : 0.045, ctx.currentTime);

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(master);
      osc.start();
    });

    // Subtle slow shimmer modulation
    if (this.lfoInterval) window.clearInterval(this.lfoInterval);
    this.lfoInterval = window.setInterval(() => {
      if (this.isPlaying && this.ctx && Math.random() > 0.65) {
        this.playSonarPing(360 + Math.random() * 240);
      }
    }, 11000);
  }
}
