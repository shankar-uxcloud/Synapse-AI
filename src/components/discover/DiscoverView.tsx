import React, { useState } from 'react';
import {
  Compass,
  Sparkles,
  TrendingUp,
  Users,
  Radio,
  Search,
  UserPlus,
  Check,
  CheckCircle2,
  Cpu,
  Zap,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useApp } from '../../context/AppContext';

export const DiscoverView: React.FC = () => {
  const { allUsers, currentUser, toggleFollow, isFollowing } = useAuth();
  const { communities, setSelectedCommunityId, setActiveTab } = useApp();

  const [search, setSearch] = useState<string>('');

  const trendingTopics = [
    { tag: 'Rust', posts: '45.2K', desc: 'io_uring, lock-free queues & zero-cost abstractions' },
    { tag: 'MultiAgent', posts: '38.9K', desc: 'Autonomous DAG execution with Gemini 3.6' },
    { tag: 'WebGPU', posts: '24.1K', desc: 'In-browser tensor acceleration and shader pipelines' },
    { tag: 'DistributedDB', posts: '19.8K', desc: 'Raft consensus and memory-mapped write-ahead logs' },
    { tag: 'ZeroKnowledge', posts: '15.4K', desc: 'zk-SNARKs and verifiable computation networks' },
  ];

  const suggestedEngineers = allUsers.filter(u => u.id !== currentUser.id);

  return (
    <div className="w-full max-w-7xl mx-auto px-3 sm:px-6 py-6 space-y-6 animate-in fade-in duration-200">
      {/* Header Banner */}
      <div className="glass-panel rounded-2xl p-6 border border-white/5 shadow-2xl bg-gradient-to-r from-indigo-950/40 via-purple-950/20 to-zinc-950 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-indigo-400" />
            <h1 className="text-xl font-bold text-white tracking-tight">AI Neural Discovery</h1>
          </div>
          <p className="text-xs text-zinc-400">
            Vector embeddings match your engineering interests with researchers, stage sessions, and systems code.
          </p>
        </div>

        <div className="relative w-full md:w-80">
          <Search className="w-4 h-4 text-zinc-400 absolute left-3 top-2.5 pointer-events-none" />
          <input
            type="text"
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Search AI models, systems code, engineers..."
            className="w-full h-9 pl-9 pr-3 rounded-xl bg-zinc-900 border border-zinc-800 text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-indigo-500"
          />
        </div>
      </div>

      {/* Grid: Trending Topics & Top Engineers */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left: Recommended Engineers (8 cols) */}
        <div className="lg:col-span-8 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-bold text-white text-sm flex items-center gap-2">
              <Users className="w-4 h-4 text-indigo-400" />
              AI-Matched Principal Engineers & Researchers
            </h3>
            <span className="text-[10px] text-zinc-500 font-mono">Similarity Score &gt; 92%</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {suggestedEngineers.map((user, idx) => {
              const following = isFollowing(user.id);
              const affinity = 98 - idx * 3;
              return (
                <div
                  key={user.id}
                  className="glass-card rounded-2xl p-4 border border-white/5 hover:border-white/10 transition-all shadow-xl space-y-3 flex flex-col justify-between"
                >
                  <div className="space-y-2.5">
                    <div className="flex items-start justify-between">
                      <div className="flex items-center gap-3">
                        <img src={user.avatar} alt={user.name} className="w-11 h-11 rounded-xl object-cover ring-1 ring-white/10" />
                        <div>
                          <div className="flex items-center gap-1.5">
                            <span className="font-bold text-white text-xs">{user.name}</span>
                            {user.isVerified && <CheckCircle2 className="w-3.5 h-3.5 text-indigo-400" />}
                          </div>
                          <p className="text-[11px] text-zinc-400">@{user.username}</p>
                        </div>
                      </div>

                      <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 font-bold">
                        {affinity}% Match
                      </span>
                    </div>

                    <p className="text-xs text-zinc-300 leading-relaxed line-clamp-2">{user.bio}</p>

                    <div className="flex flex-wrap gap-1 pt-1">
                      {user.skills.slice(0, 3).map(skill => (
                        <span key={skill} className="px-2 py-0.5 rounded bg-zinc-900 border border-zinc-800 text-[10px] font-mono text-zinc-400">
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="pt-3 border-t border-white/5 flex items-center justify-between">
                    <span className="text-[10px] font-mono text-zinc-500">Rep: {user.reputationScore}</span>
                    <button
                      onClick={() => toggleFollow(user.id)}
                      className={`flex items-center gap-1 px-3 py-1.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                        following
                          ? 'bg-zinc-800 text-zinc-300 hover:bg-zinc-700'
                          : 'bg-indigo-600 hover:bg-indigo-500 text-white shadow-sm shadow-indigo-600/30'
                      }`}
                    >
                      {following ? <Check className="w-3 h-3" /> : <UserPlus className="w-3 h-3" />}
                      <span>{following ? 'Following' : 'Follow'}</span>
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right: Trending Topics & Stage Hubs (4 cols) */}
        <div className="lg:col-span-4 space-y-5">
          {/* Trending Topics List */}
          <div className="glass-card rounded-2xl p-4 border border-white/5 shadow-xl space-y-3">
            <div className="flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-amber-400" />
              <h3 className="text-xs font-semibold text-white">Dominant Vector Clusters</h3>
            </div>

            <div className="space-y-2">
              {trendingTopics.map(topic => (
                <div key={topic.tag} className="p-2.5 rounded-xl hover:bg-zinc-850/60 transition-colors cursor-pointer space-y-0.5">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-white text-xs font-mono">#{topic.tag}</span>
                    <span className="text-[10px] text-zinc-500 font-mono">{topic.posts} papers</span>
                  </div>
                  <p className="text-[11px] text-zinc-400 leading-tight">{topic.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Active Live Audio Stages */}
          <div className="glass-card rounded-2xl p-4 border border-white/5 shadow-xl space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Radio className="w-4 h-4 text-rose-400 animate-pulse" />
                <h3 className="text-xs font-semibold text-white">Live Stages Right Now</h3>
              </div>
              <span className="text-[10px] text-rose-400 font-mono font-bold">LIVE</span>
            </div>

            <div className="space-y-2.5">
              {communities.filter(c => c.stageActive).map(comm => (
                <div key={comm.id} className="p-3 rounded-xl bg-zinc-900/60 border border-white/5 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="font-semibold text-white text-xs">{comm.name}</span>
                    <span className="text-[10px] text-zinc-400 font-mono">{comm.stageListeners} tuned in</span>
                  </div>
                  <p className="text-[11px] text-zinc-300">{comm.stageTopic}</p>
                  <button
                    onClick={() => {
                      setSelectedCommunityId(comm.id);
                      setActiveTab('communities');
                    }}
                    className="w-full py-1.5 rounded-lg bg-rose-600/20 hover:bg-rose-600/40 text-rose-300 border border-rose-500/30 text-xs font-semibold transition-colors cursor-pointer"
                  >
                    Join Stage Audio
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
