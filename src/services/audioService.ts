// Sound Effects and Romantic Ambient BGM Web Audio Synthesizer

class AudioService {
  private ctx: AudioContext | null = null;
  private isMusicPlaying = false;
  private musicGainNode: GainNode | null = null;
  private musicInterval: number | null = null;
  private visualizerDataArray: Uint8Array | null = null;
  private analyser: AnalyserNode | null = null;
  private volume = 0.6;
  private soundFxEnabled = true;

  private initContext() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  public setSoundFxEnabled(enabled: boolean) {
    this.soundFxEnabled = enabled;
  }

  public setVolume(vol: number) {
    this.volume = Math.max(0, Math.min(1, vol));
    if (this.musicGainNode && this.ctx) {
      this.musicGainNode.gain.setValueAtTime(this.volume * 0.4, this.ctx.currentTime);
    }
  }

  public getVolume(): number {
    return this.volume;
  }

  // --- Sound Effects ---

  public playHeartTap() {
    if (!this.soundFxEnabled) return;
    this.initContext();
    if (!this.ctx) return;

    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    const now = this.ctx.currentTime;

    osc.type = 'sine';
    osc.frequency.setValueAtTime(420, now);
    osc.frequency.exponentialRampToValueAtTime(840, now + 0.12);

    gain.gain.setValueAtTime(0.3 * this.volume, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.15);

    osc.connect(gain);
    gain.connect(this.ctx.destination);

    osc.start(now);
    osc.stop(now + 0.15);
  }

  public playBalloonPop() {
    if (!this.soundFxEnabled) return;
    this.initContext();
    if (!this.ctx) return;

    // Pop: white noise burst + low thud
    const now = this.ctx.currentTime;
    const bufferSize = this.ctx.sampleRate * 0.12;
    const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
    const output = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      output[i] = Math.random() * 2 - 1;
    }

    const whiteNoise = this.ctx.createBufferSource();
    whiteNoise.buffer = buffer;

    const filter = this.ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(1200, now);
    filter.frequency.exponentialRampToValueAtTime(100, now + 0.1);

    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(0.7 * this.volume, now);
    gain.gain.exponentialRampToValueAtTime(0.01, now + 0.12);

    whiteNoise.connect(filter);
    filter.connect(gain);
    gain.connect(this.ctx.destination);

