import React, { useState } from 'react';
import {
  Search,
  Plus,
  Flame,
  Bell,
  Sun,
  Moon,
  Sparkles,
  Command,
  Shield,
  LogOut,
  User as UserIcon,
  Layers,
  ChevronDown,
  Palette,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useApp, AppTheme } from '../../context/AppContext';

export const Header: React.FC = () => {
  const { currentUser, switchUserPersona, allUsers } = useAuth();
  const {
    activeTheme,
    setActiveTheme,
    setCommandPaletteOpen,
    setComposerOpen,
    notificationDrawerOpen,
    setNotificationDrawerOpen,
    notifications,
    searchQuery,
    setSearchQuery,
    setActiveTab,
  } = useApp();

  const [userDropdownOpen, setUserDropdownOpen] = useState(false);
  const [themeDropdownOpen, setThemeDropdownOpen] = useState(false);

  const unreadNotifCount = notifications.filter(n => !n.read).length;

  const themes: { id: AppTheme; label: string; icon: string }[] = [
    { id: 'dark', label: 'Obsidian Dark', icon: '🌑' },
    { id: 'oled', label: 'True OLED Black', icon: '🌌' },
    { id: 'cyberpunk', label: 'Cyberpunk Neon', icon: '⚡' },
    { id: 'emerald', label: 'Matrix Emerald', icon: '🌲' },
    { id: 'light', label: 'Nordic Light', icon: '☀️' },
  ];

  return (
    <header className="sticky top-0 z-40 w-full h-16 glass-panel border-b border-white/5 px-4 lg:px-6 flex items-center justify-between transition-colors">
      {/* Left: Brand Logo & Command trigger */}
      <div className="flex items-center gap-4 lg:gap-6">
        <button
          onClick={() => setActiveTab('feed')}
          className="flex items-center gap-2.5 group cursor-pointer focus:outline-none"
        >
          <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-indigo-600 via-indigo-500 to-cyan-400 p-[1px] shadow-lg shadow-indigo-500/20 group-hover:shadow-indigo-500/40 transition-all duration-300">
            <div className="w-full h-full bg-zinc-950 rounded-[11px] flex items-center justify-center">
              <Sparkles className="w-4 h-4 text-indigo-400 group-hover:scale-110 transition-transform" />
            </div>
          </div>
          <div className="flex flex-col text-left">
            <div className="flex items-center gap-1.5">
              <span className="font-bold tracking-tight text-white text-base">SYNAPSE</span>
              <span className="text-[10px] uppercase font-mono px-1.5 py-0.5 rounded bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
                v3.2 AI
              </span>
            </div>
            <span className="text-[11px] text-zinc-400 hidden sm:inline">Intelligence Graph</span>
          </div>
        </button>

        {/* Global Search Bar */}
        <div className="relative hidden md:flex items-center w-72 lg:w-96">
          <Search className="w-4 h-4 text-zinc-400 absolute left-3.5 pointer-events-none" />
          <input
            type="text"
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            placeholder="Search posts, vectors, code, people..."
            className="w-full h-9 pl-9 pr-14 rounded-xl bg-zinc-900/80 border border-zinc-800 focus:border-indigo-500/60 focus:bg-zinc-900 focus:outline-none text-xs text-zinc-200 placeholder-zinc-500 transition-all"
          />
          <button
            onClick={() => setCommandPaletteOpen(true)}
            className="absolute right-2 flex items-center gap-0.5 px-1.5 py-0.5 rounded bg-zinc-800 text-[10px] font-mono text-zinc-400 border border-zinc-700 hover:text-zinc-200"
          >
            <Command className="w-2.5 h-2.5" /> K
          </button>
        </div>
      </div>

      {/* Right: Actions, XP/Streak, Notifications, Theme, Profile */}
      <div className="flex items-center gap-2 sm:gap-3">
        {/* Streak & XP Pill */}
        <button
          onClick={() => setActiveTab('gamification')}
          className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-full bg-gradient-to-r from-amber-500/10 to-orange-500/10 border border-amber-500/30 text-amber-300 hover:border-amber-500/60 transition-all cursor-pointer"
        >
          <Flame className="w-4 h-4 text-amber-400 fill-amber-400/30 animate-pulse" />
          <span className="text-xs font-semibold">{currentUser.streakDays}d Streak</span>
          <span className="w-1 h-1 rounded-full bg-amber-500/50" />
          <span className="text-xs text-amber-200 font-mono">Lv.{currentUser.level}</span>
        </button>

        {/* Quick Create Post Button */}
        <button
          onClick={() => setComposerOpen(true)}
          className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-gradient-to-r from-indigo-600 to-indigo-500 hover:from-indigo-500 hover:to-indigo-400 text-white text-xs font-semibold shadow-md shadow-indigo-600/20 hover:shadow-indigo-600/40 transition-all cursor-pointer active:scale-95"
        >
          <Plus className="w-3.5 h-3.5" />
          <span className="hidden xs:inline">Compose</span>
        </button>

        {/* Theme Selector */}
        <div className="relative">
          <button
            onClick={() => setThemeDropdownOpen(!themeDropdownOpen)}
            className="w-9 h-9 rounded-xl bg-zinc-900/80 border border-zinc-800 hover:border-zinc-700 flex items-center justify-center text-zinc-300 hover:text-white transition-all cursor-pointer"
            title="Switch Theme"
          >
            <Palette className="w-4 h-4 text-zinc-400" />
          </button>
          {themeDropdownOpen && (
            <div className="absolute right-0 mt-2 w-48 rounded-xl glass-dropdown shadow-2xl p-1.5 z-50 animate-in fade-in zoom-in-95 duration-150">
              <div className="px-2.5 py-1.5 text-[11px] font-semibold text-zinc-400 uppercase tracking-wider">
                Theme Presets
              </div>
              {themes.map(t => (
                <button
                  key={t.id}
                  onClick={() => {
                    setActiveTheme(t.id);
                    setThemeDropdownOpen(false);
                  }}
                  className={`w-full flex items-center justify-between px-2.5 py-2 rounded-lg text-xs transition-colors cursor-pointer ${
                    activeTheme === t.id
                      ? 'bg-indigo-600/20 text-indigo-300 font-medium'
                      : 'text-zinc-300 hover:bg-zinc-800/60'
                  }`}
                >
                  <span className="flex items-center gap-2">
                    <span>{t.icon}</span>
                    <span>{t.label}</span>
                  </span>
                  {activeTheme === t.id && <span className="w-1.5 h-1.5 rounded-full bg-indigo-400" />}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Notifications Bell */}
        <button
          onClick={() => setNotificationDrawerOpen(!notificationDrawerOpen)}
          className="relative w-9 h-9 rounded-xl bg-zinc-900/80 border border-zinc-800 hover:border-zinc-700 flex items-center justify-center text-zinc-300 hover:text-white transition-all cursor-pointer"
        >
          <Bell className="w-4 h-4 text-zinc-400" />
          {unreadNotifCount > 0 && (
            <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-indigo-500 animate-ping" />
          )}
          {unreadNotifCount > 0 && (
            <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-indigo-500" />
          )}
        </button>

        {/* User Persona & Profile Dropdown */}
        <div className="relative">
          <button
            onClick={() => setUserDropdownOpen(!userDropdownOpen)}
            className="flex items-center gap-2 p-1 rounded-xl hover:bg-zinc-900/80 border border-transparent hover:border-zinc-800 transition-all cursor-pointer"
          >
            <div className="relative">
              <img
                src={currentUser.avatar}
                alt={currentUser.name}
                className="w-8 h-8 rounded-lg object-cover ring-1 ring-white/10"
              />
              <span className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-emerald-500 ring-2 ring-zinc-950" />
            </div>
            <ChevronDown className="w-3.5 h-3.5 text-zinc-400 hidden sm:inline" />
          </button>

          {userDropdownOpen && (
            <div className="absolute right-0 mt-2 w-64 rounded-xl glass-dropdown shadow-2xl p-2 z-50 animate-in fade-in zoom-in-95 duration-150">
              <div className="px-3 py-2 border-b border-white/5">
                <div className="flex items-center justify-between">
                  <p className="text-xs font-semibold text-white">{currentUser.name}</p>
                  <span className="text-[10px] px-1.5 py-0.5 rounded bg-indigo-500/20 text-indigo-300 font-mono">
                    {currentUser.role}
                  </span>
                </div>
                <p className="text-[11px] text-zinc-400">@{currentUser.username}</p>
                <div className="mt-2 flex items-center justify-between text-[10px] text-zinc-400 font-mono">
                  <span>Rep: {currentUser.reputationScore}</span>
                  <span>Level {currentUser.level}</span>
                </div>
              </div>

              {/* Navigation Options */}
              <div className="py-1">
                <button
                  onClick={() => {
                    setActiveTab('profile');
                    setUserDropdownOpen(false);
                  }}
                  className="w-full flex items-center gap-2 px-3 py-2 text-xs text-zinc-300 hover:bg-zinc-800/60 rounded-lg transition-colors cursor-pointer"
                >
                  <UserIcon className="w-3.5 h-3.5 text-zinc-400" />
                  View Full Profile & Showcase
                </button>
                <button
                  onClick={() => {
                    setActiveTab('analytics');
                    setUserDropdownOpen(false);
                  }}
                  className="w-full flex items-center gap-2 px-3 py-2 text-xs text-zinc-300 hover:bg-zinc-800/60 rounded-lg transition-colors cursor-pointer"
                >
                  <Layers className="w-3.5 h-3.5 text-zinc-400" />
                  Creator & Intelligence Analytics
                </button>
                {currentUser.role === 'admin' && (
                  <button
                    onClick={() => {
                      setActiveTab('admin');
                      setUserDropdownOpen(false);
                    }}
                    className="w-full flex items-center gap-2 px-3 py-2 text-xs text-indigo-300 hover:bg-indigo-900/30 rounded-lg transition-colors cursor-pointer"
                  >
                    <Shield className="w-3.5 h-3.5 text-indigo-400" />
                    Admin & AI Moderation Portal
                  </button>
                )}
              </div>

              {/* Persona Switcher for Quick Simulation */}
              <div className="pt-2 border-t border-white/5">
                <p className="px-3 py-1 text-[10px] font-semibold text-zinc-500 uppercase tracking-wider">
                  Switch Persona Demo
                </p>
                {allUsers.map(u => (
                  <button
                    key={u.id}
                    onClick={() => {
                      switchUserPersona(u.id);
                      setUserDropdownOpen(false);
                    }}
                    className={`w-full flex items-center gap-2 px-3 py-1.5 text-xs rounded-lg transition-colors cursor-pointer ${
                      u.id === currentUser.id ? 'bg-indigo-600/20 text-indigo-300 font-medium' : 'text-zinc-400 hover:bg-zinc-800/40'
                    }`}
                  >
                    <img src={u.avatar} alt={u.name} className="w-5 h-5 rounded-full object-cover" />
                    <span className="truncate text-left flex-1">{u.name}</span>
                    <span className="text-[10px] text-zinc-500 font-mono">{u.role}</span>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};
