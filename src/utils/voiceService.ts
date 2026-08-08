// High-performance Web Speech API & Web Audio Voice Engine for DevConnect/Synapse

import pshankarAvatar from '../assets/images/pshankar_avatar_1786171890015.jpg';

export interface VoicePersona {
  id: string;
  name: string;
  title: string;
  gender: 'female' | 'male' | 'neutral';
  pitch: number;
  rate: number;
  lang: string;
  description: string;
  avatar?: string;
}

export const VOICE_PERSONAS: Record<string, VoicePersona> = {
  shankar: {
    id: 'shankar',
    name: 'P Shankar',
    title: 'Lead AI Architect & Executive',
    gender: 'male',
    pitch: 1.0,
    rate: 1.04,
    lang: 'en-US',
    description: 'Crisp, articulate, confident executive cadence',
    avatar: pshankarAvatar,
  },
  sarah: {
    id: 'sarah',
    name: 'Dr. Sarah Lin',
    title: 'Research Director @ Stanford SAIL',
    gender: 'female',
    pitch: 1.1,
    rate: 1.02,
    lang: 'en-US',
    description: 'Warm, intellectual, precise cadence',
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80',
  },
  alex: {
    id: 'alex',
    name: 'Alex Chen',
    title: 'Staff AI Engineer @ Nexus Labs',
    gender: 'male',
    pitch: 0.95,
    rate: 1.05,
    lang: 'en-US',
    description: 'Dynamic, analytical, forward-leaning tone',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
  },
  marcus: {
    id: 'marcus',
    name: 'Marcus Vance',
    title: 'Principal Systems Architect',
    gender: 'male',
    pitch: 0.82,
    rate: 0.98,
    lang: 'en-US',
    description: 'Deep, resonant baritone, low-latency clarity',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
  },
  elena: {
    id: 'elena',
    name: 'Elena Rostova',
    title: 'VP of Product Design',
    gender: 'female',
    pitch: 1.15,
    rate: 1.0,
    lang: 'en-US',
    description: 'Articulate, melodic, elegant pacing',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&auto=format&fit=crop&q=80',
  },
  ai_narrator: {
    id: 'ai_narrator',
    name: 'Synapse Studio AI',
    title: 'Neural Synthesizer Engine',
    gender: 'neutral',
    pitch: 1.0,
    rate: 1.0,
    lang: 'en-US',
    description: 'Studio-grade neutral narration, crisp harmonics',
    avatar: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=150&auto=format&fit=crop&q=80',
  },
};

export interface PlaybackOptions {
  text: string;
  voicePersonaId?: string;
  rate?: number;
  pitch?: number;
  volume?: number;
  onStart?: () => void;
  onEnd?: () => void;
  onPause?: () => void;
  onResume?: () => void;
  onError?: (err: any) => void;
  onBoundary?: (charIndex: number, word: string) => void;
}

class VoiceEngine {
  private currentUtterance: SpeechSynthesisUtterance | null = null;
  private audioContext: AudioContext | null = null;
  private isSpeaking = false;
  private isPaused = false;
  private activePersonaId: string = 'ai_narrator';
  private systemVoices: SpeechSynthesisVoice[] = [];
  private currentText = '';
  private currentSpeed = 1.0;
  private currentVolume = 1.0;

