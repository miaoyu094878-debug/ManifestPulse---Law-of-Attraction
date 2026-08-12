/**
 * Web Audio API based High-Frequency Soundscape and Solfeggio Synthesizer
 * 100% self-contained, no external audio files required.
 */

export type AmbientType = "none" | "rain" | "cosmic" | "ocean" | "bowl";

class AudioSynthesizer {
  private ctx: AudioContext | null = null;
  private mainGain: GainNode | null = null;

  // Solfeggio tone nodes
  private toneOscL: OscillatorNode | null = null;
  private toneOscR: OscillatorNode | null = null;
  private toneGain: GainNode | null = null;

  // Ambient noise / bowl nodes
  private ambientNoiseSource: AudioNode | null = null;
  private ambientFilter: BiquadFilterNode | null = null;
  private ambientGain: GainNode | null = null;

  // Singing bowl drone oscillator
  private bowlOsc1: OscillatorNode | null = null;
  private bowlOsc2: OscillatorNode | null = null;
  private bowlGain: GainNode | null = null;

  private isTonePlaying = false;
  private isAmbientPlaying = false;
  private currentFrequency = 528;
  private currentAmbientType: "none" | "rain" | "cosmic" | "ocean" | "bowl" = "none";

  private toneVolume = 0.4;
  private ambientVolume = 0.3;

  private getContext(): AudioContext {
    if (!this.ctx || this.ctx.state === "closed") {
      const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
      this.ctx = new AudioContextClass();
    }
    if (this.ctx.state === "suspended") {
      this.ctx.resume();
    }
    return this.ctx;
  }

  // Play or switch Solfeggio frequency tone with binaural beat
  public playTone(hz: number, binauralBeatHz: number = 6.0) {
    const ctx = this.getContext();
    this.stopTone();

    this.currentFrequency = hz;
    this.isTonePlaying = true;

    // Master Tone Gain with smooth ramp
    this.toneGain = ctx.createGain();
    this.toneGain.gain.setValueAtTime(0.001, ctx.currentTime);
    this.toneGain.gain.exponentialRampToValueAtTime(this.toneVolume, ctx.currentTime + 1.2);

    // Left channel = Hz
    // Right channel = Hz + binauralBeatHz (Creates brainwave entrainment Theta/Alpha state)
    const merger = ctx.createChannelMerger(2);

    this.toneOscL = ctx.createOscillator();
    this.toneOscL.type = "sine";
    this.toneOscL.frequency.setValueAtTime(hz, ctx.currentTime);

    const gainL = ctx.createGain();
    gainL.gain.setValueAtTime(0.8, ctx.currentTime);
    this.toneOscL.connect(gainL);
    gainL.connect(merger, 0, 0);

    this.toneOscR = ctx.createOscillator();
    this.toneOscR.type = "sine";
    this.toneOscR.frequency.setValueAtTime(hz + binauralBeatHz, ctx.currentTime);

    const gainR = ctx.createGain();
    gainR.gain.setValueAtTime(0.8, ctx.currentTime);
    this.toneOscR.connect(gainR);
    gainR.connect(merger, 0, 1);

    merger.connect(this.toneGain);
    this.toneGain.connect(ctx.destination);

    this.toneOscL.start();
    this.toneOscR.start();
  }

