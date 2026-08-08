import React, { useState } from 'react';
import {
  Briefcase,
  Users,
  MapPin,
  DollarSign,
  Star,
  CheckCircle2,
  Calendar,
  Sparkles,
  ExternalLink,
  Send,
  Building,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { useAuth } from '../../context/AuthContext';

export const MentorshipBoard: React.FC = () => {
  const { showToast, addXP } = useApp();
  const { currentUser } = useAuth();

  const [activeFilter, setActiveFilter] = useState<'jobs' | 'mentors'>('jobs');
  const [selectedJob, setSelectedJob] = useState<any | null>(null);

  const jobs = [
    {
      id: 'job_1',
      title: 'Principal Distributed Systems Architect',
      company: 'NeuralFlow Systems',
      location: 'San Francisco, CA (Remote OK)',
      salary: '$320K – $450K • 0.25% Equity',
      skills: ['Rust', 'io_uring', 'Raft Consensus', 'Distributed Tracing'],
      description: 'Lead design of our globally replicated 10M IOPS memory-mapped database kernel.',
      postedAt: '2d ago',
    },
    {
      id: 'job_2',
      title: 'Staff AI Inference Engineer',
      company: 'TensorScale Labs',
      location: 'Zurich / Remote',
      salary: '$280K – $380K • 0.3% Equity',
      skills: ['WebGPU', 'Triton Kernels', 'Gemini 3.6 API', 'C++20'],
      description: 'Optimize high-throughput multi-agent execution graphs across cluster nodes.',
      postedAt: '4d ago',
    },
    {
      id: 'job_3',
      title: 'Senior Graphics & Shader Engineer',
      company: 'OmniVoxel',
      location: 'Remote',
      salary: '$220K – $300K',
      skills: ['WGSL', 'WebGPU', 'Compute Shaders', 'TypeScript'],
      description: 'Build real-time spatial graph visualization canvases running at 120 FPS.',
      postedAt: '1w ago',
    },
  ];

  const mentors = [
    {
      id: 'm_1',
      name: 'Dr. Sarah Lin',
      title: 'Director of AI Architecture @ NeuralFlow',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
      domain: 'LLM Multi-Agent Coordination & Swarms',
      rating: 5.0,
      reviews: 48,
      rate: 'Free (Community Slot)',
    },
    {
      id: 'm_2',
      name: 'Alex Rivera',
      title: 'Lead Systems Architect @ CloudZero',
      avatar: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=150&auto=format&fit=crop&q=80',
      domain: 'Rust High-Performance IO & Concurrency',
      rating: 4.9,
      reviews: 32,
      rate: '$150/hr',
    },
    {
      id: 'm_3',
      name: 'Marcus Vance',
      title: 'Staff Security Engineer @ ZeroTrust Labs',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
      domain: 'Cryptographic Protocols & Zero Knowledge',
      rating: 5.0,
      reviews: 64,
      rate: 'Free (SYNAPSE Verified)',
    },
  ];

  const handleApply = (job: any) => {
    showToast(`Application and verified SYNAPSE portfolio submitted to ${job.company}!`, 'success');
    addXP(100, 'Submitted high-tier verified engineering application');
    setSelectedJob(null);
  };

  const handleBookMentor = (mentor: any) => {
    showToast(`1-on-1 Architectural sync booked with ${mentor.name}!`, 'success');
    addXP(50, 'Booked technical mentorship session');
  };

  return (
    <div className="w-full max-w-7xl mx-auto px-3 sm:px-6 py-6 space-y-6 animate-in fade-in duration-200">
      {/* Header Banner */}
      <div className="glass-panel rounded-2xl p-6 border border-white/5 shadow-2xl bg-gradient-to-r from-indigo-950/40 via-cyan-950/20 to-zinc-950 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <Briefcase className="w-5 h-5 text-indigo-400" />
            <h1 className="text-xl font-bold text-white tracking-tight">Verified Roles & Architecture Mentorship</h1>
          </div>
          <p className="text-xs text-zinc-400">
            Direct referral connections with Staff/Principal engineering teams. Verified portfolio fast-tracks your application.
          </p>
        </div>

        <div className="flex items-center gap-2 bg-zinc-900 p-1 rounded-xl border border-zinc-800 text-xs">
          <button
            onClick={() => setActiveFilter('jobs')}
            className={`px-4 py-1.5 rounded-lg transition-colors cursor-pointer font-semibold ${
              activeFilter === 'jobs' ? 'bg-indigo-600 text-white' : 'text-zinc-400 hover:text-white'
            }`}
          >
            Engineering Roles
          </button>
          <button
            onClick={() => setActiveFilter('mentors')}
            className={`px-4 py-1.5 rounded-lg transition-colors cursor-pointer font-semibold ${
              activeFilter === 'mentors' ? 'bg-indigo-600 text-white' : 'text-zinc-400 hover:text-white'
            }`}
          >
            1-on-1 Mentors
          </button>
        </div>
      </div>

      {/* Jobs View */}
      {activeFilter === 'jobs' && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {jobs.map(job => (
            <div
              key={job.id}
              className="glass-card rounded-2xl p-5 border border-white/5 hover:border-white/10 transition-all shadow-xl space-y-3.5 flex flex-col justify-between"
            >
              <div className="space-y-2.5">
                <div className="flex items-start justify-between">
                  <div className="w-10 h-10 rounded-xl bg-zinc-900 border border-zinc-800 flex items-center justify-center text-indigo-400">
                    <Building className="w-5 h-5" />
                  </div>
                  <span className="text-[10px] font-mono text-zinc-500">{job.postedAt}</span>
                </div>

                <div>
                  <h3 className="font-bold text-white text-sm">{job.title}</h3>
                  <p className="text-xs text-indigo-400 font-semibold mt-0.5">{job.company}</p>
                </div>

                <div className="space-y-1 text-xs text-zinc-400 font-mono">
                  <div className="flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-zinc-500" />
                    <span>{job.location}</span>
                  </div>
                  <div className="flex items-center gap-1.5 text-emerald-400 font-bold">
                    <DollarSign className="w-3.5 h-3.5" />
                    <span>{job.salary}</span>
                  </div>
                </div>

                <p className="text-xs text-zinc-300 leading-relaxed line-clamp-2">{job.description}</p>

                <div className="flex flex-wrap gap-1 pt-1">
                  {job.skills.map(s => (
                    <span key={s} className="px-2 py-0.5 rounded bg-zinc-900 border border-zinc-800 text-[10px] font-mono text-zinc-300">
                      {s}
                    </span>
                  ))}
                </div>
              </div>

              <button
                onClick={() => setSelectedJob(job)}
                className="w-full py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold shadow-md shadow-indigo-600/30 transition-all cursor-pointer flex items-center justify-center gap-1.5"
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>1-Click Verified Apply</span>
              </button>
            </div>
          ))}
        </div>
      )}

      {/* Mentors View */}
      {activeFilter === 'mentors' && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {mentors.map(mentor => (
            <div
              key={mentor.id}
              className="glass-card rounded-2xl p-5 border border-white/5 hover:border-white/10 transition-all shadow-xl space-y-3.5 flex flex-col justify-between"
            >
              <div className="space-y-3">
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <img src={mentor.avatar} alt={mentor.name} className="w-12 h-12 rounded-xl object-cover ring-1 ring-white/10" />
                    <div>
                      <h3 className="font-bold text-white text-xs">{mentor.name}</h3>
                      <p className="text-[10px] text-zinc-400">{mentor.title}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-1 text-xs text-amber-400 font-mono">
                    <Star className="w-3 h-3 fill-amber-400" />
                    <span>{mentor.rating}</span>
                  </div>
                </div>

                <div className="p-2.5 rounded-xl bg-zinc-900/60 border border-white/5 text-xs">
                  <p className="text-[10px] uppercase font-mono text-zinc-500">Focus & Specialty</p>
                  <p className="text-zinc-200 font-medium mt-0.5">{mentor.domain}</p>
                </div>

                <div className="flex items-center justify-between text-xs font-mono">
                  <span className="text-zinc-400">{mentor.reviews} reviews</span>
                  <span className="text-emerald-400 font-bold">{mentor.rate}</span>
                </div>
              </div>

              <button
                onClick={() => handleBookMentor(mentor)}
                className="w-full py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold shadow-md shadow-indigo-600/30 transition-all cursor-pointer flex items-center justify-center gap-1.5"
              >
                <Calendar className="w-3.5 h-3.5" />
                <span>Book 30-min Sync</span>
              </button>
            </div>
          ))}
        </div>
      )}

      {/* 1-Click Application Modal */}
      {selectedJob && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-md animate-in fade-in duration-150">
          <div className="w-full max-w-lg glass-dropdown rounded-2xl border border-zinc-700/80 shadow-2xl p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-bold text-white text-base">Instant Portfolio Fast-Track</h3>
              <button onClick={() => setSelectedJob(null)} className="text-zinc-400 hover:text-white">✕</button>
            </div>

            <div className="p-3 rounded-xl bg-indigo-950/40 border border-indigo-500/30 text-xs space-y-1">
              <p className="font-bold text-white">{selectedJob.title}</p>
              <p className="text-indigo-300">{selectedJob.company} • {selectedJob.location}</p>
            </div>

            <div className="space-y-2 text-xs text-zinc-300">
              <p className="font-semibold text-white">Attached Profile Artifacts:</p>
              <div className="p-2.5 rounded-lg bg-zinc-900 border border-zinc-800 space-y-1 text-[11px] font-mono">
                <div className="flex items-center justify-between text-zinc-300">
                  <span>✓ Verified SYNAPSE Showcase</span>
                  <span className="text-emerald-400">Rep: {currentUser.reputationScore}</span>
                </div>
                <div className="flex items-center justify-between text-zinc-300">
                  <span>✓ 52-Week Activity Heatmap</span>
                  <span className="text-indigo-400">1,482 commits</span>
                </div>
                <div className="flex items-center justify-between text-zinc-300">
                  <span>✓ Portfolio Projects</span>
                  <span className="text-zinc-400">{currentUser.projects?.length || 3} repositories</span>
                </div>
              </div>
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <button
                onClick={() => setSelectedJob(null)}
                className="px-4 py-2 rounded-xl bg-zinc-800 text-zinc-300 hover:text-white text-xs"
              >
                Cancel
              </button>
              <button
                onClick={() => handleApply(selectedJob)}
                className="px-5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold shadow-md shadow-indigo-600/30"
              >
                Submit Verified Application
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
