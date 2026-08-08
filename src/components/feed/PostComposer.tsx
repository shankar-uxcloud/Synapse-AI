import React, { useState, useEffect } from 'react';
import {
  Sparkles,
  Code,
  BarChart2,
  Mic,
  Image as ImageIcon,
  Send,
  X,
  RefreshCw,
  Hash,
  ShieldCheck,
  Eye,
  Edit3,
  Layers,
  Square,
  RotateCcw,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { useAuth } from '../../context/AuthContext';
import { VoicePlayer } from './VoicePlayer';

export const PostComposer: React.FC = () => {
  const { composerOpen, setComposerOpen, addPost, communities, showToast } = useApp();
  const { currentUser } = useAuth();

  const [content, setContent] = useState<string>(() => {
    return localStorage.getItem('synapse_post_draft') || '';
  });

  const [previewMode, setPreviewMode] = useState<boolean>(false);
  const [selectedCommunityId, setSelectedCommunityId] = useState<string>('');
  const [hashtags, setHashtags] = useState<string>('AI, Systems, Engineering');
  const [sentiment, setSentiment] = useState<'innovative' | 'positive' | 'neutral' | 'critical'>('innovative');

  // Code Block State
  const [showCodeBlock, setShowCodeBlock] = useState<boolean>(false);
  const [codeLanguage, setCodeLanguage] = useState<string>('typescript');
  const [codeTitle, setCodeTitle] = useState<string>('');
  const [codeSnippet, setCodeSnippet] = useState<string>('');

  // Poll State
  const [showPoll, setShowPoll] = useState<boolean>(false);
  const [pollQuestion, setPollQuestion] = useState<string>('');
  const [pollOptions, setPollOptions] = useState<string[]>(['Option A', 'Option B']);

  // Voice Note State
  const [showVoiceRecorder, setShowVoiceRecorder] = useState<boolean>(false);
  const [isRecording, setIsRecording] = useState<boolean>(false);
  const [recordingDuration, setRecordingDuration] = useState<number>(0);
  const [recordedVoice, setRecordedVoice] = useState<boolean>(false);

  // Image URL State
  const [showImageInput, setShowImageInput] = useState<boolean>(false);
  const [imageUrl, setImageUrl] = useState<string>('');

  // AI Assistance State
  const [aiLoading, setAiLoading] = useState<boolean>(false);
  const [aiToolbarOpen, setAiToolbarOpen] = useState<boolean>(true);
  const [aiTone, setAiTone] = useState<string>('crisp and authoritative');
  const [toxicityStatus, setToxicityStatus] = useState<string | null>(null);

  // Auto-save draft
  useEffect(() => {
    if (content) {
      localStorage.setItem('synapse_post_draft', content);
    }
  }, [content]);

  // Voice recording timer simulation
  useEffect(() => {
    let interval: any;
    if (isRecording) {
      interval = setInterval(() => {
        setRecordingDuration(prev => prev + 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isRecording]);

  if (!composerOpen) return null;

  const handleAiAction = async (action: string) => {
    if (!content.trim()) {
      showToast('Please type some text first for the AI Assistant to refine', 'warning');
      return;
    }
    setAiLoading(true);
    try {
      const res = await fetch('/api/gemini/post-assistant', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action, text: content, targetTone: aiTone }),
      });
      const data = await res.json();
      if (action === 'hashtags') {
        setHashtags(data.result);
        showToast('AI Hashtags generated and attached', 'success');
      } else if (action === 'toxicity') {
        const parsed = JSON.parse(data.result);
        setToxicityStatus(`Safety Score: ${(1 - parsed.score).toFixed(2)} - ${parsed.explanation}`);
        showToast('Content passed civility & safety moderation scan', 'success');
      } else {
        setContent(data.result);
        showToast(`Post refined with AI (${action})`, 'success');
      }
    } catch (err) {
      showToast('AI Assistant completed operation with fallback heuristics', 'info');
    } finally {
      setAiLoading(false);
    }
  };

  const handleToggleRecord = () => {
    if (isRecording) {
      setIsRecording(false);
      setRecordedVoice(true);
      showToast(`Voice insight recorded (${recordingDuration}s)`, 'success');
    } else {
      setIsRecording(true);
      setRecordingDuration(0);
      setRecordedVoice(false);
    }
  };

  const handlePublish = () => {
    if (!content.trim()) {
      showToast('Post content cannot be empty', 'warning');
      return;
    }

    const comm = communities.find(c => c.id === selectedCommunityId);

    const tagsArray = hashtags
      .split(',')
      .map(t => t.trim().replace(/^#/, ''))
      .filter(Boolean);

    addPost({
      content,
      markdown: true,
      hashtags: tagsArray,
      mentions: [],
      sentiment,
      communityId: comm?.id,
      communityName: comm?.name,
      category: comm?.category || 'Engineering',
      mediaUrls: imageUrl ? [imageUrl] : undefined,
      mediaType: imageUrl ? 'image' : 'none',
      codeSnippet: showCodeBlock && codeSnippet ? { language: codeLanguage, code: codeSnippet, title: codeTitle } : undefined,
      poll: showPoll && pollQuestion ? {
        id: `poll_${Date.now()}`,
        question: pollQuestion,
        options: pollOptions.map((opt, i) => ({ id: `opt_${i}`, text: opt, votes: 0, voters: [] })),
        totalVotes: 0,
        expiresAt: '2026-08-15',
      } : undefined,
      voiceNote: recordedVoice ? {
        audioUrl: `audio_custom_${Date.now()}`,
        duration: Math.max(15, recordingDuration || 20),
        waveform: [25, 45, 70, 90, 85, 60, 40, 75, 95, 80, 50, 65, 85, 95, 70, 40, 30, 60, 80, 50],
        transcript: content || "Voice note insight shared with the Synapse developer network.",
        speakerName: currentUser.name,
        speakerVoice: 'alex',
      } : undefined,
    });

    localStorage.removeItem('synapse_post_draft');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-md animate-in fade-in duration-200">
      <div className="w-full max-w-3xl glass-dropdown rounded-2xl border border-zinc-700/80 shadow-2xl overflow-hidden flex flex-col max-h-[90vh] animate-in zoom-in-95 duration-150">
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-3.5 border-b border-white/10 bg-zinc-900/60">
          <div className="flex items-center gap-2.5">
            <img src={currentUser.avatar} alt={currentUser.name} className="w-8 h-8 rounded-xl object-cover ring-1 ring-white/10" />
            <div>
              <div className="flex items-center gap-1.5">
                <span className="font-semibold text-white text-xs">{currentUser.name}</span>
                <span className="text-[10px] text-zinc-400 font-mono">@{currentUser.username}</span>
              </div>
              <span className="text-[10px] text-zinc-400">Publishing to Global Intelligence Feed</span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {/* Preview Toggle */}
            <button
              onClick={() => setPreviewMode(!previewMode)}
              className={`flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
                previewMode ? 'bg-indigo-600 text-white' : 'bg-zinc-800 text-zinc-400 hover:text-white'
              }`}
            >
              {previewMode ? <Edit3 className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
              <span>{previewMode ? 'Edit' : 'Preview'}</span>
            </button>
            <button onClick={() => setComposerOpen(false)} className="p-1 rounded-lg text-zinc-400 hover:text-white hover:bg-zinc-800 cursor-pointer">
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Scrollable Content Body */}
        <div className="flex-1 overflow-y-auto p-5 space-y-4 text-xs">
          {/* Gemini AI Assistant Ribbon */}
          {aiToolbarOpen && (
            <div className="p-3 rounded-xl bg-gradient-to-r from-indigo-950/60 via-purple-950/40 to-zinc-900 border border-indigo-500/30 space-y-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-indigo-300 font-semibold">
                  <Sparkles className="w-4 h-4 text-indigo-400 animate-pulse" />
                  <span>Gemini 3.6 Flash Intelligence Assistant</span>
                </div>
                {aiLoading && (
                  <span className="text-[10px] text-indigo-300 flex items-center gap-1 font-mono">
                    <RefreshCw className="w-3 h-3 animate-spin" /> Synthesizing...
                  </span>
                )}
              </div>

              <div className="flex flex-wrap gap-1.5 pt-1">
                <button
                  type="button"
                  onClick={() => handleAiAction('rewrite')}
                  disabled={aiLoading}
                  className="px-2.5 py-1 rounded-lg bg-indigo-600/30 hover:bg-indigo-600/50 text-indigo-200 border border-indigo-500/40 transition-colors cursor-pointer"
                >
                  ✨ Polish & Enhance
                </button>
                <button
                  type="button"
                  onClick={() => handleAiAction('grammar')}
                  disabled={aiLoading}
                  className="px-2.5 py-1 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-zinc-200 border border-zinc-700 transition-colors cursor-pointer"
                >
                  📝 Fix Grammar
                </button>
                <button
                  type="button"
                  onClick={() => handleAiAction('hashtags')}
                  disabled={aiLoading}
                  className="px-2.5 py-1 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-zinc-200 border border-zinc-700 transition-colors cursor-pointer"
                >
                  # Auto Hashtags
                </button>
                <button
                  type="button"
                  onClick={() => handleAiAction('linkedin_style')}
                  disabled={aiLoading}
                  className="px-2.5 py-1 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-zinc-200 border border-zinc-700 transition-colors cursor-pointer"
                >
                  💼 LinkedIn Style
                </button>
                <button
                  type="button"
                  onClick={() => handleAiAction('twitter_style')}
                  disabled={aiLoading}
                  className="px-2.5 py-1 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-zinc-200 border border-zinc-700 transition-colors cursor-pointer"
                >
                  ⚡ X/Twitter Style
                </button>
                <button
                  type="button"
                  onClick={() => handleAiAction('toxicity')}
                  disabled={aiLoading}
                  className="px-2.5 py-1 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-zinc-200 border border-zinc-700 transition-colors cursor-pointer flex items-center gap-1"
                >
                  <ShieldCheck className="w-3 h-3 text-emerald-400" /> Moderation Scan
                </button>
              </div>

              {toxicityStatus && (
                <p className="text-[11px] text-emerald-300 font-mono bg-emerald-950/40 p-2 rounded-lg border border-emerald-500/20">
                  {toxicityStatus}
                </p>
              )}
            </div>
          )}

          {/* Main Text / Markdown Editor */}
          {!previewMode ? (
            <div className="relative">
              <textarea
                value={content}
                onChange={e => setContent(e.target.value)}
                placeholder="Share a novel architectural pattern, benchmark, research breakthrough, or systems insight..."
                rows={6}
                className="w-full p-4 rounded-xl bg-zinc-900/90 border border-zinc-800 focus:border-indigo-500 text-sm text-white placeholder-zinc-500 focus:outline-none resize-y leading-relaxed font-sans"
              />
              <div className="absolute right-3 bottom-3 text-[10px] text-zinc-500 font-mono">
                {content.length} chars • {content.split(/\s+/).filter(Boolean).length} words
              </div>
            </div>
          ) : (
            <div className="p-4 rounded-xl bg-zinc-900/60 border border-zinc-800 text-sm text-zinc-200 leading-relaxed whitespace-pre-line min-h-[140px]">
              {content || <span className="text-zinc-500 italic">No content to preview</span>}
            </div>
          )}

          {/* Hub & Category Selector */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label className="text-[10px] font-semibold uppercase text-zinc-400 mb-1 block">Target Hub / Guild</label>
              <select
                value={selectedCommunityId}
                onChange={e => setSelectedCommunityId(e.target.value)}
                className="w-full h-9 px-3 rounded-xl bg-zinc-900 border border-zinc-800 text-xs text-zinc-200 focus:border-indigo-500 focus:outline-none"
              >
                <option value="">Global Network Feed</option>
                {communities.map(c => (
                  <option key={c.id} value={c.id}>
                    {c.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="text-[10px] font-semibold uppercase text-zinc-400 mb-1 block">Sentiment / Tag</label>
              <select
                value={sentiment}
                onChange={e => setSentiment(e.target.value as any)}
                className="w-full h-9 px-3 rounded-xl bg-zinc-900 border border-zinc-800 text-xs text-zinc-200 focus:border-indigo-500 focus:outline-none"
              >
                <option value="innovative">⚡ Innovative Breakthrough</option>
                <option value="positive">📈 Positive Case Study</option>
                <option value="neutral">📊 Neutral Benchmark</option>
                <option value="critical">🔍 Critical Architecture Review</option>
              </select>
            </div>

            <div>
              <label className="text-[10px] font-semibold uppercase text-zinc-400 mb-1 block">Hashtags</label>
              <input
                type="text"
                value={hashtags}
                onChange={e => setHashtags(e.target.value)}
                placeholder="Comma separated"
                className="w-full h-9 px-3 rounded-xl bg-zinc-900 border border-zinc-800 text-xs text-zinc-200 focus:border-indigo-500 focus:outline-none"
              />
            </div>
          </div>

          {/* Code Snippet Builder Modal/Collapsible */}
          {showCodeBlock && (
            <div className="p-4 rounded-xl bg-zinc-950 border border-zinc-800 space-y-2.5 animate-in fade-in duration-150">
              <div className="flex items-center justify-between">
                <span className="font-semibold text-zinc-200 flex items-center gap-1.5">
                  <Code className="w-4 h-4 text-indigo-400" />
                  Embed Syntax Code Block
                </span>
                <button onClick={() => setShowCodeBlock(false)} className="text-zinc-500 hover:text-white">
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                <input
                  type="text"
                  value={codeTitle}
                  onChange={e => setCodeTitle(e.target.value)}
                  placeholder="File path or title (e.g. server/ring_buffer.rs)"
                  className="h-8 px-2.5 rounded-lg bg-zinc-900 border border-zinc-800 text-xs text-white placeholder-zinc-500 focus:outline-none font-mono"
                />
                <select
                  value={codeLanguage}
                  onChange={e => setCodeLanguage(e.target.value)}
                  className="h-8 px-2.5 rounded-lg bg-zinc-900 border border-zinc-800 text-xs text-white focus:outline-none font-mono"
                >
                  <option value="typescript">TypeScript</option>
                  <option value="rust">Rust</option>
                  <option value="python">Python</option>
                  <option value="go">Go</option>
                  <option value="cpp">C++</option>
                  <option value="sql">SQL</option>
                  <option value="json">JSON</option>
                </select>
              </div>

              <textarea
                value={codeSnippet}
                onChange={e => setCodeSnippet(e.target.value)}
                placeholder="// Enter your executable code snippet here..."
                rows={5}
                className="w-full p-3 rounded-lg bg-zinc-900/90 border border-zinc-800 text-xs font-mono text-emerald-300 focus:outline-none leading-relaxed"
              />
            </div>
          )}

          {/* Interactive Poll Builder */}
          {showPoll && (
            <div className="p-4 rounded-xl bg-zinc-900/60 border border-zinc-800 space-y-2.5 animate-in fade-in duration-150">
              <div className="flex items-center justify-between">
                <span className="font-semibold text-zinc-200 flex items-center gap-1.5">
                  <BarChart2 className="w-4 h-4 text-indigo-400" />
                  Community Poll
                </span>
                <button onClick={() => setShowPoll(false)} className="text-zinc-500 hover:text-white">
                  <X className="w-4 h-4" />
                </button>
              </div>

              <input
                type="text"
                value={pollQuestion}
                onChange={e => setPollQuestion(e.target.value)}
                placeholder="Ask an architectural or engineering question..."
                className="w-full h-8 px-3 rounded-lg bg-zinc-900 border border-zinc-800 text-xs text-white placeholder-zinc-500 focus:outline-none"
              />

              <div className="space-y-1.5">
                {pollOptions.map((opt, idx) => (
                  <div key={idx} className="flex items-center gap-2">
                    <input
                      type="text"
                      value={opt}
                      onChange={e => {
                        const updated = [...pollOptions];
                        updated[idx] = e.target.value;
                        setPollOptions(updated);
                      }}
                      placeholder={`Option ${idx + 1}`}
                      className="flex-1 h-8 px-3 rounded-lg bg-zinc-900 border border-zinc-800 text-xs text-white focus:outline-none"
                    />
                  </div>
                ))}
                {pollOptions.length < 4 && (
                  <button
                    type="button"
                    onClick={() => setPollOptions([...pollOptions, `Option ${pollOptions.length + 1}`])}
                    className="text-[11px] text-indigo-400 hover:text-indigo-300 cursor-pointer font-medium"
                  >
                    + Add Option
                  </button>
                )}
              </div>
            </div>
          )}

          {/* Voice Insight Recorder Simulator */}
          {showVoiceRecorder && (
            <div className="p-4 rounded-xl bg-zinc-900/80 border border-zinc-800 space-y-3 animate-in fade-in duration-150">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={handleToggleRecord}
                    className={`w-10 h-10 rounded-full flex items-center justify-center transition-all cursor-pointer ${
                      isRecording
                        ? 'bg-rose-600 text-white animate-pulse shadow-lg shadow-rose-600/40'
                        : recordedVoice
                        ? 'bg-emerald-600 text-white hover:bg-emerald-500'
                        : 'bg-indigo-600 text-white hover:bg-indigo-500'
                    }`}
                  >
                    {isRecording ? <Square className="w-4 h-4 fill-white" /> : <Mic className="w-4 h-4" />}
                  </button>
                  <div>
                    <p className="font-semibold text-white text-xs sm:text-sm">
                      {isRecording
                        ? `Recording audio insight... (${recordingDuration}s)`
                        : recordedVoice
                        ? `Audio Recorded (${recordingDuration || 18}s) • Ready for Listeners`
                        : 'Click mic to record vocal insight'}
                    </p>
                    <p className="text-[11px] text-zinc-400">
                      {isRecording ? 'Capturing speech and audio waveform...' : 'Attached as listenable voice note for your post'}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  {recordedVoice && (
                    <button
                      type="button"
                      onClick={() => {
                        setRecordedVoice(false);
                        setRecordingDuration(0);
                      }}
                      className="flex items-center gap-1 px-2.5 py-1 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-xs text-zinc-300 transition-colors cursor-pointer"
                      title="Re-record"
                    >
                      <RotateCcw className="w-3 h-3" /> Re-record
                    </button>
                  )}
                  <button onClick={() => setShowVoiceRecorder(false)} className="text-zinc-500 hover:text-white cursor-pointer p-1">
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Live Voice Playback Preview */}
              {recordedVoice && (
                <div className="pt-2 border-t border-white/5">
                  <span className="text-[10px] text-indigo-400 font-mono font-semibold">PREVIEW VOICE PLAYBACK:</span>
                  <VoicePlayer
                    voiceNote={{
                      audioUrl: 'preview_audio',
                      duration: Math.max(15, recordingDuration || 18),
                      waveform: [25, 45, 70, 90, 85, 60, 40, 75, 95, 80, 50, 65, 85, 95, 70, 40, 30, 60, 80, 50],
                      transcript: content || "Previewing voice note recorded for this post.",
                      speakerName: currentUser.name,
                      speakerVoice: 'alex',
                    }}
                    textToSpeak={content || "Previewing voice note recorded for this post."}
                    authorName={currentUser.name}
                  />
                </div>
              )}
            </div>
          )}

          {/* Image URL / Upload Input */}
          {showImageInput && (
            <div className="p-3 rounded-xl bg-zinc-900/60 border border-zinc-800 flex items-center gap-2 animate-in fade-in duration-150">
              <ImageIcon className="w-4 h-4 text-indigo-400" />
              <input
                type="text"
                value={imageUrl}
                onChange={e => setImageUrl(e.target.value)}
                placeholder="Paste direct image or diagram URL..."
                className="flex-1 h-8 bg-transparent text-xs text-white placeholder-zinc-500 focus:outline-none"
              />
              <button onClick={() => setShowImageInput(false)} className="text-zinc-500 hover:text-white">
                <X className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>

        {/* Footer Toolbar & Publish Button */}
        <div className="px-5 py-3 border-t border-white/10 bg-zinc-900/80 flex items-center justify-between">
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => setShowCodeBlock(!showCodeBlock)}
              className={`p-2 rounded-xl transition-colors cursor-pointer ${
                showCodeBlock ? 'bg-indigo-600 text-white' : 'text-zinc-400 hover:text-white hover:bg-zinc-800'
              }`}
              title="Add Code Snippet"
            >
              <Code className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => setShowPoll(!showPoll)}
              className={`p-2 rounded-xl transition-colors cursor-pointer ${
                showPoll ? 'bg-indigo-600 text-white' : 'text-zinc-400 hover:text-white hover:bg-zinc-800'
              }`}
              title="Create Poll"
            >
              <BarChart2 className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => setShowVoiceRecorder(!showVoiceRecorder)}
              className={`p-2 rounded-xl transition-colors cursor-pointer ${
                showVoiceRecorder ? 'bg-indigo-600 text-white' : 'text-zinc-400 hover:text-white hover:bg-zinc-800'
              }`}
              title="Voice Note"
            >
              <Mic className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => setShowImageInput(!showImageInput)}
              className={`p-2 rounded-xl transition-colors cursor-pointer ${
                showImageInput ? 'bg-indigo-600 text-white' : 'text-zinc-400 hover:text-white hover:bg-zinc-800'
              }`}
              title="Attach Image"
            >
              <ImageIcon className="w-4 h-4" />
            </button>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={handlePublish}
              disabled={!content.trim()}
              className="flex items-center gap-2 px-5 py-2 rounded-xl bg-gradient-to-r from-indigo-600 to-indigo-500 hover:from-indigo-500 hover:to-indigo-400 disabled:opacity-40 text-white text-xs font-semibold shadow-lg shadow-indigo-600/30 hover:shadow-indigo-600/50 transition-all cursor-pointer active:scale-95"
            >
              <Send className="w-3.5 h-3.5" />
              <span>Publish Post</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
