import React, { useState } from 'react';
import {
  Sparkles,
  Users,
  Flame,
  Code,
  Mic,
  Radio,
  Plus,
  TrendingUp,
  UserPlus,
  Check,
  Award,
  Zap,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { useAuth } from '../../context/AuthContext';
import { PostCard } from './PostCard';
import { Post } from '../../types';

export const FeedView: React.FC = () => {
  const { posts, setComposerOpen, selectedCommunityId, communities, setActiveTab } = useApp();
  const { currentUser, allUsers, toggleFollow, isFollowing } = useAuth();

  const [feedFilter, setFeedFilter] = useState<'for_you' | 'following' | 'trending' | 'code' | 'voice'>('for_you');
  const [selectedTag, setSelectedTag] = useState<string | null>(null);

  const tags = ['AI', 'Rust', 'Systems', 'DistributedSystems', 'DesignSystems', 'OpenSource'];

  // Filter posts based on selected tab and tags
  let filteredPosts: Post[] = [...posts];

  if (selectedCommunityId) {
    filteredPosts = filteredPosts.filter(p => p.communityId === selectedCommunityId);
  }

  if (feedFilter === 'following') {
    filteredPosts = filteredPosts.filter(p => isFollowing(p.author.id) || p.author.id === currentUser.id);
  } else if (feedFilter === 'trending') {
    filteredPosts = filteredPosts.sort((a, b) => (b.likesCount + b.sharesCount) - (a.likesCount + a.sharesCount));
  } else if (feedFilter === 'code') {
    filteredPosts = filteredPosts.filter(p => Boolean(p.codeSnippet));
  } else if (feedFilter === 'voice') {
    filteredPosts = filteredPosts.filter(p => Boolean(p.voiceNote));
  }

  if (selectedTag) {
    filteredPosts = filteredPosts.filter(p =>
      p.hashtags.some(h => h.toLowerCase() === selectedTag.toLowerCase())
    );
  }

  const activeCommunity = communities.find(c => c.id === selectedCommunityId);
  const suggestedPeers = allUsers.filter(u => u.id !== currentUser.id).slice(0, 3);

  return (
    <div className="w-full max-w-7xl mx-auto px-3 sm:px-6 py-6 grid grid-cols-1 lg:grid-cols-12 gap-6">
      {/* Center Feed Column (8 cols) */}
      <div className="lg:col-span-8 space-y-4">
        {/* Live Stage Room Banner */}
        <div className="p-3.5 sm:p-4 rounded-2xl bg-gradient-to-r from-rose-950/40 via-purple-950/30 to-zinc-900 border border-rose-500/30 flex items-center justify-between shadow-lg shadow-rose-950/20">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-rose-500/20 border border-rose-500/40 flex items-center justify-center flex-shrink-0">
              <Radio className="w-4 h-4 text-rose-400 animate-pulse" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-mono uppercase px-1.5 py-0.2 rounded bg-rose-500/30 text-rose-300 font-bold tracking-wide">
                  LIVE STAGE
                </span>
                <span className="text-[11px] text-zinc-400 font-mono">428 engineers listening</span>
              </div>
              <p className="text-xs font-semibold text-white truncate max-w-md sm:max-w-lg mt-0.5">
                Scaling Multi-Agent Reflection Loops with Gemini 3.6 Flash
              </p>
            </div>
          </div>

          <button
            onClick={() => setActiveTab('communities')}
            className="px-3 py-1.5 rounded-xl bg-rose-600 hover:bg-rose-500 text-white text-xs font-semibold shadow-md shadow-rose-600/30 transition-all cursor-pointer flex-shrink-0"
          >
            Tune In
          </button>
        </div>

        {/* Quick Post Inline Prompt Card */}
        <div className="glass-card rounded-2xl p-3.5 sm:p-4 border border-white/5 flex items-center gap-3 shadow-lg">
          <img src={currentUser.avatar} alt={currentUser.name} className="w-9 h-9 rounded-xl object-cover ring-1 ring-white/10" />
          <button
            onClick={() => setComposerOpen(true)}
            className="flex-1 h-10 px-4 rounded-xl bg-zinc-900/90 hover:bg-zinc-850 border border-zinc-800 text-left text-xs text-zinc-400 hover:text-zinc-200 transition-colors flex items-center justify-between cursor-pointer"
          >
            <span>Share a novel architecture, code snippet, or AI insight...</span>
            <div className="flex items-center gap-1.5 text-indigo-400">
              <Sparkles className="w-3.5 h-3.5" />
              <span className="text-[11px] font-medium hidden sm:inline">AI Assist</span>
            </div>
          </button>
          <button
            onClick={() => setComposerOpen(true)}
            className="w-10 h-10 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white flex items-center justify-center shadow-md shadow-indigo-600/30 transition-all cursor-pointer flex-shrink-0"
          >
            <Plus className="w-4 h-4" />
          </button>
        </div>

        {/* Feed Tab Filters */}
        <div className="flex items-center justify-between gap-2 overflow-x-auto pb-1 border-b border-white/5 text-xs font-medium scrollbar-none">
          <div className="flex items-center gap-1">
            <button
              onClick={() => setFeedFilter('for_you')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl transition-all cursor-pointer whitespace-nowrap ${
                feedFilter === 'for_you'
                  ? 'bg-indigo-600/20 text-indigo-300 border border-indigo-500/40 font-semibold'
                  : 'text-zinc-400 hover:text-zinc-200 hover:bg-zinc-800/40'
              }`}
            >
              <Sparkles className="w-3.5 h-3.5 text-indigo-400" />
              <span>For You</span>
            </button>

            <button
              onClick={() => setFeedFilter('following')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl transition-all cursor-pointer whitespace-nowrap ${
                feedFilter === 'following'
                  ? 'bg-indigo-600/20 text-indigo-300 border border-indigo-500/40 font-semibold'
                  : 'text-zinc-400 hover:text-zinc-200 hover:bg-zinc-800/40'
              }`}
            >
              <Users className="w-3.5 h-3.5" />
              <span>Following</span>
            </button>

            <button
              onClick={() => setFeedFilter('trending')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl transition-all cursor-pointer whitespace-nowrap ${
                feedFilter === 'trending'
                  ? 'bg-indigo-600/20 text-indigo-300 border border-indigo-500/40 font-semibold'
                  : 'text-zinc-400 hover:text-zinc-200 hover:bg-zinc-800/40'
              }`}
            >
              <Flame className="w-3.5 h-3.5 text-amber-400" />
              <span>Trending</span>
            </button>

            <button
              onClick={() => setFeedFilter('code')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl transition-all cursor-pointer whitespace-nowrap ${
                feedFilter === 'code'
                  ? 'bg-indigo-600/20 text-indigo-300 border border-indigo-500/40 font-semibold'
                  : 'text-zinc-400 hover:text-zinc-200 hover:bg-zinc-800/40'
              }`}
            >
              <Code className="w-3.5 h-3.5 text-cyan-400" />
              <span>Blueprints</span>
            </button>

            <button
              onClick={() => setFeedFilter('voice')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl transition-all cursor-pointer whitespace-nowrap ${
                feedFilter === 'voice'
                  ? 'bg-indigo-600/20 text-indigo-300 border border-indigo-500/40 font-semibold'
                  : 'text-zinc-400 hover:text-zinc-200 hover:bg-zinc-800/40'
              }`}
            >
              <Mic className="w-3.5 h-3.5 text-rose-400" />
              <span>Voice</span>
            </button>
          </div>

          {activeCommunity && (
            <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-zinc-800/80 text-zinc-300 text-xs font-mono">
              <span>Filtering: h/{activeCommunity.name}</span>
            </div>
          )}
        </div>

        {/* Tag Filters */}
        <div className="flex items-center gap-1.5 overflow-x-auto py-1 scrollbar-none">
          {tags.map(tag => {
            const isSelected = selectedTag === tag;
            return (
              <button
                key={tag}
                onClick={() => setSelectedTag(isSelected ? null : tag)}
                className={`px-2.5 py-1 rounded-lg text-xs font-mono transition-colors cursor-pointer whitespace-nowrap ${
                  isSelected
                    ? 'bg-indigo-600 text-white font-semibold shadow-sm'
                    : 'bg-zinc-900/60 text-zinc-400 hover:text-zinc-200 hover:bg-zinc-800 border border-zinc-800'
                }`}
              >
                #{tag}
              </button>
            );
          })}
          {selectedTag && (
            <button
              onClick={() => setSelectedTag(null)}
              className="text-[11px] text-zinc-500 hover:text-white underline cursor-pointer pl-1"
            >
              Clear
            </button>
          )}
        </div>

        {/* Post List */}
        <div className="space-y-4">
          {filteredPosts.length > 0 ? (
            filteredPosts.map(post => <PostCard key={post.id} post={post} />)
          ) : (
            <div className="p-8 text-center glass-card rounded-2xl border border-white/5 space-y-2">
              <Sparkles className="w-8 h-8 text-indigo-400 mx-auto animate-pulse" />
              <p className="text-sm font-semibold text-white">No posts match this filter</p>
              <p className="text-xs text-zinc-400">Be the first to publish a technical breakthrough!</p>
              <button
                onClick={() => setComposerOpen(true)}
                className="mt-2 px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold cursor-pointer"
              >
                Compose Post
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Right Column: Trending Topics & Suggested Peers (4 cols) */}
      <div className="hidden lg:block lg:col-span-4 space-y-5">
        {/* Weekly Algorithmic Challenge Widget */}
        <div className="glass-card rounded-2xl p-4 border border-indigo-500/20 shadow-xl space-y-3 bg-gradient-to-b from-indigo-950/30 to-zinc-950/80">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Award className="w-4 h-4 text-amber-400" />
              <span className="text-xs font-semibold text-white">Weekly Challenge</span>
            </div>
            <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-amber-500/20 text-amber-300 font-bold">
              +350 XP
            </span>
          </div>
          <div>
            <p className="text-xs font-semibold text-zinc-200">Zero-Copy Token Stream Buffer</p>
            <p className="text-[11px] text-zinc-400 mt-1">
              Implement lock-free circular buffer in TypeScript with memory-mapped sequence wraparound.
            </p>
          </div>
          <button
            onClick={() => setActiveTab('gamification')}
            className="w-full py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold transition-all cursor-pointer flex items-center justify-center gap-1.5"
          >
            <Zap className="w-3.5 h-3.5" />
            <span>Open in IDE</span>
          </button>
        </div>

        {/* Trending Neural Topics */}
        <div className="glass-card rounded-2xl p-4 border border-white/5 shadow-xl space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-indigo-400" />
              <span className="text-xs font-semibold text-white">Trending in Network</span>
            </div>
            <span className="text-[10px] text-zinc-500 font-mono">Live telemetry</span>
          </div>

          <div className="space-y-2.5 text-xs">
            <div className="p-2.5 rounded-xl hover:bg-zinc-850/60 transition-colors cursor-pointer">
              <p className="text-[11px] text-zinc-500 font-mono">1 • Systems Engineering</p>
              <p className="font-semibold text-white mt-0.5">#Rust io_uring 10M IOPS</p>
              <p className="text-[10px] text-zinc-400">45.2K reads • 142 discussions</p>
            </div>
            <div className="p-2.5 rounded-xl hover:bg-zinc-850/60 transition-colors cursor-pointer">
              <p className="text-[11px] text-zinc-500 font-mono">2 • Artificial Intelligence</p>
              <p className="font-semibold text-white mt-0.5">#MultiAgentSwarm DAGs</p>
              <p className="text-[10px] text-zinc-400">28.4K reads • 94 peer reviews</p>
            </div>
            <div className="p-2.5 rounded-xl hover:bg-zinc-850/60 transition-colors cursor-pointer">
              <p className="text-[11px] text-zinc-500 font-mono">3 • UI Engineering</p>
              <p className="font-semibold text-white mt-0.5">#HarmonicOscillators UI</p>
              <p className="text-[10px] text-zinc-400">68.0K reads • 210 bookmarks</p>
            </div>
          </div>
        </div>

        {/* Suggested AI Peers & Mentors */}
        <div className="glass-card rounded-2xl p-4 border border-white/5 shadow-xl space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Users className="w-4 h-4 text-cyan-400" />
              <span className="text-xs font-semibold text-white">Top Engineers & Mentors</span>
            </div>
            <button
              onClick={() => setActiveTab('discover')}
              className="text-[10px] text-indigo-400 hover:text-indigo-300 font-medium cursor-pointer"
            >
              See All
            </button>
          </div>

          <div className="space-y-3">
            {suggestedPeers.map(peer => {
              const following = isFollowing(peer.id);
              return (
                <div key={peer.id} className="flex items-center justify-between gap-3 text-xs">
                  <div className="flex items-center gap-2.5 truncate">
                    <img src={peer.avatar} alt={peer.name} className="w-8 h-8 rounded-xl object-cover ring-1 ring-white/10" />
                    <div className="truncate">
                      <div className="flex items-center gap-1">
                        <span className="font-semibold text-white truncate">{peer.name}</span>
                        {peer.isVerified && <Check className="w-3 h-3 text-indigo-400" />}
                      </div>
                      <p className="text-[10px] text-zinc-400 truncate">{peer.title}</p>
                    </div>
                  </div>

                  <button
                    onClick={() => toggleFollow(peer.id)}
                    className={`flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-semibold transition-all cursor-pointer flex-shrink-0 ${
                      following
                        ? 'bg-zinc-800 text-zinc-300 hover:bg-zinc-700'
                        : 'bg-indigo-600 hover:bg-indigo-500 text-white shadow-sm shadow-indigo-600/30'
                    }`}
                  >
                    {following ? <Check className="w-3 h-3" /> : <UserPlus className="w-3 h-3" />}
                    <span>{following ? 'Following' : 'Follow'}</span>
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
