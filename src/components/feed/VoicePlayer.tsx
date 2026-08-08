import React, { useState, useEffect, useRef } from 'react';
import { Play, Pause, Volume2, VolumeX, FastForward, RotateCcw, MessageSquareText, UserCheck, Sparkles, ChevronDown } from 'lucide-react';
import { VoiceNote } from '../../types';
import { voiceEngine, VOICE_PERSONAS, VoicePersona } from '../../utils/voiceService';

interface VoicePlayerProps {
  voiceNote: VoiceNote;
  textToSpeak?: string;
  authorName?: string;
}

export const VoicePlayer: React.FC<VoicePlayerProps> = ({ voiceNote, textToSpeak, authorName }) => {
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [isPaused, setIsPaused] = useState<boolean>(false);
  const [progress, setProgress] = useState<number>(0);
  const [speed, setSpeed] = useState<number>(1.0);
  const [volume, setVolume] = useState<number>(1.0);
  const [isMuted, setIsMuted] = useState<boolean>(false);
  const [showTranscript, setShowTranscript] = useState<boolean>(false);
  const [showPersonaMenu, setShowPersonaMenu] = useState<boolean>(false);
  const [currentWord, setCurrentWord] = useState<string>('');
  const [charIndexSpoken, setCharIndexSpoken] = useState<number>(0);

  // Determine active persona
  const initialPersonaId = voiceNote.speakerVoice || (authorName?.toLowerCase().includes('sarah') ? 'sarah' : authorName?.toLowerCase().includes('marcus') ? 'marcus' : authorName?.toLowerCase().includes('elena') ? 'elena' : 'alex');
  const [selectedPersonaId, setSelectedPersonaId] = useState<string>(initialPersonaId);
  const activePersona: VoicePersona = VOICE_PERSONAS[selectedPersonaId] || VOICE_PERSONAS.ai_narrator;

  const spokenText = voiceNote.transcript || textToSpeak || "Technical audio insight recorded by " + (voiceNote.speakerName || authorName || "developer") + ".";
  const duration = voiceNote.duration || 30;
  const waveform = voiceNote.waveform && voiceNote.waveform.length > 0
    ? voiceNote.waveform
    : [20, 45, 60, 80, 95, 70, 40, 65, 85, 100, 75, 50, 60, 90, 80, 45, 30, 70, 85, 60];

  const progressIntervalRef = useRef<any>(null);

  // Sync state with global voice engine
  useEffect(() => {
    return () => {
      if (isPlaying) {
        voiceEngine.stop();
      }
      if (progressIntervalRef.current) {
        clearInterval(progressIntervalRef.current);
      }
    };
  }, [isPlaying]);

  const startPlayback = () => {
    setIsPlaying(true);
    setIsPaused(false);
    setProgress(0);

    const startTime = Date.now();
    const totalMs = (duration / speed) * 1000;

    if (progressIntervalRef.current) clearInterval(progressIntervalRef.current);

    progressIntervalRef.current = setInterval(() => {
      setProgress(prev => {
        const next = prev + (100 / (duration * (10 / speed)));
        if (next >= 100) {
          clearInterval(progressIntervalRef.current);
          return 100;
        }
        return next;
      });
    }, 100);

    voiceEngine.speak({
      text: spokenText,
      voicePersonaId: selectedPersonaId,
      rate: speed,
      volume: isMuted ? 0 : volume,
      onStart: () => {
        setIsPlaying(true);
        setIsPaused(false);
      },
      onEnd: () => {
        setIsPlaying(false);
        setIsPaused(false);
        setProgress(100);
        setCurrentWord('');
        if (progressIntervalRef.current) clearInterval(progressIntervalRef.current);
      },
      onBoundary: (charIdx, word) => {
        setCharIndexSpoken(charIdx);
        setCurrentWord(word);
      },
      onError: () => {
        setIsPlaying(false);
        setIsPaused(false);
      },
    });
  };

  const handleTogglePlay = () => {
    if (isPlaying) {
      if (isPaused) {
        voiceEngine.resume();
        setIsPaused(false);
      } else {
        voiceEngine.pause();
        setIsPaused(true);
        if (progressIntervalRef.current) clearInterval(progressIntervalRef.current);
      }
    } else {
      startPlayback();
    }
  };

  const handleStop = () => {
    voiceEngine.stop();
    setIsPlaying(false);
    setIsPaused(false);
    setProgress(0);
    setCurrentWord('');
    if (progressIntervalRef.current) clearInterval(progressIntervalRef.current);
  };

  const handleCycleSpeed = () => {
    const speeds = [0.75, 1.0, 1.25, 1.5, 2.0];
    const nextIdx = (speeds.indexOf(speed) + 1) % speeds.length;
    const newSpeed = speeds[nextIdx];
    setSpeed(newSpeed);

    // If currently playing, restart with new speed
    if (isPlaying && !isPaused) {
      voiceEngine.stop();
      setTimeout(() => {
        voiceEngine.speak({
          text: spokenText,
          voicePersonaId: selectedPersonaId,
          rate: newSpeed,
          volume: isMuted ? 0 : volume,
          onStart: () => setIsPlaying(true),
          onEnd: () => {
            setIsPlaying(false);
            setProgress(100);
          },
          onBoundary: (charIdx, word) => {
            setCharIndexSpoken(charIdx);
            setCurrentWord(word);
          },
        });
      }, 50);
    }
  };

  const handleSelectPersona = (personaId: string) => {
    setSelectedPersonaId(personaId);
    setShowPersonaMenu(false);
    voiceEngine.playChime('pop');

    if (isPlaying) {
      voiceEngine.stop();
      setTimeout(() => {
        voiceEngine.speak({
          text: spokenText,
          voicePersonaId: personaId,
          rate: speed,
          volume: isMuted ? 0 : volume,
          onStart: () => setIsPlaying(true),
          onEnd: () => {
            setIsPlaying(false);
            setProgress(100);
          },
          onBoundary: (charIdx, word) => {
            setCharIndexSpoken(charIdx);
            setCurrentWord(word);
          },
        });
      }, 50);
    }
  };

  const handleScrub = (clickPercentage: number) => {
    setProgress(clickPercentage);
    if (!isPlaying) {
      startPlayback();
    }
  };

  const currentSeconds = Math.min(duration, Math.floor((progress / 100) * duration));
  const formattedCurrent = `0:${currentSeconds.toString().padStart(2, '0')}`;
  const formattedTotal = `0:${duration.toString().padStart(2, '0')}`;

  return (
    <div className="relative rounded-2xl bg-gradient-to-r from-zinc-900/95 via-zinc-900/90 to-indigo-950/30 border border-zinc-800/90 p-3.5 my-3 shadow-lg shadow-black/40 overflow-hidden group">
      {/* Background Animated Sound Glow */}
      {isPlaying && !isPaused && (
        <div className="absolute inset-0 bg-indigo-500/5 pointer-events-none animate-pulse" />
      )}

      {/* Top Bar: Speaker Profile & Voice Persona Selector */}
      <div className="flex items-center justify-between gap-2 pb-2.5 mb-2.5 border-b border-white/5">
        <div className="flex items-center gap-2 min-w-0">
          <div className="relative">
            <img
              src={activePersona.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150'}
              alt={activePersona.name}
              className="w-7 h-7 rounded-full object-cover ring-2 ring-indigo-500/40"
            />
            {isPlaying && !isPaused && (
              <span className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-emerald-400 ring-2 ring-zinc-900 animate-ping" />
            )}
          </div>
          <div className="truncate">
            <div className="flex items-center gap-1.5">
              <span className="text-xs font-semibold text-white truncate">
                {voiceNote.speakerName || activePersona.name}
              </span>
              <span className="text-[9px] px-1.5 py-0.2 rounded-full bg-indigo-500/20 text-indigo-300 font-mono border border-indigo-500/30">
                Voice Insight
              </span>
            </div>
            <p className="text-[10px] text-zinc-400 truncate">{activePersona.description}</p>
          </div>
        </div>

        {/* Persona Switcher Dropdown */}
        <div className="relative flex-shrink-0">
          <button
            onClick={() => setShowPersonaMenu(!showPersonaMenu)}
            className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-zinc-800/80 hover:bg-zinc-700/80 text-zinc-300 hover:text-white text-[11px] font-medium border border-zinc-700/60 transition-all cursor-pointer shadow-sm"
          >
            <Sparkles className="w-3 h-3 text-indigo-400" />
            <span>{activePersona.name.split(' ')[0]}</span>
            <ChevronDown className="w-3 h-3 text-zinc-400" />
          </button>

          {showPersonaMenu && (
            <div className="absolute right-0 top-full mt-1.5 w-56 p-1.5 rounded-xl bg-zinc-900 border border-zinc-700/90 shadow-2xl z-30 space-y-1 animate-in fade-in zoom-in-95 duration-150">
              <div className="px-2 py-1 text-[10px] font-bold text-zinc-400 uppercase tracking-wider">
                Select Audio Voice
              </div>
              {Object.values(VOICE_PERSONAS).map(persona => {
                const isSelected = persona.id === selectedPersonaId;
                return (
                  <button
                    key={persona.id}
                    onClick={() => handleSelectPersona(persona.id)}
                    className={`w-full flex items-center gap-2.5 px-2 py-1.5 rounded-lg text-left text-xs transition-colors cursor-pointer ${
                      isSelected
                        ? 'bg-indigo-600/20 text-indigo-300 font-semibold border border-indigo-500/30'
                        : 'text-zinc-300 hover:bg-zinc-800/70 hover:text-white'
                    }`}
                  >
                    <img src={persona.avatar} alt={persona.name} className="w-5 h-5 rounded-full object-cover" />
                    <div className="truncate flex-1">
                      <div className="flex items-center justify-between">
                        <span>{persona.name}</span>
                        {isSelected && <span className="text-[10px] text-indigo-400">✓</span>}
                      </div>
                      <p className="text-[10px] text-zinc-400 font-normal truncate">{persona.title}</p>
                    </div>
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {/* Main Controls & Scrubbable Interactive Waveform */}
      <div className="flex items-center gap-3">
        {/* Play/Pause Button */}
        <button
          onClick={handleTogglePlay}
          className={`w-10 h-10 rounded-xl flex items-center justify-center shadow-md transition-all cursor-pointer flex-shrink-0 active:scale-95 ${
            isPlaying && !isPaused
              ? 'bg-indigo-500 text-white shadow-indigo-500/40 ring-2 ring-indigo-400/40'
              : 'bg-indigo-600 hover:bg-indigo-500 text-white shadow-indigo-600/30'
          }`}
          title={isPlaying ? (isPaused ? 'Resume Voice' : 'Pause Voice') : 'Listen to Voice Insight'}
        >
          {isPlaying && !isPaused ? (
            <Pause className="w-4 h-4 fill-white" />
          ) : (
            <Play className="w-4 h-4 fill-white ml-0.5" />
          )}
        </button>

        {/* Dynamic Waveform Visualizer & Scrubber */}
        <div className="flex-1 flex flex-col gap-1.5 min-w-0">
          <div
            className="relative flex items-center gap-1 h-9 px-1 rounded-lg bg-zinc-950/40 border border-white/5 cursor-pointer select-none group/wave"
            onClick={(e) => {
              const rect = e.currentTarget.getBoundingClientRect();
              const clickX = e.clientX - rect.left;
              const pct = Math.max(0, Math.min(100, (clickX / rect.width) * 100));
              handleScrub(pct);
            }}
          >
            {waveform.map((height, idx) => {
              const barProgress = (idx / waveform.length) * 100;
              const isPlayed = barProgress <= progress;
              return (
                <div
                  key={idx}
                  className={`flex-1 rounded-full transition-all duration-150 ${
                    isPlayed
                      ? 'bg-gradient-to-t from-indigo-500 to-indigo-300'
                      : 'bg-zinc-700/50 group-hover/wave:bg-zinc-600/60'
                  } ${isPlaying && !isPaused && isPlayed ? 'scale-y-125 opacity-100 shadow-sm shadow-indigo-500/50' : 'opacity-80'}`}
                  style={{
                    height: `${Math.max(18, isPlaying && !isPaused ? (height * (0.8 + Math.random() * 0.4)) : height)}%`,
                  }}
                />
              );
            })}
          </div>

          <div className="flex items-center justify-between text-[10px] text-zinc-400 font-mono">
            <span className="flex items-center gap-1.5">
              <span className={isPlaying && !isPaused ? 'text-indigo-300 font-semibold' : ''}>
                {isPlaying ? formattedCurrent : 'Voice Audio'}
              </span>
              {isPlaying && !isPaused && (
                <span className="inline-block w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
              )}
            </span>
            <span>{formattedTotal}</span>
          </div>
        </div>

        {/* Actions & Utilities */}
        <div className="flex items-center gap-1.5 flex-shrink-0">
          {/* Transcript / Closed Captions Toggle */}
          <button
            onClick={() => setShowTranscript(!showTranscript)}
            className={`p-2 rounded-lg transition-colors cursor-pointer ${
              showTranscript
                ? 'bg-indigo-600/30 text-indigo-300 border border-indigo-500/40'
                : 'bg-zinc-800/80 hover:bg-zinc-700 text-zinc-400 hover:text-white'
            }`}
            title="Toggle Live Transcript / Closed Captions"
          >
            <MessageSquareText className="w-3.5 h-3.5" />
          </button>

          {/* Playback speed toggle */}
          <button
            onClick={handleCycleSpeed}
            className="px-2 py-1.5 rounded-lg bg-zinc-800/80 hover:bg-zinc-700 text-zinc-300 hover:text-white text-[10px] font-mono font-semibold transition-colors cursor-pointer border border-zinc-700/50"
            title="Cycle Playback Speed"
          >
            {speed}x
          </button>

          {/* Mute / Unmute */}
          <button
            onClick={() => {
              setIsMuted(!isMuted);
              voiceEngine.playChime('pop');
            }}
            className="p-2 rounded-lg bg-zinc-800/80 hover:bg-zinc-700 text-zinc-400 hover:text-white transition-colors cursor-pointer"
            title={isMuted ? 'Unmute Audio' : 'Mute Audio'}
          >
            {isMuted ? <VolumeX className="w-3.5 h-3.5 text-rose-400" /> : <Volume2 className="w-3.5 h-3.5" />}
          </button>
        </div>
      </div>

      {/* Expandable Live Word-by-Word Voice Transcript */}
      {showTranscript && (
        <div className="mt-3 p-3 rounded-xl bg-zinc-950/80 border border-indigo-500/20 text-xs text-zinc-300 animate-in fade-in duration-200">
          <div className="flex items-center justify-between pb-1.5 mb-1.5 border-b border-white/5 text-[10px] text-zinc-400 font-mono">
            <span className="flex items-center gap-1 text-indigo-300">
              <Sparkles className="w-3 h-3" /> Live Speech Transcript
            </span>
            <span>Spoken by {activePersona.name}</span>
          </div>
          <p className="leading-relaxed text-xs">
            {spokenText.split(' ').map((word, idx) => {
              const isCurrent = currentWord && word.toLowerCase().includes(currentWord.toLowerCase().replace(/[^a-z0-9]/g, ''));
              return (
                <span
                  key={idx}
                  className={`inline-block mr-1 transition-all ${
                    isCurrent
                      ? 'bg-indigo-500 text-white font-bold px-1 rounded shadow-sm'
                      : 'text-zinc-300'
                  }`}
                >
                  {word}
                </span>
              );
            })}
          </p>
        </div>
      )}
    </div>
  );
};
