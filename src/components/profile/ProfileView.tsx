import React, { useState } from 'react';
import {
  MapPin,
  Globe,
  Github,
  Twitter,
  Linkedin,
  Calendar,
  Award,
  Flame,
  Code,
  Star,
  ExternalLink,
  Edit3,
  CheckCircle2,
  Sparkles,
  Share2,
  Check,
  Zap,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useApp } from '../../context/AppContext';
import { PostCard } from '../feed/PostCard';

export const ProfileView: React.FC = () => {
  const { currentUser, updateProfile } = useAuth();
  const { posts, showToast } = useApp();

  const [activeTab, setActiveTab] = useState<'posts' | 'projects' | 'badges' | 'reputation'>('posts');
  const [editModalOpen, setEditModalOpen] = useState<boolean>(false);

  // Edit form state
  const [name, setName] = useState(currentUser?.name || '');
  const [title, setTitle] = useState(currentUser?.title || '');
  const [bio, setBio] = useState(currentUser?.bio || '');
  const [location, setLocation] = useState(currentUser?.location || '');
  const [website, setWebsite] = useState(currentUser?.website || '');
  const [skills, setSkills] = useState(currentUser?.skills ? currentUser.skills.join(', ') : '');

  const userPosts = posts.filter(p => p.author?.id === currentUser?.id);

  // Generate 52-week activity contribution heatmap data
  const weeks = Array.from({ length: 52 }, (_, wIndex) => {
    return Array.from({ length: 7 }, (_, dIndex) => {
      // Semi-random intensity with realistic developer commit patterns
      const val = (wIndex * 7 + dIndex) % 5 === 0 ? 0 : ((wIndex * 13 + dIndex * 7) % 10);
      return val > 7 ? 4 : val > 4 ? 3 : val > 2 ? 2 : val > 0 ? 1 : 0;
    });
  });

  const handleEditSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    updateProfile({
      name,
      title,
      bio,
      location,
      website,
      skills: skills.split(',').map(s => s.trim()).filter(Boolean),
    });
    setEditModalOpen(false);
    showToast('Profile and technical showcase updated', 'success');
  };

  if (!currentUser) return null;

  return (
    <div className="w-full max-w-6xl mx-auto px-3 sm:px-6 py-6 space-y-6 animate-in fade-in duration-200">
      {/* Cover Banner & Profile Header */}
      <div className="glass-panel rounded-2xl overflow-hidden border border-white/5 shadow-2xl relative">
        <div className="h-44 sm:h-56 w-full relative">
          <img src={currentUser.coverImage} alt="Cover" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/40 to-transparent" />
        </div>

        <div className="px-6 pb-6 pt-0 relative -mt-14 sm:-mt-16 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="flex flex-col sm:flex-row sm:items-end gap-4">
            <div className="relative">
              <img
                src={currentUser.avatar}
                alt={currentUser.name}
                className="w-24 h-24 sm:w-28 sm:h-28 rounded-2xl object-cover ring-4 ring-zinc-950 shadow-2xl"
              />
              <span className="absolute -bottom-1 -right-1 w-5 h-5 rounded-full bg-emerald-500 ring-4 ring-zinc-950 flex items-center justify-center">
                <Check className="w-3 h-3 text-white" />
              </span>
            </div>

            <div className="space-y-1">
              <div className="flex items-center gap-2 flex-wrap">
                <h1 className="text-xl sm:text-2xl font-bold text-white tracking-tight">{currentUser.name}</h1>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
                  {currentUser.role.toUpperCase()}
                </span>
                {currentUser.isVerified && (
                  <span className="flex items-center gap-1 text-[11px] font-semibold text-cyan-300 bg-cyan-500/10 px-2 py-0.5 rounded border border-cyan-500/20">
                    <CheckCircle2 className="w-3 h-3 text-cyan-400" /> Verified Architect
                  </span>
                )}
              </div>
              <p className="text-xs sm:text-sm font-medium text-zinc-300">{currentUser.title}</p>
              <p className="text-xs text-zinc-400 font-mono">@{currentUser.username}</p>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              onClick={() => setEditModalOpen(true)}
              className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-zinc-200 text-xs font-semibold border border-white/5 transition-colors cursor-pointer"
            >
              <Edit3 className="w-3.5 h-3.5" />
              <span>Edit Showcase</span>
            </button>
            <button
              onClick={() => {
                navigator.clipboard.writeText(window.location.href);
                showToast('Profile URL copied to clipboard', 'info');
              }}
              className="p-2 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-zinc-400 hover:text-white transition-colors cursor-pointer"
              title="Share Profile"
            >
              <Share2 className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Bio, Meta & Stats */}
        <div className="px-6 pb-6 pt-2 border-t border-white/5 grid grid-cols-1 md:grid-cols-12 gap-6 text-xs">
          <div className="md:col-span-8 space-y-3">
            <p className="text-zinc-300 leading-relaxed text-xs sm:text-sm">{currentUser.bio}</p>

            <div className="flex flex-wrap items-center gap-4 text-zinc-400 text-xs font-mono">
              {currentUser.location && (
                <span className="flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-zinc-500" /> {currentUser.location}
                </span>
              )}
              {currentUser.website && (
                <a href={currentUser.website} target="_blank" rel="noreferrer" className="flex items-center gap-1 text-indigo-400 hover:underline">
                  <Globe className="w-3.5 h-3.5" /> {currentUser.website.replace('https://', '')}
                </a>
              )}
              {currentUser.portfolioLinks?.github && (
                <a href={currentUser.portfolioLinks.github} target="_blank" rel="noreferrer" className="flex items-center gap-1 text-zinc-300 hover:text-white">
                  <Github className="w-3.5 h-3.5" /> github.com
                </a>
              )}
              {currentUser.portfolioLinks?.twitter && (
                <a href={currentUser.portfolioLinks.twitter} target="_blank" rel="noreferrer" className="flex items-center gap-1 text-zinc-300 hover:text-white">
                  <Twitter className="w-3.5 h-3.5" /> x.com
                </a>
              )}
              <span className="flex items-center gap-1 text-zinc-500">
                <Calendar className="w-3.5 h-3.5" /> Joined {currentUser.createdAt || '2026'}
              </span>
            </div>

            {/* Skills & Endorsements */}
            <div className="flex flex-wrap gap-1.5 pt-2">
              {(currentUser.skills || []).map(skill => (
                <span
                  key={skill}
                  className="px-2.5 py-1 rounded-lg bg-zinc-900 border border-zinc-800 text-zinc-300 text-[11px] font-mono hover:border-indigo-500/40 transition-colors"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>

          {/* Right Metrics Box */}
          <div className="md:col-span-4 p-4 rounded-xl bg-zinc-900/60 border border-white/5 space-y-3 flex flex-col justify-between">
            <div className="grid grid-cols-2 gap-3 text-center">
              <div className="p-2 rounded-lg bg-zinc-950/60 border border-white/5">
                <p className="text-[10px] uppercase font-mono text-zinc-500">Reputation</p>
                <p className="text-base font-bold text-indigo-400 font-mono mt-0.5">{currentUser.reputationScore}</p>
              </div>
              <div className="p-2 rounded-lg bg-zinc-950/60 border border-white/5">
                <p className="text-[10px] uppercase font-mono text-zinc-500">Streak</p>
                <p className="text-base font-bold text-amber-400 font-mono mt-0.5">{currentUser.streakDays} Days</p>
              </div>
              <div className="p-2 rounded-lg bg-zinc-950/60 border border-white/5">
                <p className="text-[10px] uppercase font-mono text-zinc-500">Followers</p>
                <p className="text-base font-bold text-white font-mono mt-0.5">{currentUser.followersCount}</p>
              </div>
              <div className="p-2 rounded-lg bg-zinc-950/60 border border-white/5">
                <p className="text-[10px] uppercase font-mono text-zinc-500">Following</p>
                <p className="text-base font-bold text-white font-mono mt-0.5">{currentUser.followingCount}</p>
              </div>
            </div>

            <div className="p-2.5 rounded-lg bg-indigo-950/30 border border-indigo-500/20 text-center">
              <span className="text-[10px] font-mono text-indigo-300">Level {currentUser.level} Architect • {currentUser.xp} XP</span>
            </div>
          </div>
        </div>
      </div>

      {/* 52-Week Activity Contribution Heatmap */}
      <div className="glass-panel rounded-2xl p-5 border border-white/5 shadow-xl space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Flame className="w-4 h-4 text-amber-400" />
            <h3 className="text-xs font-semibold text-white">Peer-Review & Architecture Commit Graph</h3>
          </div>
          <span className="text-[11px] text-zinc-400 font-mono">1,482 contributions in 2026</span>
        </div>

        <div className="overflow-x-auto pb-2">
          <div className="flex gap-1 min-w-[700px]">
            {weeks.map((week, wIndex) => (
              <div key={wIndex} className="flex flex-col gap-1">
                {week.map((level, dIndex) => {
                  const colors = [
                    'bg-zinc-900 border-zinc-800/80',
                    'bg-indigo-950/80 border-indigo-900',
                    'bg-indigo-700/80 border-indigo-600',
                    'bg-indigo-500 border-indigo-400',
                    'bg-cyan-400 border-cyan-300',
                  ];
                  return (
                    <div
                      key={dIndex}
                      title={`Week ${wIndex + 1}: Level ${level} activity`}
                      className={`w-3 h-3 rounded-[3px] border ${colors[level]} transition-colors hover:ring-1 hover:ring-white`}
                    />
                  );
                })}
              </div>
            ))}
          </div>
        </div>

        <div className="flex items-center justify-between text-[10px] text-zinc-500 font-mono pt-1">
          <span>Less</span>
          <div className="flex items-center gap-1">
            <span className="w-2.5 h-2.5 rounded-[2px] bg-zinc-900 border border-zinc-800" />
            <span className="w-2.5 h-2.5 rounded-[2px] bg-indigo-950 border border-indigo-900" />
            <span className="w-2.5 h-2.5 rounded-[2px] bg-indigo-700 border border-indigo-600" />
            <span className="w-2.5 h-2.5 rounded-[2px] bg-indigo-500 border border-indigo-400" />
            <span className="w-2.5 h-2.5 rounded-[2px] bg-cyan-400 border border-cyan-300" />
          </div>
          <span>More</span>
        </div>
      </div>

      {/* Tabs: Posts, Projects, Badges */}
      <div className="flex items-center gap-2 border-b border-white/5 pb-2 text-xs font-semibold">
        <button
          onClick={() => setActiveTab('posts')}
          className={`px-4 py-2 rounded-xl transition-all cursor-pointer ${
            activeTab === 'posts'
              ? 'bg-indigo-600/20 text-indigo-300 border border-indigo-500/40'
              : 'text-zinc-400 hover:text-white hover:bg-zinc-800/40'
          }`}
        >
          Authored Papers & Posts ({userPosts.length})
        </button>

        <button
          onClick={() => setActiveTab('projects')}
          className={`px-4 py-2 rounded-xl transition-all cursor-pointer ${
            activeTab === 'projects'
              ? 'bg-indigo-600/20 text-indigo-300 border border-indigo-500/40'
              : 'text-zinc-400 hover:text-white hover:bg-zinc-800/40'
          }`}
        >
          Portfolio Projects ({currentUser.projects?.length || 0})
        </button>

        <button
          onClick={() => setActiveTab('badges')}
          className={`px-4 py-2 rounded-xl transition-all cursor-pointer ${
            activeTab === 'badges'
              ? 'bg-indigo-600/20 text-indigo-300 border border-indigo-500/40'
              : 'text-zinc-400 hover:text-white hover:bg-zinc-800/40'
          }`}
        >
          Credentials & Badges ({currentUser.badges?.length || 0})
        </button>
      </div>

      {/* Tab Content */}
      {activeTab === 'posts' && (
        <div className="space-y-4">
          {userPosts.length > 0 ? (
            userPosts.map(post => <PostCard key={post.id} post={post} />)
          ) : (
            <div className="glass-card p-8 rounded-2xl text-center text-zinc-400 text-xs">
              No posts authored yet.
            </div>
          )}
        </div>
      )}

      {activeTab === 'projects' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {currentUser.projects?.map(project => (
            <div key={project.id} className="glass-card rounded-2xl p-4 border border-white/5 hover:border-white/10 transition-all space-y-3">
              <div className="flex items-start justify-between">
                <div>
                  <h4 className="font-bold text-white text-sm">{project.title}</h4>
                  <p className="text-xs text-zinc-400 leading-relaxed mt-1">{project.description}</p>
                </div>
                <div className="flex items-center gap-1 text-xs text-amber-400 font-mono bg-amber-500/10 px-2 py-0.5 rounded">
                  <Star className="w-3 h-3 fill-amber-400" />
                  <span>{project.stars}</span>
                </div>
              </div>

              <div className="flex flex-wrap gap-1.5 pt-1">
                {project.techStack.map(tech => (
                  <span key={tech} className="px-2 py-0.5 rounded bg-zinc-900 border border-zinc-800 text-[10px] font-mono text-indigo-300">
                    {tech}
                  </span>
                ))}
              </div>

              <div className="pt-2 border-t border-white/5 flex items-center justify-between text-xs font-mono">
                <a href={project.githubUrl} target="_blank" rel="noreferrer" className="text-zinc-400 hover:text-white flex items-center gap-1">
                  <Github className="w-3.5 h-3.5" /> Repository
                </a>
                {project.liveUrl && (
                  <a href={project.liveUrl} target="_blank" rel="noreferrer" className="text-indigo-400 hover:text-indigo-300 flex items-center gap-1">
                    <ExternalLink className="w-3.5 h-3.5" /> Live System
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      {activeTab === 'badges' && (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
          {currentUser.badges?.map(badge => (
            <div key={badge.id} className="glass-card rounded-2xl p-4 border border-white/5 flex items-center gap-3.5">
              <div className="w-12 h-12 rounded-xl bg-indigo-950/80 border border-indigo-500/30 flex items-center justify-center text-2xl flex-shrink-0">
                {badge.icon}
              </div>
              <div className="space-y-0.5">
                <div className="flex items-center gap-1.5">
                  <h4 className="font-bold text-white text-xs">{badge.name}</h4>
                  <span className="text-[9px] uppercase font-mono px-1.5 py-0.2 rounded bg-amber-500/20 text-amber-300">
                    {badge.rarity}
                  </span>
                </div>
                <p className="text-[11px] text-zinc-400 leading-tight">{badge.description}</p>
                <p className="text-[10px] text-zinc-500 font-mono">Earned {badge.earnedAt}</p>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Edit Profile Modal */}
      {editModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-md animate-in fade-in duration-150">
          <div className="w-full max-w-lg glass-dropdown rounded-2xl border border-zinc-700/80 shadow-2xl p-6 space-y-4 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between">
              <h3 className="font-bold text-white text-base">Edit Technical Showcase</h3>
              <button onClick={() => setEditModalOpen(false)} className="text-zinc-400 hover:text-white">✕</button>
            </div>

            <form onSubmit={handleEditSubmit} className="space-y-3 text-xs">
              <div>
                <label className="text-[11px] font-semibold text-zinc-300 block mb-1">Display Name</label>
                <input
                  type="text"
                  value={name}
                  onChange={e => setName(e.target.value)}
                  className="w-full h-9 px-3 rounded-xl bg-zinc-900 border border-zinc-800 text-white focus:outline-none focus:border-indigo-500"
                />
              </div>

              <div>
                <label className="text-[11px] font-semibold text-zinc-300 block mb-1">Professional Title</label>
                <input
                  type="text"
                  value={title}
                  onChange={e => setTitle(e.target.value)}
                  className="w-full h-9 px-3 rounded-xl bg-zinc-900 border border-zinc-800 text-white focus:outline-none focus:border-indigo-500"
                />
              </div>

              <div>
                <label className="text-[11px] font-semibold text-zinc-300 block mb-1">Bio / Research Focus</label>
                <textarea
                  rows={3}
                  value={bio}
                  onChange={e => setBio(e.target.value)}
                  className="w-full p-3 rounded-xl bg-zinc-900 border border-zinc-800 text-white focus:outline-none focus:border-indigo-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="text-[11px] font-semibold text-zinc-300 block mb-1">Location</label>
                  <input
                    type="text"
                    value={location}
                    onChange={e => setLocation(e.target.value)}
                    className="w-full h-9 px-3 rounded-xl bg-zinc-900 border border-zinc-800 text-white focus:outline-none focus:border-indigo-500"
                  />
                </div>
                <div>
                  <label className="text-[11px] font-semibold text-zinc-300 block mb-1">Website</label>
                  <input
                    type="text"
                    value={website}
                    onChange={e => setWebsite(e.target.value)}
                    className="w-full h-9 px-3 rounded-xl bg-zinc-900 border border-zinc-800 text-white focus:outline-none focus:border-indigo-500"
                  />
                </div>
              </div>

              <div>
                <label className="text-[11px] font-semibold text-zinc-300 block mb-1">Skills (Comma separated)</label>
                <input
                  type="text"
                  value={skills}
                  onChange={e => setSkills(e.target.value)}
                  className="w-full h-9 px-3 rounded-xl bg-zinc-900 border border-zinc-800 text-white focus:outline-none focus:border-indigo-500"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setEditModalOpen(false)}
                  className="px-4 py-2 rounded-xl bg-zinc-800 text-zinc-300 hover:text-white"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold"
                >
                  Save Changes
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
