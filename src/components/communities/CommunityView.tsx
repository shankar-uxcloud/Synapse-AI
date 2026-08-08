import React, { useState } from 'react';
import {
  Users,
  Radio,
  Plus,
  Search,
  Check,
  Award,
  Sparkles,
  ArrowLeft,
  BookOpen,
  Volume2,
  Mic,
  Hand,
  ChevronRight,
  Shield,
  Layers,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { useAuth } from '../../context/AuthContext';
import { PostCard } from '../feed/PostCard';
import { Community } from '../../types';

export const CommunityView: React.FC = () => {
  const {
    communities,
    selectedCommunityId,
    setSelectedCommunityId,
    toggleJoinCommunity,
    createCommunity,
    posts,
    setComposerOpen,
    showToast,
    addXP,
  } = useApp();
  const { currentUser } = useAuth();

  const [categoryFilter, setCategoryFilter] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [createModalOpen, setCreateModalOpen] = useState<boolean>(false);

  // Form State for creating a community
  const [newCommName, setNewCommName] = useState('');
  const [newCommDesc, setNewCommDesc] = useState('');
  const [newCommCategory, setNewCommCategory] = useState('AI & Machine Learning');
  const [newCommRules, setNewCommRules] = useState('1. Share benchmarks with reproduction steps\n2. Maintain high signal-to-noise ratio');

  // Stage Room State
  const [stageListening, setStageListening] = useState<boolean>(false);
  const [handRaised, setHandRaised] = useState<boolean>(false);

  const categories = ['All', 'AI & Machine Learning', 'Systems & Architecture', 'Languages', 'Graphics & Shaders', 'Product & Design'];

  const filteredCommunities = communities.filter(c => {
    const matchesCat = categoryFilter === 'All' || c.category === categoryFilter;
    const matchesSearch = c.name.toLowerCase().includes(searchQuery.toLowerCase()) || c.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCat && matchesSearch;
  });

  const selectedCommunity = communities.find(c => c.id === selectedCommunityId);
  const communityPosts = posts.filter(p => p.communityId === selectedCommunityId);

  const handleCreateSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCommName.trim()) return;

    createCommunity({
      name: newCommName,
      slug: newCommName.toLowerCase().replace(/\s+/g, '-'),
      description: newCommDesc,
      avatar: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=200&auto=format&fit=crop&q=80',
      banner: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=1200&auto=format&fit=crop&q=80',
      category: newCommCategory,
      rules: newCommRules.split('\n').filter(Boolean),
    });

    setCreateModalOpen(false);
    setNewCommName('');
    setNewCommDesc('');
  };

  const handleToggleStage = () => {
    if (stageListening) {
      setStageListening(false);
      setHandRaised(false);
      showToast('Disconnected from Stage Room', 'info');
    } else {
      setStageListening(true);
      addXP(25, 'Tuned in to community architectural stage');
      showToast('Connected to live Stage Audio Stream', 'success');
    }
  };

  return (
    <div className="w-full max-w-7xl mx-auto px-3 sm:px-6 py-6 space-y-6">
      {/* If a Community is Selected: Render Detailed Hub View */}
      {selectedCommunity ? (
        <div className="space-y-6 animate-in fade-in duration-200">
          {/* Back Button */}
          <button
            onClick={() => setSelectedCommunityId(null)}
            className="flex items-center gap-1.5 text-xs text-zinc-400 hover:text-white transition-colors cursor-pointer font-medium"
          >
            <ArrowLeft className="w-4 h-4" /> Back to All Guilds & Hubs
          </button>

          {/* Banner & Header */}
          <div className="glass-panel rounded-2xl overflow-hidden border border-white/5 shadow-2xl relative">
            <div className="h-44 sm:h-56 w-full relative">
              <img
                src={selectedCommunity.banner}
                alt={selectedCommunity.name}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/40 to-transparent" />
            </div>

            <div className="px-6 pb-6 pt-0 relative -mt-12 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div className="flex items-end gap-4">
                <img
                  src={selectedCommunity.avatar}
                  alt={selectedCommunity.name}
                  className="w-24 h-24 rounded-2xl object-cover ring-4 ring-zinc-950 shadow-2xl"
                />
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <h1 className="text-xl font-bold text-white tracking-tight">{selectedCommunity.name}</h1>
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
                      {selectedCommunity.category}
                    </span>
                  </div>
                  <p className="text-xs text-zinc-300 max-w-xl leading-relaxed">{selectedCommunity.description}</p>
                </div>
              </div>

              {/* Stats & Join Button */}
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-4 text-xs font-mono text-zinc-400 bg-zinc-900/80 px-4 py-2 rounded-xl border border-white/5">
                  <div>
                    <span className="text-white font-bold">{selectedCommunity.memberCount.toLocaleString()}</span> members
                  </div>
                  <div>
                    <span className="text-white font-bold">{selectedCommunity.postCount}</span> posts
                  </div>
                </div>

                <button
                  onClick={() => toggleJoinCommunity(selectedCommunity.id)}
                  className={`px-5 py-2.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                    selectedCommunity.isJoined
                      ? 'bg-zinc-800 text-zinc-300 hover:bg-zinc-700'
                      : 'bg-indigo-600 hover:bg-indigo-500 text-white shadow-lg shadow-indigo-600/30'
                  }`}
                >
                  {selectedCommunity.isJoined ? 'Joined' : '+ Join Guild'}
                </button>
              </div>
            </div>
          </div>

          {/* Live Stage Room Bar (If Active) */}
          {selectedCommunity.stageActive && (
            <div className="p-4 rounded-2xl bg-gradient-to-r from-rose-950/60 via-purple-950/40 to-zinc-900 border border-rose-500/40 shadow-xl space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-rose-600 flex items-center justify-center text-white shadow-lg shadow-rose-600/30">
                    <Radio className="w-5 h-5 animate-pulse" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] uppercase font-mono px-2 py-0.5 rounded bg-rose-500/20 text-rose-300 font-bold">
                        Live Audio Stage
                      </span>
                      <span className="text-xs text-zinc-400 font-mono">
                        {selectedCommunity.stageListeners || 184} listening
                      </span>
                    </div>
                    <p className="text-sm font-semibold text-white mt-0.5">{selectedCommunity.stageTopic}</p>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  {stageListening && (
                    <button
                      onClick={() => {
                        setHandRaised(!handRaised);
                        showToast(handRaised ? 'Hand lowered' : 'Hand raised to speak on stage', 'info');
                      }}
                      className={`p-2 rounded-xl border transition-colors cursor-pointer ${
                        handRaised ? 'bg-amber-500/20 border-amber-500/50 text-amber-300' : 'bg-zinc-800 text-zinc-400 hover:text-white'
                      }`}
                      title="Raise Hand to Speak"
                    >
                      <Hand className="w-4 h-4" />
                    </button>
                  )}
                  <button
                    onClick={handleToggleStage}
                    className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                      stageListening
                        ? 'bg-rose-900/60 hover:bg-rose-900 text-rose-200 border border-rose-500/40'
                        : 'bg-rose-600 hover:bg-rose-500 text-white shadow-md shadow-rose-600/30'
                    }`}
                  >
                    {stageListening ? 'Leave Stage' : 'Listen In'}
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Grid Layout: Feed (8 cols) & Guild Rules / Pinned (4 cols) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-8 space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-semibold text-white">Hub Discussions & Papers</h3>
                <button
                  onClick={() => setComposerOpen(true)}
                  className="px-3.5 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold cursor-pointer"
                >
                  + Post to Guild
                </button>
              </div>

              {communityPosts.length > 0 ? (
                communityPosts.map(post => <PostCard key={post.id} post={post} />)
              ) : (
                <div className="glass-card p-8 rounded-2xl text-center space-y-2 border border-white/5">
                  <BookOpen className="w-8 h-8 text-indigo-400 mx-auto" />
                  <p className="text-sm font-semibold text-white">No discussions in this guild yet</p>
                  <p className="text-xs text-zinc-400">Start the conversation by publishing the first architecture paper!</p>
                </div>
              )}
            </div>

            <div className="lg:col-span-4 space-y-4">
              {/* Guild Rules */}
              <div className="glass-card rounded-2xl p-4 border border-white/5 shadow-xl space-y-3">
                <div className="flex items-center gap-2">
                  <Shield className="w-4 h-4 text-indigo-400" />
                  <h4 className="text-xs font-semibold text-white">Guild Principles & Standards</h4>
                </div>
                <div className="space-y-2 text-xs text-zinc-300">
                  {selectedCommunity.rules.map((rule, idx) => (
                    <div key={idx} className="p-2 rounded-lg bg-zinc-900/60 border border-white/5 text-[11px] leading-relaxed">
                      {rule}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      ) : (
        /* Community Explorer Hub Directory */
        <div className="space-y-6 animate-in fade-in duration-200">
          {/* Top Title & Actions */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h1 className="text-xl font-bold text-white tracking-tight">Hubs, Guilds & Working Groups</h1>
              <p className="text-xs text-zinc-400">
                Join verified domain guilds, attend live audio stages, and collaborate on system specifications.
              </p>
            </div>

            <button
              onClick={() => setCreateModalOpen(true)}
              className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-gradient-to-r from-indigo-600 to-indigo-500 hover:from-indigo-500 hover:to-indigo-400 text-white text-xs font-semibold shadow-lg shadow-indigo-600/30 cursor-pointer self-start sm:self-auto"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Create New Guild</span>
            </button>
          </div>

          {/* Search & Category Filter Chips */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
            <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none">
              {categories.map(cat => (
                <button
                  key={cat}
                  onClick={() => setCategoryFilter(cat)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                    categoryFilter === cat
                      ? 'bg-indigo-600 text-white font-semibold'
                      : 'bg-zinc-900 text-zinc-400 hover:text-white border border-zinc-800'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="relative w-full md:w-72">
              <Search className="w-4 h-4 text-zinc-400 absolute left-3 top-2.5 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                placeholder="Search guilds & topics..."
                className="w-full h-9 pl-9 pr-3 rounded-xl bg-zinc-900 border border-zinc-800 text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-indigo-500"
              />
            </div>
          </div>

          {/* Communities Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredCommunities.map(comm => (
              <div
                key={comm.id}
                className="glass-card rounded-2xl border border-white/5 hover:border-white/10 transition-all duration-200 overflow-hidden shadow-xl flex flex-col justify-between group"
              >
                {/* Banner & Avatar */}
                <div className="relative h-28 w-full cursor-pointer" onClick={() => setSelectedCommunityId(comm.id)}>
                  <img src={comm.banner} alt={comm.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                  <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/40 to-transparent" />
                  {comm.stageActive && (
                    <div className="absolute top-2.5 right-2.5 flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-rose-500/90 text-white text-[10px] font-mono font-bold shadow-lg animate-pulse">
                      <Radio className="w-3 h-3" /> LIVE STAGE
                    </div>
                  )}
                </div>

                <div className="p-4 pt-0 -mt-7 relative space-y-3 flex-1 flex flex-col justify-between">
                  <div className="space-y-2">
                    <div className="flex items-end justify-between">
                      <img
                        src={comm.avatar}
                        alt={comm.name}
                        className="w-14 h-14 rounded-xl object-cover ring-2 ring-zinc-950 shadow-md cursor-pointer"
                        onClick={() => setSelectedCommunityId(comm.id)}
                      />
                      <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-zinc-800 text-zinc-400 border border-zinc-700">
                        {comm.category}
                      </span>
                    </div>

                    <div>
                      <h3
                        onClick={() => setSelectedCommunityId(comm.id)}
                        className="font-bold text-white text-sm hover:text-indigo-400 transition-colors cursor-pointer"
                      >
                        {comm.name}
                      </h3>
                      <p className="text-[11px] text-zinc-400 leading-relaxed line-clamp-2 mt-1">
                        {comm.description}
                      </p>
                    </div>
                  </div>

                  {/* Footer Meta & Join */}
                  <div className="pt-3 border-t border-white/5 flex items-center justify-between text-xs">
                    <div className="flex items-center gap-3 text-[11px] text-zinc-400 font-mono">
                      <span>{comm.memberCount.toLocaleString()} members</span>
                      <span>•</span>
                      <span>{comm.postCount} posts</span>
                    </div>

                    <button
                      onClick={() => toggleJoinCommunity(comm.id)}
                      className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                        comm.isJoined
                          ? 'bg-zinc-800 text-zinc-300 hover:bg-zinc-700'
                          : 'bg-indigo-600 hover:bg-indigo-500 text-white shadow-sm shadow-indigo-600/30'
                      }`}
                    >
                      {comm.isJoined ? 'Joined' : '+ Join'}
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Create Guild Modal */}
      {createModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-md animate-in fade-in duration-150">
          <div className="w-full max-w-lg glass-dropdown rounded-2xl border border-zinc-700/80 shadow-2xl p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-bold text-white text-base">Found a New Engineering Guild</h3>
              <button onClick={() => setCreateModalOpen(false)} className="text-zinc-400 hover:text-white">✕</button>
            </div>

            <form onSubmit={handleCreateSubmit} className="space-y-3.5 text-xs">
              <div>
                <label className="text-[11px] font-semibold text-zinc-300 block mb-1">Guild Name</label>
                <input
                  type="text"
                  required
                  value={newCommName}
                  onChange={e => setNewCommName(e.target.value)}
                  placeholder="e.g. Distributed Consensus & Raft Protocols"
                  className="w-full h-9 px-3 rounded-xl bg-zinc-900 border border-zinc-800 text-white focus:outline-none focus:border-indigo-500"
                />
              </div>

              <div>
                <label className="text-[11px] font-semibold text-zinc-300 block mb-1">Category</label>
                <select
                  value={newCommCategory}
                  onChange={e => setNewCommCategory(e.target.value)}
                  className="w-full h-9 px-3 rounded-xl bg-zinc-900 border border-zinc-800 text-white focus:outline-none focus:border-indigo-500"
                >
                  <option value="AI & Machine Learning">AI & Machine Learning</option>
                  <option value="Systems & Architecture">Systems & Architecture</option>
                  <option value="Languages">Languages (Rust, Zig, Go)</option>
                  <option value="Graphics & Shaders">Graphics & Shaders</option>
                  <option value="Product & Design">Product & Design</option>
                </select>
              </div>

              <div>
                <label className="text-[11px] font-semibold text-zinc-300 block mb-1">Mission / Scope</label>
                <textarea
                  rows={3}
                  required
                  value={newCommDesc}
                  onChange={e => setNewCommDesc(e.target.value)}
                  placeholder="Describe the research direction and technical depth expected from members..."
                  className="w-full p-3 rounded-xl bg-zinc-900 border border-zinc-800 text-white focus:outline-none focus:border-indigo-500"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setCreateModalOpen(false)}
                  className="px-4 py-2 rounded-xl bg-zinc-800 text-zinc-300 hover:text-white font-medium"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold shadow-md shadow-indigo-600/30"
                >
                  Create Guild
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
