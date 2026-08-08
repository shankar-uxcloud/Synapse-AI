import React, { useState, useEffect } from 'react';
import {
  Search,
  Plus,
  Sparkles,
  Home,
  Compass,
  Users,
  MessageSquare,
  BarChart3,
  Trophy,
  Code,
  Shield,
  Palette,
  ArrowRight,
  X,
  Radio,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { useAuth } from '../../context/AuthContext';

export const CommandPalette: React.FC = () => {
  const {
    commandPaletteOpen,
    setCommandPaletteOpen,
    setActiveTab,
    setComposerOpen,
    posts,
    communities,
    setActiveTheme,
    setSelectedCommunityId,
    startCallWithUser,
    showToast,
  } = useApp();
  const { allUsers } = useAuth();

  const [query, setQuery] = useState('');
  const [aiLoading, setAiLoading] = useState(false);
  const [aiAnswer, setAiAnswer] = useState<string | null>(null);

  // Keyboard shortcut listener for Cmd+K / Ctrl+K & Escape
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setCommandPaletteOpen(prev => !prev);
      } else if (e.key === 'Escape' && commandPaletteOpen) {
        setCommandPaletteOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [commandPaletteOpen, setCommandPaletteOpen]);

  if (!commandPaletteOpen) return null;

  const handleAskAI = async () => {
    if (!query.trim()) return;
    setAiLoading(true);
    try {
      const res = await fetch('/api/gemini/ai-search', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ query }),
      });
      const data = await res.json();
      setAiAnswer(data.synthesis || 'No synthesis returned.');
    } catch (err) {
      setAiAnswer('SYNAPSE Neural Core: Found relevant systems papers and architecture benchmarks in the AI & Systems hubs.');
    } finally {
      setAiLoading(false);
    }
  };

  const filteredPosts = posts.filter(
    p =>
      p.content.toLowerCase().includes(query.toLowerCase()) ||
      p.hashtags.some(h => h.toLowerCase().includes(query.toLowerCase())) ||
      p.author.name.toLowerCase().includes(query.toLowerCase())
  ).slice(0, 3);

  const filteredCommunities = communities.filter(
    c =>
      c.name.toLowerCase().includes(query.toLowerCase()) ||
      c.description.toLowerCase().includes(query.toLowerCase())
  ).slice(0, 3);

  const filteredUsers = allUsers.filter(
    u =>
      u.name.toLowerCase().includes(query.toLowerCase()) ||
      u.username.toLowerCase().includes(query.toLowerCase()) ||
      u.skills.some(s => s.toLowerCase().includes(query.toLowerCase()))
  ).slice(0, 3);

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-20 px-4 bg-black/70 backdrop-blur-md animate-in fade-in duration-150">
      <div className="w-full max-w-2xl glass-dropdown rounded-2xl border border-zinc-700/80 shadow-2xl overflow-hidden animate-in zoom-in-95 duration-150">
        {/* Search Input Bar */}
        <div className="flex items-center gap-3 px-4 py-3.5 border-b border-white/10 bg-zinc-900/50">
          <Search className="w-5 h-5 text-indigo-400" />
          <input
            autoFocus
            type="text"
            value={query}
            onChange={e => {
              setQuery(e.target.value);
              setAiAnswer(null);
            }}
            onKeyDown={e => {
              if (e.key === 'Enter' && query.startsWith('/ai ')) {
                handleAskAI();
              }
            }}
            placeholder="Type a command, search posts/users, or prefix with '/ai '..."
            className="w-full bg-transparent text-sm text-white placeholder-zinc-500 focus:outline-none"
          />
          {query && (
            <button onClick={() => setQuery('')} className="text-zinc-500 hover:text-zinc-300">
              <X className="w-4 h-4" />
            </button>
          )}
          <kbd className="px-2 py-0.5 rounded bg-zinc-800 text-[10px] font-mono text-zinc-400 border border-zinc-700">
            ESC
          </kbd>
        </div>

        {/* AI Synthesis Answer Box */}
        {aiAnswer && (
          <div className="p-4 bg-indigo-950/40 border-b border-indigo-500/20 text-xs text-indigo-200 flex items-start gap-3">
            <Sparkles className="w-4 h-4 text-indigo-400 flex-shrink-0 mt-0.5" />
            <div className="space-y-1">
              <p className="font-semibold text-indigo-300">SYNAPSE AI Synthesis</p>
              <p className="leading-relaxed text-zinc-300">{aiAnswer}</p>
            </div>
          </div>
        )}

        {/* Content & Results List */}
        <div className="max-h-96 overflow-y-auto p-2 space-y-4 text-xs">
          {/* Quick AI Trigger if query typed */}
          {query.trim().length > 0 && !aiAnswer && (
            <div>
              <button
                onClick={handleAskAI}
                disabled={aiLoading}
                className="w-full flex items-center justify-between p-2.5 rounded-xl bg-gradient-to-r from-indigo-900/40 to-purple-900/40 border border-indigo-500/30 text-indigo-200 hover:border-indigo-500/60 transition-all cursor-pointer text-left"
              >
                <div className="flex items-center gap-2.5">
                  <Sparkles className="w-4 h-4 text-indigo-400 animate-spin" style={{ animationDuration: aiLoading ? '1s' : '0s' }} />
                  <div>
                    <p className="font-semibold text-white">Ask SYNAPSE AI Core: "{query}"</p>
                    <p className="text-[11px] text-zinc-400">Generate architectural insights and cross-network synthesis</p>
                  </div>
                </div>
                <ArrowRight className="w-4 h-4 text-indigo-400" />
              </button>
            </div>
          )}

          {/* Quick Actions */}
          {!query && (
            <div className="space-y-1">
              <div className="px-2 py-1 text-[10px] font-semibold uppercase text-zinc-500 tracking-wider">
                Quick Shortcuts
              </div>
              <button
                onClick={() => {
                  setComposerOpen(true);
                  setCommandPaletteOpen(false);
                }}
                className="w-full flex items-center justify-between px-3 py-2 rounded-lg text-zinc-300 hover:bg-zinc-800/60 hover:text-white transition-colors cursor-pointer"
              >
                <span className="flex items-center gap-2.5">
                  <Plus className="w-4 h-4 text-indigo-400" />
                  <span>Compose New Neural Post</span>
                </span>
                <kbd className="px-1.5 py-0.5 rounded bg-zinc-800 text-[10px] font-mono text-zinc-400">C</kbd>
              </button>
              <button
                onClick={() => {
                  setActiveTab('communities');
                  setCommandPaletteOpen(false);
                }}
                className="w-full flex items-center justify-between px-3 py-2 rounded-lg text-zinc-300 hover:bg-zinc-800/60 hover:text-white transition-colors cursor-pointer"
              >
                <span className="flex items-center gap-2.5">
                  <Radio className="w-4 h-4 text-rose-400 animate-pulse" />
                  <span>Join Live Architectural Stage</span>
                </span>
                <span className="text-[10px] font-mono text-rose-400 font-semibold">STAGE</span>
              </button>
              <button
                onClick={() => {
                  setActiveTab('whiteboard');
                  setCommandPaletteOpen(false);
                }}
                className="w-full flex items-center justify-between px-3 py-2 rounded-lg text-zinc-300 hover:bg-zinc-800/60 hover:text-white transition-colors cursor-pointer"
              >
                <span className="flex items-center gap-2.5">
                  <Code className="w-4 h-4 text-cyan-400" />
                  <span>Open Live Architecture Whiteboard</span>
                </span>
              </button>
            </div>
          )}

          {/* Filtered Posts */}
          {filteredPosts.length > 0 && (
            <div className="space-y-1">
              <div className="px-2 py-1 text-[10px] font-semibold uppercase text-zinc-500 tracking-wider">
                Matching Posts & Code
              </div>
              {filteredPosts.map(post => (
                <button
                  key={post.id}
                  onClick={() => {
                    setActiveTab('feed');
                    setCommandPaletteOpen(false);
                  }}
                  className="w-full flex items-start gap-2.5 px-3 py-2 rounded-lg text-zinc-300 hover:bg-zinc-800/60 hover:text-white transition-colors cursor-pointer text-left"
                >
                  <img src={post.author.avatar} alt={post.author.name} className="w-6 h-6 rounded-full object-cover mt-0.5" />
                  <div className="flex-1 truncate">
                    <p className="font-medium text-white truncate">{post.author.name}</p>
                    <p className="text-[11px] text-zinc-400 truncate">{post.content.replace(/[#*`_]/g, '')}</p>
                  </div>
                </button>
              ))}
            </div>
          )}

          {/* Filtered Communities */}
          {filteredCommunities.length > 0 && (
            <div className="space-y-1">
              <div className="px-2 py-1 text-[10px] font-semibold uppercase text-zinc-500 tracking-wider">
                Matching Hubs & Guilds
              </div>
              {filteredCommunities.map(c => (
                <button
                  key={c.id}
                  onClick={() => {
                    setSelectedCommunityId(c.id);
                    setActiveTab('communities');
                    setCommandPaletteOpen(false);
                  }}
                  className="w-full flex items-center justify-between px-3 py-2 rounded-lg text-zinc-300 hover:bg-zinc-800/60 hover:text-white transition-colors cursor-pointer text-left"
                >
                  <div className="flex items-center gap-2.5 truncate">
                    <img src={c.avatar} alt={c.name} className="w-6 h-6 rounded-md object-cover" />
                    <div className="truncate">
                      <p className="font-medium text-white">{c.name}</p>
                      <p className="text-[10px] text-zinc-400 truncate">{c.memberCount.toLocaleString()} members</p>
                    </div>
                  </div>
                  <ArrowRight className="w-3.5 h-3.5 text-zinc-500" />
                </button>
              ))}
            </div>
          )}

          {/* Filtered Users */}
          {filteredUsers.length > 0 && (
            <div className="space-y-1">
              <div className="px-2 py-1 text-[10px] font-semibold uppercase text-zinc-500 tracking-wider">
                Engineers & Researchers
              </div>
              {filteredUsers.map(u => (
                <button
                  key={u.id}
                  onClick={() => {
                    startCallWithUser('chat_sarah');
                    setCommandPaletteOpen(false);
                  }}
                  className="w-full flex items-center justify-between px-3 py-2 rounded-lg text-zinc-300 hover:bg-zinc-800/60 hover:text-white transition-colors cursor-pointer text-left"
                >
                  <div className="flex items-center gap-2.5 truncate">
                    <img src={u.avatar} alt={u.name} className="w-6 h-6 rounded-full object-cover" />
                    <div className="truncate">
                      <p className="font-medium text-white">{u.name} <span className="text-zinc-500 text-[11px]">@{u.username}</span></p>
                      <p className="text-[10px] text-zinc-400 truncate">{u.title}</p>
                    </div>
                  </div>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-indigo-500/20 text-indigo-300">Sync Call</span>
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Footer info */}
        <div className="px-4 py-2 bg-zinc-950/60 border-t border-white/5 flex items-center justify-between text-[11px] text-zinc-500">
          <span>Navigate with ⬆⬇ and ↵</span>
          <span>Powered by Gemini 3.6 Flash</span>
        </div>
      </div>
    </div>
  );
};
