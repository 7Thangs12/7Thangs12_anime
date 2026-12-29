/* ==========================================================================
   Procedural Japanese Cinema Audio & SFX Synthesizer (Web Audio API)
   + Optional Vietnamese Web Speech Narration
   ========================================================================== */

class AnimeAudioEngine {
  constructor() {
    this.ctx = null;
    this.masterGain = null;
    this.bgmGain = null;
    this.sfxGain = null;
    this.isMuted = false;
    this.voiceEnabled = false;
    this.currentMood = 'tense';
    this.schedulerTimer = null;
    this.stepIndex = 0;
    this.started = false;
  }

  init() {
    if (this.ctx) {
      if (this.ctx.state === 'suspended') {
        this.ctx.resume().catch(() => {});
      }
      return;
    }
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;

    this.ctx = new AudioCtx();
    this.masterGain = this.ctx.createGain();
    this.masterGain.gain.value = this.isMuted ? 0 : 0.72;
    this.masterGain.connect(this.ctx.destination);

    this.bgmGain = this.ctx.createGain();
    this.bgmGain.gain.value = 0.42;
    this.bgmGain.connect(this.masterGain);

    this.sfxGain = this.ctx.createGain();
    this.sfxGain.gain.value = 0.68;
    this.sfxGain.connect(this.masterGain);
  }

  startBgm(mood) {
    this.init();
    this.currentMood = mood || 'tense';
    if (this.started) return;
    this.started = true;
    this.scheduleLoop();
  }

  setMood(mood) {
    this.currentMood = mood || 'tense';
  }

