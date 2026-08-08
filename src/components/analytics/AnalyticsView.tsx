import React, { useState } from 'react';
import {
  BarChart3,
  TrendingUp,
  Eye,
  Heart,
  Share2,
  Bookmark,
  Users,
  Code,
  Sparkles,
  Calendar,
  Layers,
  ArrowUpRight,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useApp } from '../../context/AppContext';

export const AnalyticsView: React.FC = () => {
  const { currentUser } = useAuth();
  const { posts } = useApp();

  const [timeRange, setTimeRange] = useState<'7d' | '30d' | '90d'>('30d');

  // Chart data simulation
  const chartDays = [
    { day: 'Day 1', views: 2400, eng: 420 },
    { day: 'Day 5', views: 3800, eng: 680 },
    { day: 'Day 10', views: 3100, eng: 510 },
    { day: 'Day 15', views: 5200, eng: 940 },
    { day: 'Day 20', views: 4800, eng: 810 },
    { day: 'Day 25', views: 7600, eng: 1320 },
    { day: 'Day 30', views: 9400, eng: 1850 },
  ];

  const maxViews = Math.max(...chartDays.map(d => d.views));

  const userPosts = posts.filter(p => p.author.id === currentUser.id);

  return (
    <div className="w-full max-w-7xl mx-auto px-3 sm:px-6 py-6 space-y-6 animate-in fade-in duration-200">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <BarChart3 className="w-5 h-5 text-indigo-400" />
            <h1 className="text-xl font-bold text-white tracking-tight">Intelligence & Creator Analytics</h1>
          </div>
          <p className="text-xs text-zinc-400">
            Real-time reach, peer citation rates, code clones, and audience affinity metrics.
          </p>
        </div>

        {/* Time range selector */}
        <div className="flex items-center gap-1 bg-zinc-900 p-1 rounded-xl border border-zinc-800 self-start sm:self-auto text-xs font-mono">
          {(['7d', '30d', '90d'] as const).map(range => (
            <button
              key={range}
              onClick={() => setTimeRange(range)}
              className={`px-3 py-1 rounded-lg transition-colors cursor-pointer ${
                timeRange === range ? 'bg-indigo-600 text-white font-semibold' : 'text-zinc-400 hover:text-white'
              }`}
            >
              {range.toUpperCase()}
            </button>
          ))}
        </div>
      </div>

      {/* KPI Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="glass-card rounded-2xl p-4 border border-white/5 shadow-xl space-y-2">
          <div className="flex items-center justify-between text-xs text-zinc-400">
            <span>Total Impressions</span>
            <Eye className="w-4 h-4 text-cyan-400" />
          </div>
          <div className="flex items-baseline justify-between">
            <p className="text-2xl font-bold text-white font-mono">142,850</p>
            <span className="text-xs text-emerald-400 flex items-center gap-0.5 font-mono font-semibold">
              <TrendingUp className="w-3 h-3" /> +24.6%
            </span>
          </div>
          <p className="text-[10px] text-zinc-500 font-mono">Across 8 published architecture papers</p>
        </div>

        <div className="glass-card rounded-2xl p-4 border border-white/5 shadow-xl space-y-2">
          <div className="flex items-center justify-between text-xs text-zinc-400">
            <span>Engagement Rate</span>
            <Heart className="w-4 h-4 text-rose-400" />
          </div>
          <div className="flex items-baseline justify-between">
            <p className="text-2xl font-bold text-white font-mono">8.42%</p>
            <span className="text-xs text-emerald-400 flex items-center gap-0.5 font-mono font-semibold">
              <TrendingUp className="w-3 h-3" /> +1.8%
            </span>
          </div>
          <p className="text-[10px] text-zinc-500 font-mono">Top 2% of platform researchers</p>
        </div>

        <div className="glass-card rounded-2xl p-4 border border-white/5 shadow-xl space-y-2">
          <div className="flex items-center justify-between text-xs text-zinc-400">
            <span>Code Snippet Copies</span>
            <Code className="w-4 h-4 text-indigo-400" />
          </div>
          <div className="flex items-baseline justify-between">
            <p className="text-2xl font-bold text-white font-mono">3,892</p>
            <span className="text-xs text-emerald-400 flex items-center gap-0.5 font-mono font-semibold">
              <TrendingUp className="w-3 h-3" /> +42.1%
            </span>
          </div>
          <p className="text-[10px] text-zinc-500 font-mono">Direct compiler & IDE imports</p>
        </div>

        <div className="glass-card rounded-2xl p-4 border border-white/5 shadow-xl space-y-2">
          <div className="flex items-center justify-between text-xs text-zinc-400">
            <span>Reputation Score Gained</span>
            <Sparkles className="w-4 h-4 text-amber-400" />
          </div>
          <div className="flex items-baseline justify-between">
            <p className="text-2xl font-bold text-amber-400 font-mono">+480</p>
            <span className="text-xs text-emerald-400 flex items-center gap-0.5 font-mono font-semibold">
              <TrendingUp className="w-3 h-3" /> +32.0%
            </span>
          </div>
          <p className="text-[10px] text-zinc-500 font-mono">From verified peer code reviews</p>
        </div>
      </div>

      {/* Main Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Impressions Trend Chart (8 cols) */}
        <div className="lg:col-span-8 glass-panel rounded-2xl p-5 border border-white/5 shadow-xl space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-bold text-white text-sm">Reach & Engagement Velocity</h3>
              <p className="text-[11px] text-zinc-400">Daily unique impressions vs interactive peer engagements</p>
            </div>
            <div className="flex items-center gap-4 text-xs font-mono">
              <span className="flex items-center gap-1.5 text-indigo-400">
                <span className="w-2.5 h-2.5 rounded-full bg-indigo-500" /> Impressions
              </span>
              <span className="flex items-center gap-1.5 text-cyan-400">
                <span className="w-2.5 h-2.5 rounded-full bg-cyan-400" /> Engagements
              </span>
            </div>
          </div>

          {/* Responsive CSS/SVG Bar Chart */}
          <div className="h-64 w-full flex items-end justify-between gap-3 pt-6 pb-2 border-b border-zinc-800">
            {chartDays.map((item, idx) => {
              const heightPercent = Math.round((item.views / maxViews) * 100);
              const engHeightPercent = Math.round((item.eng / maxViews) * 100);
              return (
                <div key={idx} className="flex-1 flex flex-col items-center gap-2 h-full justify-end group">
                  <div className="w-full max-w-[48px] flex items-end gap-1 h-full justify-center">
                    <div
                      className="w-1/2 bg-gradient-to-t from-indigo-600 to-indigo-400 rounded-t-lg transition-all duration-300 group-hover:brightness-125 relative"
                      style={{ height: `${heightPercent}%` }}
                    >
                      <div className="opacity-0 group-hover:opacity-100 absolute -top-7 left-1/2 -translate-x-1/2 px-1.5 py-0.5 rounded bg-zinc-900 text-[10px] font-mono text-white whitespace-nowrap shadow-md pointer-events-none transition-opacity">
                        {item.views.toLocaleString()}
                      </div>
                    </div>
                    <div
                      className="w-1/2 bg-gradient-to-t from-cyan-600 to-cyan-400 rounded-t-lg transition-all duration-300 group-hover:brightness-125"
                      style={{ height: `${engHeightPercent}%` }}
                    />
                  </div>
                  <span className="text-[10px] font-mono text-zinc-500">{item.day}</span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Audience Demographic Affinity (4 cols) */}
        <div className="lg:col-span-4 glass-panel rounded-2xl p-5 border border-white/5 shadow-xl space-y-4">
          <div>
            <h3 className="font-bold text-white text-sm">Audience Engineering Domains</h3>
            <p className="text-[11px] text-zinc-400">Distribution of peer readers by specialty</p>
          </div>

          <div className="space-y-3 text-xs">
            <div>
              <div className="flex justify-between text-zinc-300 font-medium mb-1">
                <span>Distributed Systems & Rust</span>
                <span className="font-mono text-indigo-400">38%</span>
              </div>
              <div className="w-full h-2 rounded-full bg-zinc-800 overflow-hidden">
                <div className="h-full bg-indigo-500 rounded-full" style={{ width: '38%' }} />
              </div>
            </div>

            <div>
              <div className="flex justify-between text-zinc-300 font-medium mb-1">
                <span>AI & LLM Research</span>
                <span className="font-mono text-cyan-400">32%</span>
              </div>
              <div className="w-full h-2 rounded-full bg-zinc-800 overflow-hidden">
                <div className="h-full bg-cyan-400 rounded-full" style={{ width: '32%' }} />
              </div>
            </div>

            <div>
              <div className="flex justify-between text-zinc-300 font-medium mb-1">
                <span>WebGPU & Graphics</span>
                <span className="font-mono text-purple-400">18%</span>
              </div>
              <div className="w-full h-2 rounded-full bg-zinc-800 overflow-hidden">
                <div className="h-full bg-purple-400 rounded-full" style={{ width: '18%' }} />
              </div>
            </div>

            <div>
              <div className="flex justify-between text-zinc-300 font-medium mb-1">
                <span>Product Architecture</span>
                <span className="font-mono text-amber-400">12%</span>
              </div>
              <div className="w-full h-2 rounded-full bg-zinc-800 overflow-hidden">
                <div className="h-full bg-amber-400 rounded-full" style={{ width: '12%' }} />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Top Performing Publications Table */}
      <div className="glass-panel rounded-2xl p-5 border border-white/5 shadow-xl space-y-4">
        <h3 className="font-bold text-white text-sm">Top Authored Technical Papers</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-white/5 text-zinc-500 font-mono uppercase text-[10px]">
                <th className="pb-3 font-semibold">Post Title & Topic</th>
                <th className="pb-3 font-semibold">Category</th>
                <th className="pb-3 font-semibold">Impressions</th>
                <th className="pb-3 font-semibold">Likes</th>
                <th className="pb-3 font-semibold">Code Copies</th>
                <th className="pb-3 font-semibold">Engagement</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5 text-zinc-300">
              {userPosts.map(post => (
                <tr key={post.id} className="hover:bg-zinc-800/30 transition-colors">
                  <td className="py-3 font-medium text-white max-w-xs truncate">
                    {post.content.slice(0, 50)}...
                  </td>
                  <td className="py-3 font-mono text-indigo-400">{post.category}</td>
                  <td className="py-3 font-mono">{post.viewsCount.toLocaleString()}</td>
                  <td className="py-3 font-mono">{post.likesCount}</td>
                  <td className="py-3 font-mono">{post.sharesCount * 4}</td>
                  <td className="py-3 font-mono text-emerald-400 font-semibold">9.2%</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
