import React, { useState } from 'react';
import {
  Shield,
  AlertTriangle,
  CheckCircle2,
  XCircle,
  Eye,
  Trash2,
  UserCheck,
  UserX,
  Sparkles,
  Server,
  Activity,
  Cpu,
  Lock,
  Search,
  Filter,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { useAuth } from '../../context/AuthContext';

export const AdminPortal: React.FC = () => {
  const { adminReports, resolveReport, showToast } = useApp();
  const { allUsers, currentUser } = useAuth();

  const [activeSubTab, setActiveSubTab] = useState<'moderation' | 'users' | 'telemetry' | 'safety_rules'>('moderation');
  const [filterStatus, setFilterStatus] = useState<'all' | 'pending' | 'reviewed' | 'resolved'>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredReports = adminReports.filter(r => {
    const matchesStatus = filterStatus === 'all' || r.status === filterStatus;
    const matchesSearch = r.targetContent.toLowerCase().includes(searchQuery.toLowerCase()) || r.reason.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesStatus && matchesSearch;
  });

  const handleAction = (reportId: string, action: string) => {
    resolveReport(reportId, action);
  };

  return (
    <div className="w-full max-w-7xl mx-auto px-3 sm:px-6 py-6 space-y-6 animate-in fade-in duration-200">
      {/* Top Banner */}
      <div className="glass-panel rounded-2xl p-6 border border-indigo-500/20 shadow-2xl relative overflow-hidden bg-gradient-to-r from-indigo-950/40 via-zinc-900 to-zinc-950">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-indigo-600/30 border border-indigo-500/40 flex items-center justify-center text-indigo-300 shadow-lg shadow-indigo-600/20">
              <Shield className="w-6 h-6 text-indigo-400" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-xl font-bold text-white tracking-tight">Admin & AI Moderation Portal</h1>
                <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-rose-500/20 text-rose-300 font-bold border border-rose-500/30">
                  Level 5 Clearance
                </span>
              </div>
              <p className="text-xs text-zinc-400 mt-0.5">
                Real-time automated content safety scanning, trust telemetry, and user access controls powered by Gemini 3.6 Flash.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 text-xs font-mono text-zinc-300 bg-zinc-900/80 px-4 py-2 rounded-xl border border-white/5 self-start sm:self-auto">
            <Activity className="w-4 h-4 text-emerald-400 animate-pulse" />
            <span>AI Auto-Filter: 99.84% Precision</span>
          </div>
        </div>

        {/* Telemetry Quick Bar */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-6 pt-4 border-t border-white/5 text-xs">
          <div className="p-3 rounded-xl bg-zinc-900/60 border border-white/5">
            <span className="text-[10px] font-mono text-zinc-400 uppercase">Pending Review</span>
            <p className="text-lg font-bold text-amber-400 font-mono mt-0.5">
              {adminReports.filter(r => r.status === 'pending').length}
            </p>
          </div>
          <div className="p-3 rounded-xl bg-zinc-900/60 border border-white/5">
            <span className="text-[10px] font-mono text-zinc-400 uppercase">Active Nodes</span>
            <p className="text-lg font-bold text-cyan-400 font-mono mt-0.5">14 Clusters</p>
          </div>
          <div className="p-3 rounded-xl bg-zinc-900/60 border border-white/5">
            <span className="text-[10px] font-mono text-zinc-400 uppercase">Network RPS</span>
            <p className="text-lg font-bold text-indigo-400 font-mono mt-0.5">4,820 req/s</p>
          </div>
          <div className="p-3 rounded-xl bg-zinc-900/60 border border-white/5">
            <span className="text-[10px] font-mono text-zinc-400 uppercase">Verified Engineers</span>
            <p className="text-lg font-bold text-white font-mono mt-0.5">{allUsers.length * 128}</p>
          </div>
        </div>
      </div>

      {/* Sub Tabs */}
      <div className="flex items-center gap-2 border-b border-white/5 pb-2 text-xs font-semibold">
        <button
          onClick={() => setActiveSubTab('moderation')}
          className={`px-4 py-2 rounded-xl transition-all cursor-pointer ${
            activeSubTab === 'moderation'
              ? 'bg-indigo-600/20 text-indigo-300 border border-indigo-500/40'
              : 'text-zinc-400 hover:text-white hover:bg-zinc-800/40'
          }`}
        >
          Flagged Reports & Content ({adminReports.length})
        </button>

        <button
          onClick={() => setActiveSubTab('users')}
          className={`px-4 py-2 rounded-xl transition-all cursor-pointer ${
            activeSubTab === 'users'
              ? 'bg-indigo-600/20 text-indigo-300 border border-indigo-500/40'
              : 'text-zinc-400 hover:text-white hover:bg-zinc-800/40'
          }`}
        >
          User Registry & Roles ({allUsers.length})
        </button>

        <button
          onClick={() => setActiveSubTab('telemetry')}
          className={`px-4 py-2 rounded-xl transition-all cursor-pointer ${
            activeSubTab === 'telemetry'
              ? 'bg-indigo-600/20 text-indigo-300 border border-indigo-500/40'
              : 'text-zinc-400 hover:text-white hover:bg-zinc-800/40'
          }`}
        >
          System Health & Vector Indexing
        </button>
      </div>

      {/* Moderation Queue Sub-tab */}
      {activeSubTab === 'moderation' && (
        <div className="space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <span className="text-xs text-zinc-400">Status Filter:</span>
              {(['all', 'pending', 'reviewed', 'resolved'] as const).map(st => (
                <button
                  key={st}
                  onClick={() => setFilterStatus(st)}
                  className={`px-2.5 py-1 rounded-lg text-xs font-mono capitalize cursor-pointer transition-colors ${
                    filterStatus === st
                      ? 'bg-indigo-600 text-white font-semibold'
                      : 'bg-zinc-900 text-zinc-400 hover:text-white border border-zinc-800'
                  }`}
                >
                  {st}
                </button>
              ))}
            </div>

            <div className="relative w-full sm:w-64">
              <Search className="w-3.5 h-3.5 text-zinc-400 absolute left-3 top-2.5 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                placeholder="Search reports..."
                className="w-full h-8 pl-8 pr-3 rounded-xl bg-zinc-900 border border-zinc-800 text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-indigo-500"
              />
            </div>
          </div>

          <div className="space-y-3">
            {filteredReports.map(report => (
              <div
                key={report.id}
                className="glass-card rounded-2xl p-4 sm:p-5 border border-white/5 shadow-xl space-y-3"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span
                        className={`text-[10px] font-mono uppercase px-2 py-0.5 rounded font-bold ${
                          report.status === 'resolved'
                            ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                            : report.status === 'reviewed'
                            ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/30'
                            : 'bg-amber-500/20 text-amber-300 border border-amber-500/30'
                        }`}
                      >
                        {report.status}
                      </span>
                      <span className="text-xs font-semibold text-white">
                        Reported for: {report.reason}
                      </span>
                    </div>
                    <p className="text-[11px] text-zinc-400 font-mono">
                      Reported by @{report.reportedBy.username} • Target: {report.targetType.toUpperCase()} ({report.targetId})
                    </p>
                  </div>

                  <div className="flex items-center gap-1 text-xs font-mono px-2.5 py-1 rounded-xl bg-rose-950/40 text-rose-300 border border-rose-500/30">
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>Toxicity: {(report.aiToxicityScore * 100).toFixed(0)}%</span>
                  </div>
                </div>

                {/* Flagged content block */}
                <div className="p-3.5 rounded-xl bg-zinc-950/80 border border-zinc-800 text-xs text-zinc-200 leading-relaxed font-mono">
                  "{report.targetContent}"
                </div>

                {/* Moderation Actions */}
                <div className="pt-2 border-t border-white/5 flex flex-wrap items-center justify-between gap-2 text-xs">
                  <span className="text-[10px] text-zinc-500 font-mono">Timestamp: {new Date(report.createdAt).toLocaleString()}</span>

                  {report.status !== 'resolved' ? (
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => handleAction(report.id, 'Content removed & strike issued')}
                        className="px-3 py-1.5 rounded-lg bg-rose-600/20 hover:bg-rose-600/40 text-rose-300 border border-rose-500/30 font-medium transition-colors cursor-pointer flex items-center gap-1.5"
                      >
                        <Trash2 className="w-3.5 h-3.5" /> Remove Content & Strike
                      </button>
                      <button
                        onClick={() => handleAction(report.id, 'Report dismissed as false positive')}
                        className="px-3 py-1.5 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-zinc-300 font-medium transition-colors cursor-pointer flex items-center gap-1.5"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5" /> Dismiss / Safe
                      </button>
                    </div>
                  ) : (
                    <span className="text-xs text-emerald-400 font-mono flex items-center gap-1">
                      <CheckCircle2 className="w-3.5 h-3.5" /> Action Logged and Enforced
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* User Registry Sub-tab */}
      {activeSubTab === 'users' && (
        <div className="glass-card rounded-2xl p-5 border border-white/5 shadow-xl space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-semibold text-white">Registered Architects & Researchers</h3>
            <span className="text-xs text-zinc-400 font-mono">{allUsers.length} total profiles</span>
          </div>

          <div className="space-y-3">
            {allUsers.map(user => (
              <div key={user.id} className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-3.5 rounded-xl bg-zinc-900/60 border border-white/5 text-xs">
                <div className="flex items-center gap-3">
                  <img src={user.avatar} alt={user.name} className="w-10 h-10 rounded-xl object-cover ring-1 ring-white/10" />
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-semibold text-white text-sm">{user.name}</span>
                      <span className="text-[10px] font-mono text-zinc-400">@{user.username}</span>
                      <span className="text-[9px] uppercase font-mono px-1.5 py-0.2 rounded bg-indigo-500/20 text-indigo-300">
                        {user.role}
                      </span>
                    </div>
                    <p className="text-[11px] text-zinc-400 mt-0.5">{user.title} • Rep: {user.reputationScore}</p>
                  </div>
                </div>

                <div className="flex items-center gap-2 self-end sm:self-auto">
                  <button
                    onClick={() => showToast(`Updated permissions for @${user.username}`, 'info')}
                    className="px-3 py-1.5 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-zinc-300 font-medium cursor-pointer"
                  >
                    Adjust Role
                  </button>
                  <button
                    onClick={() => showToast(`User @${user.username} flagged for security audit`, 'warning')}
                    className="px-3 py-1.5 rounded-lg bg-rose-950/30 hover:bg-rose-900/50 text-rose-300 border border-rose-500/30 font-medium cursor-pointer"
                  >
                    Audit
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Telemetry Sub-tab */}
      {activeSubTab === 'telemetry' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="glass-card rounded-2xl p-5 border border-white/5 space-y-3">
            <div className="flex items-center gap-2 text-white font-semibold text-xs">
              <Server className="w-4 h-4 text-cyan-400" />
              <span>Vector Database & HNSW Graph Indexing</span>
            </div>
            <p className="text-xs text-zinc-400 leading-relaxed">
              Real-time cosine similarity search indexing 1.2M technical posts and papers across 768-dimensional embeddings.
            </p>
            <div className="space-y-2 text-xs font-mono pt-2">
              <div className="flex justify-between p-2 rounded-lg bg-zinc-950">
                <span className="text-zinc-400">Search P99 Latency</span>
                <span className="text-emerald-400 font-bold">12.4 ms</span>
              </div>
              <div className="flex justify-between p-2 rounded-lg bg-zinc-950">
                <span className="text-zinc-400">Embedding Cache Hit Rate</span>
                <span className="text-indigo-400 font-bold">96.8%</span>
              </div>
              <div className="flex justify-between p-2 rounded-lg bg-zinc-950">
                <span className="text-zinc-400">Indexed Graph Vertices</span>
                <span className="text-cyan-400 font-bold">1,482,900</span>
              </div>
            </div>
          </div>

          <div className="glass-card rounded-2xl p-5 border border-white/5 space-y-3">
            <div className="flex items-center gap-2 text-white font-semibold text-xs">
              <Cpu className="w-4 h-4 text-amber-400" />
              <span>WebGPU Inference Runtime Health</span>
            </div>
            <p className="text-xs text-zinc-400 leading-relaxed">
              Client-side quantized model execution pipeline for local sentiment analysis and code syntax verification.
            </p>
            <div className="space-y-2 text-xs font-mono pt-2">
              <div className="flex justify-between p-2 rounded-lg bg-zinc-950">
                <span className="text-zinc-400">Active WebGPU Workers</span>
                <span className="text-white font-bold">842 Clients</span>
              </div>
              <div className="flex justify-between p-2 rounded-lg bg-zinc-950">
                <span className="text-zinc-400">Shader Execution Success</span>
                <span className="text-emerald-400 font-bold">99.98%</span>
              </div>
              <div className="flex justify-between p-2 rounded-lg bg-zinc-950">
                <span className="text-zinc-400">Average Token Throughput</span>
                <span className="text-indigo-400 font-bold">140 tok/sec</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