  public stopTone() {
    if (this.toneGain && this.ctx) {
      try {
        const now = this.ctx.currentTime;
        this.toneGain.gain.setValueAtTime(this.toneGain.gain.value, now);
        this.toneGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.8);
        setTimeout(() => {
          if (this.toneOscL) {
            try { this.toneOscL.stop(); this.toneOscL.disconnect(); } catch (e) {}
            this.toneOscL = null;
          }
          if (this.toneOscR) {
            try { this.toneOscR.stop(); this.toneOscR.disconnect(); } catch (e) {}
            this.toneOscR = null;
          }
        }, 850);
      } catch (e) {}
    }
    this.isTonePlaying = false;
  }

  // Play Ambient Layer (Cosmic, Rain, Ocean, Singing Bowl)
  public playAmbient(type: "rain" | "cosmic" | "ocean" | "bowl") {
    const ctx = this.getContext();
    this.stopAmbient();
    this.currentAmbientType = type;
    this.isAmbientPlaying = true;

    this.ambientGain = ctx.createGain();
    this.ambientGain.gain.setValueAtTime(0.001, ctx.currentTime);
    this.ambientGain.gain.exponentialRampToValueAtTime(this.ambientVolume, ctx.currentTime + 1.5);

    if (type === "bowl") {
      // Harmonic Singing Bowl drone
      this.bowlOsc1 = ctx.createOscillator();
      this.bowlOsc1.type = "sine";
      this.bowlOsc1.frequency.setValueAtTime(216, ctx.currentTime); // Fundamental

      this.bowlOsc2 = ctx.createOscillator();
      this.bowlOsc2.type = "sine";
      this.bowlOsc2.frequency.setValueAtTime(432.8, ctx.currentTime); // Subtle harmonic beat

      const bowlSubGain = ctx.createGain();
      bowlSubGain.gain.setValueAtTime(0.5, ctx.currentTime);

      this.bowlOsc1.connect(bowlSubGain);
      this.bowlOsc2.connect(bowlSubGain);
      bowlSubGain.connect(this.ambientGain);
      this.ambientGain.connect(ctx.destination);

      this.bowlOsc1.start();
      this.bowlOsc2.start();
      return;
    }

    // Buffer based noise generator for Rain / Cosmic / Ocean
    const bufferSize = ctx.sampleRate * 2;
    const noiseBuffer = ctx.createBuffer(2, bufferSize, ctx.sampleRate);
    const left = noiseBuffer.getChannelData(0);
    const right = noiseBuffer.getChannelData(1);

    let lastOutL = 0.0;
    let lastOutR = 0.0;

    for (let i = 0; i < bufferSize; i++) {
      const whiteL = Math.random() * 2 - 1;
      const whiteR = Math.random() * 2 - 1;

      // Pink noise algorithm
      lastOutL = (lastOutL * 0.95) + (whiteL * 0.05);
      lastOutR = (lastOutR * 0.95) + (whiteR * 0.05);

      left[i] = lastOutL * 3;
      right[i] = lastOutR * 3;
    }

    const noise = ctx.createBufferSource();
    noise.buffer = noiseBuffer;
    noise.loop = true;

    this.ambientFilter = ctx.createBiquadFilter();

    if (type === "rain") {
      this.ambientFilter.type = "lowpass";
      this.ambientFilter.frequency.setValueAtTime(900, ctx.currentTime);
      this.ambientFilter.Q.setValueAtTime(1.2, ctx.currentTime);
    } else if (type === "cosmic") {
      this.ambientFilter.type = "bandpass";
      this.ambientFilter.frequency.setValueAtTime(320, ctx.currentTime);
      this.ambientFilter.Q.setValueAtTime(3.0, ctx.currentTime);

      // Add gentle LFO to modulate filter for deep space breathing effect
      const lfo = ctx.createOscillator();
      lfo.frequency.setValueAtTime(0.1, ctx.currentTime); // 10s wave
      const lfoGain = ctx.createGain();
      lfoGain.gain.setValueAtTime(150, ctx.currentTime);
      lfo.connect(lfoGain);
      lfoGain.connect(this.ambientFilter.frequency);
      lfo.start();
    } else if (type === "ocean") {
      this.ambientFilter.type = "lowpass";
      this.ambientFilter.frequency.setValueAtTime(600, ctx.currentTime);

      // Ocean wave swell LFO
      const waveLfo = ctx.createOscillator();
      waveLfo.frequency.setValueAtTime(0.12, ctx.currentTime);
      const waveGain = ctx.createGain();
      waveGain.gain.setValueAtTime(0.18, ctx.currentTime);
      waveLfo.connect(waveGain);
      waveGain.connect(this.ambientGain.gain);
      waveLfo.start();
    }

    noise.connect(this.ambientFilter);
    this.ambientFilter.connect(this.ambientGain);
    this.ambientGain.connect(ctx.destination);

    noise.start();
    this.ambientNoiseSource = noise;
  }

  public stopAmbient() {
    if (this.ambientGain && this.ctx) {
      try {
        const now = this.ctx.currentTime;
        this.ambientGain.gain.setValueAtTime(this.ambientGain.gain.value, now);
        this.ambientGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.8);
        setTimeout(() => {
          if (this.ambientNoiseSource) {
            try { (this.ambientNoiseSource as any).stop(); } catch (e) {}
            this.ambientNoiseSource = null;
          }
          if (this.bowlOsc1) {
            try { this.bowlOsc1.stop(); } catch (e) {}
            this.bowlOsc1 = null;
          }
          if (this.bowlOsc2) {
            try { this.bowlOsc2.stop(); } catch (e) {}
            this.bowlOsc2 = null;
          }
        }, 850);
      } catch (e) {}
    }
    this.isAmbientPlaying = false;
    this.currentAmbientType = "none";
  }

  // Play gentle meditation chime when completing an intention
  public playSacredChime() {
    try {
      const ctx = this.getContext();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = "sine";
      // 528Hz or 852Hz golden chime
      osc.frequency.setValueAtTime(1056, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(528, ctx.currentTime + 1.8);

      gain.gain.setValueAtTime(0.001, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.3, ctx.currentTime + 0.05);
      gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 2.5);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start();
      osc.stop(ctx.currentTime + 2.6);
    } catch (e) {}
  }

  public setToneVolume(vol: number) {
    this.toneVolume = Math.max(0, Math.min(1, vol));
    if (this.toneGain && this.ctx && this.isTonePlaying) {
      this.toneGain.gain.setValueAtTime(this.toneVolume, this.ctx.currentTime);
    }
  }

  public setAmbientVolume(vol: number) {
    this.ambientVolume = Math.max(0, Math.min(1, vol));
    if (this.ambientGain && this.ctx && this.isAmbientPlaying) {
      this.ambientGain.gain.setValueAtTime(this.ambientVolume, this.ctx.currentTime);
    }
  }

  public getStatus() {
    return {
      isTonePlaying: this.isTonePlaying,
      isAmbientPlaying: this.isAmbientPlaying,
      currentFrequency: this.currentFrequency,
      currentAmbientType: this.currentAmbientType,
      toneVolume: this.toneVolume,
      ambientVolume: this.ambientVolume,
    };
  }
}

export const soundEngine = new AudioSynthesizer();
