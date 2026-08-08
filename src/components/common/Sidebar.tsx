import React, { useState } from 'react';
import {
  Home,
  Compass,
  Users,
  MessageSquare,
  BarChart3,
  Trophy,
  Code,
  Shield,
  Briefcase,
  PenTool,
  Radio,
  Plus,
  ChevronLeft,
  ChevronRight,
  Flame,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { useAuth } from '../../context/AuthContext';
import { ActiveTab } from '../../types';

export const Sidebar: React.FC = () => {
  const { currentUser } = useAuth();
  const {
    activeTab,
    setActiveTab,
    communities,
    chatRooms,
    notifications,
    setSelectedCommunityId,
  } = useApp();

  const [collapsed, setCollapsed] = useState<boolean>(false);

  const unreadMessages = chatRooms.reduce((acc, r) => acc + (r.unreadCount || 0), 0);
  const unreadNotifications = notifications.filter(n => !n.read).length;

  const navItems: { id: ActiveTab; label: string; icon: React.FC<{ className?: string }>; badge?: number; adminOnly?: boolean }[] = [
    { id: 'feed', label: 'Neural Feed', icon: Home },
    { id: 'discover', label: 'AI Discover', icon: Compass },
    { id: 'communities', label: 'Hubs & Guilds', icon: Users, badge: communities.filter(c => c.stageActive).length },
    { id: 'messages', label: 'Direct Sync', icon: MessageSquare, badge: unreadMessages },
    { id: 'gamification', label: 'Challenges & XP', icon: Trophy },
    { id: 'analytics', label: 'Intelligence Stats', icon: BarChart3 },
    { id: 'mentorship', label: 'Jobs & Mentorship', icon: Briefcase },
    { id: 'whiteboard', label: 'Live Whiteboard', icon: PenTool },
    { id: 'profile', label: 'My Showcase', icon: Code },
    { id: 'admin', label: 'Admin & Moderation', icon: Shield, adminOnly: true },
  ];

  const filteredNavItems = navItems.filter(item => !item.adminOnly || currentUser.role === 'admin');

  return (
    <aside
      className={`relative flex flex-col justify-between h-[calc(100vh-4rem)] glass-panel border-r border-white/5 transition-all duration-300 z-30 select-none ${
        collapsed ? 'w-16' : 'w-64'
      }`}
    >
      {/* Top: Navigation links */}
      <div className="flex-1 overflow-y-auto py-3 px-2 space-y-4">
        {/* Main Tab Links */}
        <div className="space-y-1">
          {filteredNavItems.map(item => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => {
                  setActiveTab(item.id);
                  if (item.id === 'communities') setSelectedCommunityId(null);
                }}
                className={`w-full flex items-center gap-3 px-3 py-2 rounded-xl text-xs font-medium transition-all duration-150 group cursor-pointer relative ${
                  isActive
                    ? 'bg-indigo-600/15 text-indigo-300 border border-indigo-500/30 shadow-sm'
                    : 'text-zinc-400 hover:text-zinc-200 hover:bg-zinc-800/40 border border-transparent'
                }`}
                title={collapsed ? item.label : undefined}
              >
                <Icon
                  className={`w-4 h-4 flex-shrink-0 transition-transform duration-150 ${
                    isActive ? 'text-indigo-400 scale-110' : 'text-zinc-400 group-hover:text-zinc-200'
                  }`}
                />
                {!collapsed && <span className="truncate">{item.label}</span>}
                {item.badge ? (
                  <span
                    className={`ml-auto flex items-center justify-center px-1.5 py-0.2 rounded-full text-[10px] font-mono ${
                      item.id === 'communities'
                        ? 'bg-rose-500/20 text-rose-300 border border-rose-500/30 animate-pulse'
                        : 'bg-indigo-500/20 text-indigo-300 border border-indigo-500/30'
                    }`}
                  >
                    {item.id === 'communities' ? 'LIVE' : item.badge}
                  </span>
                ) : null}
              </button>
            );
          })}
        </div>

        {/* Communities Mini List (Discord style) */}
        {!collapsed && (
          <div className="pt-2 border-t border-white/5">
            <div className="flex items-center justify-between px-2 pb-2">
              <span className="text-[10px] uppercase font-semibold text-zinc-500 tracking-wider">
                Joined Hubs
              </span>
              <button
                onClick={() => {
                  setActiveTab('communities');
                  setSelectedCommunityId(null);
                }}
                className="text-zinc-400 hover:text-white transition-colors"
                title="Browse Hubs"
              >
                <Plus className="w-3.5 h-3.5" />
              </button>
            </div>
            <div className="space-y-1">
              {communities.slice(0, 4).map(comm => (
                <button
                  key={comm.id}
                  onClick={() => {
                    setSelectedCommunityId(comm.id);
                    setActiveTab('communities');
                  }}
                  className="w-full flex items-center gap-2.5 px-2.5 py-1.5 rounded-lg text-xs text-zinc-400 hover:text-zinc-200 hover:bg-zinc-800/40 transition-colors group text-left cursor-pointer"
                >
                  <img
                    src={comm.avatar}
                    alt={comm.name}
                    className="w-5 h-5 rounded-md object-cover ring-1 ring-white/10 group-hover:ring-indigo-500/50 transition-all"
                  />
                  <span className="truncate flex-1">{comm.name}</span>
                  {comm.stageActive && (
                    <Radio className="w-3 h-3 text-rose-400 animate-pulse flex-shrink-0" />
                  )}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Bottom: Level Progress & Collapse Toggle */}
      <div className="p-3 border-t border-white/5 space-y-3 bg-zinc-950/40">
        {!collapsed ? (
          <div className="space-y-2 bg-zinc-900/60 p-2.5 rounded-xl border border-white/5">
            <div className="flex items-center justify-between text-xs">
              <span className="text-zinc-400 font-medium flex items-center gap-1">
                <Flame className="w-3.5 h-3.5 text-amber-400 fill-amber-400/30" />
                Level {currentUser.level}
              </span>
              <span className="text-[10px] text-zinc-400 font-mono">
                {currentUser.xp} / {currentUser.xpToNextLevel} XP
              </span>
            </div>
            <div className="w-full h-1.5 rounded-full bg-zinc-800 overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-indigo-500 via-indigo-400 to-cyan-400 rounded-full transition-all duration-500"
                style={{
                  width: `${Math.min(100, Math.round((currentUser.xp / currentUser.xpToNextLevel) * 100))}%`,
                }}
              />
            </div>
          </div>
        ) : (
          <div className="flex justify-center" title={`Level ${currentUser.level} (${currentUser.xp} XP)`}>
            <div className="w-8 h-8 rounded-lg bg-indigo-950/60 border border-indigo-500/30 flex items-center justify-center text-xs font-mono font-bold text-indigo-400">
              {currentUser.level}
            </div>
          </div>
        )}

        {/* Collapse Button */}
        <button
          onClick={() => setCollapsed(!collapsed)}
          className="w-full flex items-center justify-center p-1.5 rounded-lg text-zinc-500 hover:text-zinc-300 hover:bg-zinc-800/40 transition-colors text-xs cursor-pointer"
          title={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
        >
          {collapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
        </button>
      </div>
    </aside>
  );
};