  setMuted(muted) {
    this.isMuted = muted;
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setTargetAtTime(muted ? 0 : 0.72, this.ctx.currentTime, 0.08);
    }
    if (muted) {
      this.stopVoice();
    }
  }

  setVoiceEnabled(enabled) {
    this.voiceEnabled = enabled;
    if (!enabled) this.stopVoice();
  }

  speakVietnamese(text) {
    if (!this.voiceEnabled || this.isMuted || !('speechSynthesis' in window)) return;
    try {
      window.speechSynthesis.cancel();
      const cleaned = text.replace(/[«»]/g, '');
      const utter = new SpeechSynthesisUtterance(cleaned);
      utter.lang = 'vi-VN';
      utter.rate = 1.04;
      utter.pitch = 1.0;
      const voices = window.speechSynthesis.getVoices();
      const viVoice = voices.find((v) => v.lang && v.lang.toLowerCase().startsWith('vi'));
      if (viVoice) utter.voice = viVoice;
      window.speechSynthesis.speak(utter);
    } catch (_) {
      // Ignore speech synthesis errors on headless browsers
    }
  }

  stopVoice() {
    if ('speechSynthesis' in window) {
      try {
        window.speechSynthesis.cancel();
      } catch (_) {}
    }
  }

  scheduleLoop() {
    if (this.schedulerTimer) clearInterval(this.schedulerTimer);
    this.schedulerTimer = setInterval(() => {
      if (!this.ctx || this.isMuted || this.ctx.state !== 'running') return;
      this.playMusicBeat(this.stepIndex++);
    }, 340);
  }

  playMusicBeat(step) {
    const now = this.ctx.currentTime;
    const mood = this.currentMood;

    // Japanese pentatonic frequencies
    const insen = [146.83, 155.56, 196.0, 220.0, 261.63, 293.66, 311.13, 392.0, 440.0];
    const heroic = [146.83, 164.81, 196.0, 220.0, 246.94, 293.66, 329.63, 392.0, 440.0, 587.33];
    const lyrical = [174.61, 196.0, 233.08, 261.63, 293.66, 349.23, 392.0, 466.16, 523.25];

    if (mood === 'battle' || mood === 'climax') {
      // Driving Taiko drum pattern
      if (step % 4 === 0 || step % 8 === 3 || step % 8 === 6) {
        this.playTaiko(now, step % 4 === 0 ? 0.55 : 0.34, mood === 'climax' ? 88 : 74);
      }
      // Shamisen / Koto rapid motif
      const scale = mood === 'climax' ? heroic : insen;
      if (step % 2 === 0 || (mood === 'climax' && step % 3 === 0)) {
        const note = scale[(step * 3 + (step >> 2)) % scale.length];
        this.playKotoPluck(now, note * (step % 8 === 0 ? 1 : 2), 0.16, 0.42);
      }
      // Sustained dark brass/flute swell
      if (step % 16 === 0) {
        const root = mood === 'climax' ? 293.66 : 146.83;
        this.playPadTone(now, root, 4.2, 0.13);
        this.playPadTone(now, root * 1.5, 4.2, 0.08);
      }
    } else if (mood === 'horror' || mood === 'tense') {
      if (step % 8 === 0) {
        this.playTaiko(now, 0.38, 56);
        this.playPadTone(now, 110.0, 3.6, 0.11);
      }
      if (step % 6 === 2) {
        const note = insen[(step * 5) % insen.length];
        this.playKotoPluck(now, note * 2, 0.12, 0.8);
      }
    } else if (mood === 'dawn') {
      if (step % 8 === 0) {
        this.playTaiko(now, 0.44, 78);
        this.playPadTone(now, 293.66, 4.5, 0.14);
        this.playPadTone(now, 440.0, 4.5, 0.11);
      }
      if (step % 3 === 0) {
        const note = heroic[(step + 2) % heroic.length];
        this.playKotoPluck(now, note * 2, 0.13, 0.95);
      }
    } else {
      // tragic / memory / epilogue
      const scale = mood === 'tragic' ? insen : lyrical;
      if (step % 12 === 0) {
        const root = mood === 'tragic' ? 196.0 : 261.63;
        this.playPadTone(now, root, 5.0, 0.12);
        this.playPadTone(now, root * 1.5, 5.0, 0.07);
      }
      if (step % 4 === 0) {
        const note = scale[(step / 4 + 3) % scale.length];
        this.playKotoPluck(now, note * 2, 0.11, 1.3);
      }
    }
  }

  playTaiko(time, volume, baseFreq) {
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(baseFreq * 1.7, time);
    osc.frequency.exponentialRampToValueAtTime(Math.max(32, baseFreq * 0.55), time + 0.24);
    gain.gain.setValueAtTime(volume, time);
    gain.gain.exponentialRampToValueAtTime(0.001, time + 0.34);
    osc.connect(gain);
    gain.connect(this.bgmGain);
    osc.start(time);
    osc.stop(time + 0.36);
  }

  playKotoPluck(time, freq, volume, duration) {
    const osc = this.ctx.createOscillator();
    const filter = this.ctx.createBiquadFilter();
    const gain = this.ctx.createGain();

    osc.type = 'triangle';
    osc.frequency.setValueAtTime(freq, time);
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(freq * 4.5, time);
    filter.frequency.exponentialRampToValueAtTime(freq * 1.1, time + duration);

    gain.gain.setValueAtTime(0.001, time);
    gain.gain.linearRampToValueAtTime(volume, time + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.0008, time + duration);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(this.bgmGain);
    osc.start(time);
    osc.stop(time + duration + 0.04);
  }

  playPadTone(time, freq, duration, volume) {
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, time);
    gain.gain.setValueAtTime(0.0005, time);
    gain.gain.linearRampToValueAtTime(volume, time + duration * 0.3);
    gain.gain.exponentialRampToValueAtTime(0.0008, time + duration);
    osc.connect(gain);
    gain.connect(this.bgmGain);
    osc.start(time);
    osc.stop(time + duration + 0.05);
  }

  createNoiseBuffer(durationSec) {
    const sampleRate = this.ctx.sampleRate;
    const length = Math.floor(sampleRate * durationSec);
    const buffer = this.ctx.createBuffer(1, length, sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < length; i++) {
      data[i] = Math.random() * 2 - 1;
    }
    return buffer;
  }

  playSfx(type) {
    if (!type || this.isMuted) return;
    this.init();
    if (!this.ctx || this.ctx.state !== 'running') return;
    const now = this.ctx.currentTime;

    if (type === 'slash' || type === 'moon') {
      // Metallic Nichirin katana ring + air cut
      const noise = this.ctx.createBufferSource();
      noise.buffer = this.createNoiseBuffer(0.32);
      const bp = this.ctx.createBiquadFilter();
      bp.type = 'bandpass';
      bp.frequency.setValueAtTime(type === 'moon' ? 2200 : 3200, now);
      bp.frequency.exponentialRampToValueAtTime(620, now + 0.28);
      const ng = this.ctx.createGain();
      ng.gain.setValueAtTime(0.38, now);
      ng.gain.exponentialRampToValueAtTime(0.001, now + 0.3);
      noise.connect(bp);
      bp.connect(ng);
      ng.connect(this.sfxGain);
      noise.start(now);

      const ring = this.ctx.createOscillator();
      const rg = this.ctx.createGain();
      ring.type = 'sawtooth';
      ring.frequency.setValueAtTime(type === 'moon' ? 1480 : 1960, now);
      ring.frequency.exponentialRampToValueAtTime(type === 'moon' ? 880 : 1320, now + 0.22);
      rg.gain.setValueAtTime(0.11, now);
      rg.gain.exponentialRampToValueAtTime(0.0008, now + 0.28);
      ring.connect(rg);
      rg.connect(this.sfxGain);
      ring.start(now);
      ring.stop(now + 0.3);
    } else if (type === 'fire' || type === 'wind') {
      const noise = this.ctx.createBufferSource();
      noise.buffer = this.createNoiseBuffer(0.75);
      const filter = this.ctx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.Q.value = type === 'fire' ? 1.8 : 3.2;
      filter.frequency.setValueAtTime(type === 'fire' ? 320 : 900, now);
      filter.frequency.exponentialRampToValueAtTime(type === 'fire' ? 1600 : 2400, now + 0.28);
      filter.frequency.exponentialRampToValueAtTime(220, now + 0.72);
      const gain = this.ctx.createGain();
      gain.gain.setValueAtTime(0.01, now);
      gain.gain.linearRampToValueAtTime(0.45, now + 0.14);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.74);
      noise.connect(filter);
      filter.connect(gain);
      gain.connect(this.sfxGain);
      noise.start(now);
    } else if (type === 'thunder') {
      const noise = this.ctx.createBufferSource();
      noise.buffer = this.createNoiseBuffer(0.55);
      const hp = this.ctx.createBiquadFilter();
      hp.type = 'highpass';
      hp.frequency.setValueAtTime(1400, now);
      const ng = this.ctx.createGain();
      ng.gain.setValueAtTime(0.55, now);
      ng.gain.exponentialRampToValueAtTime(0.001, now + 0.5);
      noise.connect(hp);
      hp.connect(ng);
      ng.connect(this.sfxGain);
      noise.start(now);
      this.playTaiko(now, 0.7, 110);
    } else if (type === 'quake') {
      this.playTaiko(now, 0.8, 52);
      this.playTaiko(now + 0.14, 0.65, 44);
    } else if (type === 'heartbeat') {
      this.playTaiko(now, 0.65, 62);
      this.playTaiko(now + 0.22, 0.45, 55);
    } else if (type === 'poison' || type === 'chime') {
      const freqs = type === 'poison' ? [523.25, 622.25, 783.99] : [587.33, 880.0, 1174.66];
      freqs.forEach((f, idx) => {
        const osc = this.ctx.createOscillator();
        const g = this.ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(f, now + idx * 0.08);
        g.gain.setValueAtTime(0.11, now + idx * 0.08);
        g.gain.exponentialRampToValueAtTime(0.0008, now + idx * 0.08 + 1.1);
        osc.connect(g);
        g.connect(this.sfxGain);
        osc.start(now + idx * 0.08);
        osc.stop(now + idx * 0.08 + 1.15);
      });
    } else if (type === 'sunrise') {
      [293.66, 369.99, 440.0, 587.33, 739.99].forEach((f, idx) => {
        const osc = this.ctx.createOscillator();
        const g = this.ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(f, now + idx * 0.06);
        g.gain.setValueAtTime(0.001, now + idx * 0.06);
        g.gain.linearRampToValueAtTime(0.1, now + idx * 0.06 + 0.35);
        g.gain.exponentialRampToValueAtTime(0.0008, now + idx * 0.06 + 2.2);
        osc.connect(g);
        g.connect(this.sfxGain);
        osc.start(now + idx * 0.06);
        osc.stop(now + idx * 0.06 + 2.25);
      });
    }
  }
}

window.AnimeAudioEngine = AnimeAudioEngine;