    whiteNoise.start(now);
  }

  public playSparkleChime() {
    if (!this.soundFxEnabled) return;
    this.initContext();
    if (!this.ctx) return;

    const notes = [523.25, 659.25, 783.99, 1046.50, 1318.51]; // C5, E5, G5, C6, E6
    const now = this.ctx.currentTime;

    notes.forEach((freq, idx) => {
      if (!this.ctx) return;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      const noteTime = now + idx * 0.06;

      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, noteTime);

      gain.gain.setValueAtTime(0.18 * this.volume, noteTime);
      gain.gain.exponentialRampToValueAtTime(0.001, noteTime + 0.35);

      osc.connect(gain);
      gain.connect(this.ctx.destination);

      osc.start(noteTime);
      osc.stop(noteTime + 0.35);
    });
  }

  public playCandleBlow() {
    if (!this.soundFxEnabled) return;
    this.initContext();
    if (!this.ctx) return;

    const now = this.ctx.currentTime;
    const duration = 0.5;
    const bufferSize = this.ctx.sampleRate * duration;
    const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.sin((i / bufferSize) * Math.PI);
    }

    const noise = this.ctx.createBufferSource();
    noise.buffer = buffer;

    const filter = this.ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(450, now);
    filter.Q.setValueAtTime(2, now);

    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(0.5 * this.volume, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(this.ctx.destination);

    noise.start(now);
  }

  public playCelebrationFanfare() {
    if (!this.soundFxEnabled) return;
    this.initContext();
    if (!this.ctx) return;

    // Happy Birthday melody motif (G4 G4 A4 G4 C5 B4)
    const melody = [
      { f: 392.00, d: 0.25 }, // G4
      { f: 392.00, d: 0.25 }, // G4
      { f: 440.00, d: 0.5 },  // A4
      { f: 392.00, d: 0.5 },  // G4
      { f: 523.25, d: 0.5 },  // C5
      { f: 493.88, d: 0.8 },  // B4
    ];

    let t = this.ctx.currentTime;
    melody.forEach((note) => {
      if (!this.ctx) return;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = 'triangle';
      osc.frequency.setValueAtTime(note.f, t);

      gain.gain.setValueAtTime(0.25 * this.volume, t);
      gain.gain.exponentialRampToValueAtTime(0.001, t + note.d);

      osc.connect(gain);
      gain.connect(this.ctx.destination);

      osc.start(t);
      osc.stop(t + note.d);
      t += note.d * 0.9;
    });
  }

  // --- Romantic Ambient Music Synth (Chopin-esque soft arpeggiated music box / piano) ---

  public toggleMusic(): boolean {
    if (this.isMusicPlaying) {
      this.stopMusic();
      return false;
    } else {
      this.startMusic();
      return true;
    }
  }

  public getIsMusicPlaying(): boolean {
    return this.isMusicPlaying;
  }

  public startMusic() {
    this.initContext();
    if (!this.ctx || this.isMusicPlaying) return;

    this.isMusicPlaying = true;
    this.analyser = this.ctx.createAnalyser();
    this.analyser.fftSize = 64;
    this.visualizerDataArray = new Uint8Array(this.analyser.frequencyBinCount);

    this.musicGainNode = this.ctx.createGain();
    this.musicGainNode.gain.setValueAtTime(0.01, this.ctx.currentTime);
    this.musicGainNode.gain.linearRampToValueAtTime(this.volume * 0.35, this.ctx.currentTime + 1.5);

    this.musicGainNode.connect(this.analyser);
    this.analyser.connect(this.ctx.destination);

    // Warm, emotional romantic chord progression in F Major / D Minor:
    // F - C/E - Dm7 - Bb - Gm7 - C7 - F
    const chords = [
      [349.23, 440.00, 523.25, 698.46], // F maj
      [329.63, 392.00, 523.25, 659.25], // C/E
      [293.66, 349.23, 440.00, 523.25], // Dm7
      [233.08, 349.23, 466.16, 587.33], // Bb
      [196.00, 293.66, 349.23, 440.00], // Gm7
      [261.63, 329.63, 392.00, 466.16], // C7
    ];

    let chordIdx = 0;
    let noteStep = 0;

    const playNextArp = () => {
      if (!this.isMusicPlaying || !this.ctx || !this.musicGainNode) return;

      const currentChord = chords[chordIdx];
      const freq = currentChord[noteStep % currentChord.length];
      const now = this.ctx.currentTime;

      const osc = this.ctx.createOscillator();
      const noteGain = this.ctx.createGain();

      // Gentle sine + soft overtone
      osc.type = noteStep % 2 === 0 ? 'sine' : 'triangle';
      osc.frequency.setValueAtTime(freq, now);

      noteGain.gain.setValueAtTime(0.18, now);
      noteGain.gain.exponentialRampToValueAtTime(0.0001, now + 1.2);

      osc.connect(noteGain);
      noteGain.connect(this.musicGainNode);

      osc.start(now);
      osc.stop(now + 1.2);

      noteStep++;
      if (noteStep >= currentChord.length * 2) {
        noteStep = 0;
        chordIdx = (chordIdx + 1) % chords.length;
      }
    };

    // Arpeggiate every 260ms
    this.musicInterval = window.setInterval(playNextArp, 260);
  }

  public stopMusic() {
    this.isMusicPlaying = false;
    if (this.musicInterval) {
      clearInterval(this.musicInterval);
      this.musicInterval = null;
    }
    if (this.musicGainNode && this.ctx) {
      this.musicGainNode.gain.linearRampToValueAtTime(0.001, this.ctx.currentTime + 0.8);
      setTimeout(() => {
        if (this.musicGainNode) {
          this.musicGainNode.disconnect();
          this.musicGainNode = null;
        }
      }, 900);
    }
  }

  public getVisualizerData(): Uint8Array {
    if (this.analyser && this.visualizerDataArray && this.isMusicPlaying) {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      this.analyser.getByteFrequencyData(this.visualizerDataArray as any);
      return this.visualizerDataArray;
    }
    return new Uint8Array(32).fill(10);
  }
}

export const audioService = new AudioService();