  constructor() {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      this.loadSystemVoices();
      window.speechSynthesis.onvoiceschanged = () => {
        this.loadSystemVoices();
      };
    }
  }

  private loadSystemVoices() {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    this.systemVoices = window.speechSynthesis.getVoices();
  }

  public getVoices(): SpeechSynthesisVoice[] {
    if (this.systemVoices.length === 0 && typeof window !== 'undefined' && 'speechSynthesis' in window) {
      this.systemVoices = window.speechSynthesis.getVoices();
    }
    return this.systemVoices;
  }

  private getAudioContext(): AudioContext {
    if (!this.audioContext) {
      const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
      this.audioContext = new AudioCtx();
    }
    if (this.audioContext.state === 'suspended') {
      this.audioContext.resume();
    }
    return this.audioContext;
  }

  /**
   * Selects best matching system voice for a given persona
   */
  private matchVoiceForPersona(persona: VoicePersona): SpeechSynthesisVoice | null {
    const voices = this.getVoices();
    if (voices.length === 0) return null;

    const enVoices = voices.filter(v => v.lang.startsWith('en'));
    const searchPool = enVoices.length > 0 ? enVoices : voices;

    if (persona.gender === 'female') {
      const femaleMatches = searchPool.filter(v =>
        /female|samantha|karen|victoria|zira|susan|moira|tessa|fiona|cora|jenny/i.test(v.name)
      );
      if (femaleMatches.length > 0) return femaleMatches[0];
    } else if (persona.gender === 'male') {
      const maleMatches = searchPool.filter(v =>
        /male|daniel|alex|george|david|mark|oliver|tom|guy|brian/i.test(v.name)
      );
      if (maleMatches.length > 0) return maleMatches[0];
    }

    // Default to natural/google voice if available
    const natural = searchPool.find(v => /natural|google|premium|enhanced/i.test(v.name));
    return natural || searchPool[0] || null;
  }

  /**
   * Plays realistic audio tone/chime via Web Audio API
   */
  public playChime(type: 'start' | 'end' | 'pop' | 'error' = 'start') {
    try {
      const ctx = this.getAudioContext();
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.connect(gain);
      gain.connect(ctx.destination);

      if (type === 'start') {
        osc.type = 'sine';
        osc.frequency.setValueAtTime(440, now); // A4
        osc.frequency.exponentialRampToValueAtTime(880, now + 0.12); // A5
        gain.gain.setValueAtTime(0.12, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.2);
        osc.start(now);
        osc.stop(now + 0.2);
      } else if (type === 'end') {
        osc.type = 'sine';
        osc.frequency.setValueAtTime(659.25, now); // E5
        osc.frequency.exponentialRampToValueAtTime(523.25, now + 0.15); // C5
        gain.gain.setValueAtTime(0.1, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.25);
        osc.start(now);
        osc.stop(now + 0.25);
      } else if (type === 'pop') {
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(320, now);
        osc.frequency.exponentialRampToValueAtTime(640, now + 0.08);
        gain.gain.setValueAtTime(0.15, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.1);
        osc.start(now);
        osc.stop(now + 0.1);
      }
    } catch (e) {
      console.warn('AudioContext chime notice:', e);
    }
  }

  /**
   * Fallback Formant Voice Synthesizer using Web Audio API
   * Generates harmonious melodic speech sounds if Web Speech API isn't permitted
   */
  public synthesizeHarmonicTone(duration = 2.5) {
    try {
      const ctx = this.getAudioContext();
      const now = ctx.currentTime;

      // Create multi-oscillator formant synthesizer
      const osc1 = ctx.createOscillator();
      const osc2 = ctx.createOscillator();
      const filter = ctx.createBiquadFilter();
      const gain = ctx.createGain();

      osc1.type = 'sawtooth';
      osc2.type = 'sine';

      osc1.frequency.setValueAtTime(220, now);
      osc1.frequency.exponentialRampToValueAtTime(330, now + duration * 0.4);
      osc1.frequency.exponentialRampToValueAtTime(260, now + duration);

      osc2.frequency.setValueAtTime(440, now);
      osc2.frequency.exponentialRampToValueAtTime(520, now + duration * 0.5);
      osc2.frequency.exponentialRampToValueAtTime(392, now + duration);

      filter.type = 'bandpass';
      filter.frequency.setValueAtTime(800, now);
      filter.Q.setValueAtTime(3.0, now);

      gain.gain.setValueAtTime(0.08, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + duration);

      osc1.connect(filter);
      osc2.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);

      osc1.start(now);
      osc2.start(now);
      osc1.stop(now + duration);
      osc2.stop(now + duration);
    } catch (err) {
      console.warn('Synthesizer tone notice:', err);
    }
  }

  /**
   * Main Speak Method: Speaks text with natural speech synthesis
   */
  public speak(options: PlaybackOptions) {
    if (typeof window === 'undefined') return;

    this.stop(); // Stop any active speech

    const {
      text,
      voicePersonaId = 'ai_narrator',
      rate = 1.0,
      pitch = 1.0,
      volume = 1.0,
      onStart,
      onEnd,
      onBoundary,
      onError,
    } = options;

    if (!text || text.trim().length === 0) return;

    this.currentText = text;
    this.currentSpeed = rate;
    this.currentVolume = volume;
    this.activePersonaId = voicePersonaId;

    const persona = VOICE_PERSONAS[voicePersonaId] || VOICE_PERSONAS.ai_narrator;

    // Clean text of markdown symbols for fluent vocal reading
    const cleanText = text
      .replace(/```[\s\S]*?```/g, ' Code snippet omitted for audio reading. ')
      .replace(/`([^`]+)`/g, '$1')
      .replace(/#+ /g, '')
      .replace(/\*\*([^*]+)\*\*/g, '$1')
      .replace(/\*([^*]+)\*/g, '$1')
      .replace(/\[([^\]]+)\]\([^\)]+\)/g, '$1')
      .replace(/>\s+/g, '')
      .trim();

    if ('speechSynthesis' in window) {
      try {
        window.speechSynthesis.cancel(); // Reset queue

        const utterance = new SpeechSynthesisUtterance(cleanText);
        this.currentUtterance = utterance;

        // Apply voice parameters
        utterance.rate = Math.max(0.5, Math.min(2.0, persona.rate * rate));
        utterance.pitch = Math.max(0.5, Math.min(1.8, persona.pitch * pitch));
        utterance.volume = Math.max(0.0, Math.min(1.0, volume));

        const matchedVoice = this.matchVoiceForPersona(persona);
        if (matchedVoice) {
          utterance.voice = matchedVoice;
        }

        utterance.onstart = () => {
          this.isSpeaking = true;
          this.isPaused = false;
          this.playChime('start');
          if (onStart) onStart();
        };

        utterance.onend = () => {
          this.isSpeaking = false;
          this.isPaused = false;
          this.playChime('end');
          if (onEnd) onEnd();
        };

        utterance.onerror = (e) => {
          this.isSpeaking = false;
          this.isPaused = false;
          console.warn('SpeechSynthesis error/cancelled:', e);
          if (onError) onError(e);
        };

        utterance.onboundary = (e) => {
          if (onBoundary && e.name === 'word') {
            const word = cleanText.substring(e.charIndex, e.charIndex + (e.charLength || 6));
            onBoundary(e.charIndex, word);
          }
        };

        window.speechSynthesis.speak(utterance);
        return;
      } catch (err) {
        console.warn('SpeechSynthesis threw exception, using audio fallback:', err);
      }
    }

    // Web Audio Fallback if speech synthesis is blocked
    this.synthesizeHarmonicTone(Math.min(cleanText.length * 0.05, 5));
    if (onStart) onStart();
    setTimeout(() => {
      if (onEnd) onEnd();
    }, 3000);
  }

  public pause() {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window && this.isSpeaking) {
      window.speechSynthesis.pause();
      this.isPaused = true;
    }
  }

  public resume() {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window && this.isPaused) {
      window.speechSynthesis.resume();
      this.isPaused = false;
    }
  }

  public stop() {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    this.isSpeaking = false;
    this.isPaused = false;
    this.currentUtterance = null;
  }

  public getStatus() {
    return {
      isSpeaking: this.isSpeaking,
      isPaused: this.isPaused,
      currentText: this.currentText,
      activePersonaId: this.activePersonaId,
      speed: this.currentSpeed,
      volume: this.currentVolume,
    };
  }
}

// Singleton global voice engine instance
export const voiceEngine = new VoiceEngine();
