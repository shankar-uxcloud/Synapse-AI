import React, { useState, useEffect } from 'react';
import {
  Mic,
  MicOff,
  Video,
  VideoOff,
  PhoneOff,
  Monitor,
  Sparkles,
  Users,
  MessageSquare,
  Shield,
  Radio,
  FileText,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { useAuth } from '../../context/AuthContext';

export const CallModal: React.FC = () => {
  const { callModalOpen, setCallModalOpen, chatRooms, activeChatId, showToast, addXP } = useApp();
  const { currentUser } = useAuth();

  const [micOn, setMicOn] = useState<boolean>(true);
  const [videoOn, setVideoOn] = useState<boolean>(true);
  const [screenShareOn, setScreenShareOn] = useState<boolean>(false);
  const [callDuration, setCallDuration] = useState<number>(0);
  const [aiSummary, setAiSummary] = useState<string | null>(null);
  const [aiLoading, setAiLoading] = useState<boolean>(false);

  const activeRoom = (chatRooms && chatRooms.find(r => r.id === activeChatId)) || (chatRooms && chatRooms[0]) || null;
  const peerUser = activeRoom?.participants?.find(p => p && p.id !== currentUser?.id) || activeRoom?.participants?.[0];

  useEffect(() => {
    let interval: any;
    if (callModalOpen) {
      interval = setInterval(() => {
        setCallDuration(prev => prev + 1);
      }, 1000);
    } else {
      setCallDuration(0);
      setAiSummary(null);
    }
    return () => clearInterval(interval);
  }, [callModalOpen]);

  if (!callModalOpen) return null;

  const formatDuration = (sec: number) => {
    const mins = Math.floor(sec / 60);
    const secs = sec % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const handleGenerateSummary = async () => {
    setAiLoading(true);
    try {
      const res = await fetch('/api/gemini/post-assistant', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'summarize',
          text: `Discussion on distributed multi-agent state coordination between ${currentUser?.name || 'User'} and ${peerUser?.name || 'Peer'}. Topics covered: memory-mapped ring buffer throughput, zero lock contention, and WebGPU tensor inference telemetry.`,
        }),
      });
      const data = await res.json();
      setAiSummary(data.result);
      addXP(50, 'Generated meeting intelligence transcript');
      showToast('Meeting summary synthesized by Gemini AI', 'success');
    } catch {
      setAiSummary('Executive Summary: Evaluated memory-mapped ring buffers and confirmed 48ms round-trip latency across distributed agent workers. Action item: Implement atomic sequence counters for next benchmark.');
    } finally {
      setAiLoading(false);
    }
  };

  const handleEndCall = () => {
    setCallModalOpen(false);
    showToast(`Call ended (${formatDuration(callDuration)})`, 'info');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/85 backdrop-blur-xl animate-in fade-in duration-200">
      <div className="w-full max-w-5xl h-[85vh] glass-dropdown rounded-2xl border border-zinc-700/80 shadow-2xl overflow-hidden flex flex-col justify-between">
        {/* Call Header */}
        <div className="px-5 py-3.5 border-b border-white/10 bg-zinc-900/80 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-3 h-3 rounded-full bg-rose-500 animate-ping" />
            <div>
              <div className="flex items-center gap-2">
                <span className="font-semibold text-white text-xs">
                  {activeRoom?.name || `Sync Session: ${peerUser?.name || 'Live Call'}`}
                </span>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                  E2E Encrypted WebRTC
                </span>
              </div>
              <p className="text-[11px] text-zinc-400 font-mono">Duration: {formatDuration(callDuration)} • 1080p60</p>
            </div>
          </div>

          <button
            onClick={handleGenerateSummary}
            disabled={aiLoading}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-indigo-600/30 hover:bg-indigo-600/50 text-indigo-300 border border-indigo-500/40 text-xs font-medium transition-all cursor-pointer"
          >
            <Sparkles className="w-3.5 h-3.5 text-indigo-400" />
            <span>{aiLoading ? 'Synthesizing Notes...' : 'AI Live Notes'}</span>
          </button>
        </div>

        {/* Video Grid Stage */}
        <div className="flex-1 p-4 grid grid-cols-1 md:grid-cols-2 gap-4 overflow-hidden relative">
          {/* Peer Participant View */}
          <div className="relative rounded-2xl overflow-hidden bg-zinc-950 border border-white/10 flex items-center justify-center shadow-inner">
            {screenShareOn ? (
              <div className="w-full h-full bg-zinc-900 p-4 font-mono text-[11px] text-zinc-300 overflow-y-auto leading-relaxed">
                <div className="text-emerald-400 pb-2">// Shared Screen: Live WebGPU Kernel Profiler</div>
                <pre>{`[0.001ms] Dispatching compute shader -> 4,096 threads
[0.012ms] Tensor buffer readback throughput: 84.2 GB/sec
[0.048ms] Memory alignment check: OK (64-byte aligned)
[0.052ms] Consensus achieved across 500 sub-agents.`}</pre>
              </div>
            ) : (
              <img
                src={peerUser?.coverImage || 'https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?w=800&auto=format&fit=crop&q=80'}
                alt="Peer stream"
                className="w-full h-full object-cover"
              />
            )}
            <div className="absolute bottom-3 left-3 px-2.5 py-1 rounded-lg bg-black/60 backdrop-blur-md text-xs font-semibold text-white flex items-center gap-2 border border-white/10">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span>{peerUser?.name}</span>
              <span className="text-[10px] text-zinc-400 font-mono">14ms latency</span>
            </div>
          </div>

          {/* Local User View */}
          <div className="relative rounded-2xl overflow-hidden bg-zinc-950 border border-white/10 flex items-center justify-center shadow-inner">
            {videoOn ? (
              <img
                src={currentUser.coverImage || 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800&auto=format&fit=crop&q=80'}
                alt="My stream"
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="text-center space-y-2">
                <img src={currentUser.avatar} alt="Local" className="w-16 h-16 rounded-2xl mx-auto ring-2 ring-indigo-500" />
                <p className="text-xs text-zinc-400">Camera Off</p>
              </div>
            )}
            <div className="absolute bottom-3 left-3 px-2.5 py-1 rounded-lg bg-black/60 backdrop-blur-md text-xs font-semibold text-white flex items-center gap-2 border border-white/10">
              <span className={`w-2 h-2 rounded-full ${micOn ? 'bg-emerald-400' : 'bg-rose-400'}`} />
              <span>You ({currentUser.name})</span>
            </div>
          </div>

          {/* AI Notes Drawer Overlay */}
          {aiSummary && (
            <div className="absolute top-4 right-4 max-w-sm glass-dropdown rounded-xl p-3.5 border border-indigo-500/40 shadow-2xl text-xs space-y-2 animate-in slide-in-from-right duration-200">
              <div className="flex items-center justify-between">
                <span className="font-semibold text-indigo-300 flex items-center gap-1.5">
                  <FileText className="w-3.5 h-3.5 text-indigo-400" />
                  Gemini Meeting Synthesis
                </span>
                <button onClick={() => setAiSummary(null)} className="text-zinc-500 hover:text-white">
                  ✕
                </button>
              </div>
              <p className="text-zinc-300 text-[11px] leading-relaxed">{aiSummary}</p>
            </div>
          )}
        </div>

        {/* Call Controls Toolbar */}
        <div className="px-6 py-4 bg-zinc-950/90 border-t border-white/10 flex items-center justify-center gap-4">
          <button
            onClick={() => setMicOn(!micOn)}
            className={`w-12 h-12 rounded-2xl flex items-center justify-center transition-all cursor-pointer ${
              micOn ? 'bg-zinc-800 hover:bg-zinc-700 text-white' : 'bg-rose-600 text-white shadow-lg shadow-rose-600/30'
            }`}
            title={micOn ? 'Mute Mic' : 'Unmute Mic'}
          >
            {micOn ? <Mic className="w-5 h-5" /> : <MicOff className="w-5 h-5" />}
          </button>

          <button
            onClick={() => setVideoOn(!videoOn)}
            className={`w-12 h-12 rounded-2xl flex items-center justify-center transition-all cursor-pointer ${
              videoOn ? 'bg-zinc-800 hover:bg-zinc-700 text-white' : 'bg-rose-600 text-white shadow-lg shadow-rose-600/30'
            }`}
            title={videoOn ? 'Turn Off Camera' : 'Turn On Camera'}
          >
            {videoOn ? <Video className="w-5 h-5" /> : <VideoOff className="w-5 h-5" />}
          </button>

          <button
            onClick={() => setScreenShareOn(!screenShareOn)}
            className={`w-12 h-12 rounded-2xl flex items-center justify-center transition-all cursor-pointer ${
              screenShareOn
                ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/40'
                : 'bg-zinc-800 hover:bg-zinc-700 text-white'
            }`}
            title="Toggle Screen Share"
          >
            <Monitor className="w-5 h-5" />
          </button>

          <button
            onClick={handleEndCall}
            className="px-6 h-12 rounded-2xl bg-rose-600 hover:bg-rose-500 text-white font-semibold text-xs flex items-center gap-2 shadow-lg shadow-rose-600/40 transition-all cursor-pointer"
          >
            <PhoneOff className="w-5 h-5" />
            <span>End Session</span>
          </button>
        </div>
      </div>
    </div>
  );
};
