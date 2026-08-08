import React, { useEffect } from 'react';
import { AuthProvider } from './context/AuthContext';
import { AppProvider, useApp } from './context/AppContext';
import { Header } from './components/common/Header';
import { Sidebar } from './components/common/Sidebar';
import { CommandPalette } from './components/common/CommandPalette';
import { ToastContainer } from './components/common/ToastContainer';
import { FeedView } from './components/feed/FeedView';
import { DiscoverView } from './components/discover/DiscoverView';
import { CommunityView } from './components/communities/CommunityView';
import { ChatView } from './components/chat/ChatView';
import { GamificationHub } from './components/gamification/GamificationHub';
import { AnalyticsView } from './components/analytics/AnalyticsView';
import { MentorshipBoard } from './components/developer/MentorshipBoard';
import { DevWhiteboard } from './components/developer/DevWhiteboard';
import { ProfileView } from './components/profile/ProfileView';
import { AdminPortal } from './components/admin/AdminPortal';
import { PostComposer } from './components/feed/PostComposer';
import { CallModal } from './components/chat/CallModal';

const AppContent: React.FC = () => {
  const { activeTab, activeTheme } = useApp();

  useEffect(() => {
    document.body.setAttribute('data-theme', activeTheme);
  }, [activeTheme]);

  return (
    <div className="min-h-screen flex flex-col bg-[var(--bg-base)] text-zinc-100 transition-colors duration-300">
      {/* Sticky Top Header */}
      <Header />

      {/* Main Workspace Layout */}
      <div className="flex-1 flex overflow-hidden">
        {/* Left Responsive Navigation Sidebar */}
        <Sidebar />

        {/* Dynamic Main Stage View */}
        <main className="flex-1 overflow-y-auto min-h-[calc(100vh-4rem)] scroll-smooth">
          {activeTab === 'feed' && <FeedView />}
          {activeTab === 'discover' && <DiscoverView />}
          {activeTab === 'communities' && <CommunityView />}
          {activeTab === 'messages' && <ChatView />}
          {activeTab === 'gamification' && <GamificationHub />}
          {activeTab === 'analytics' && <AnalyticsView />}
          {activeTab === 'mentorship' && <MentorshipBoard />}
          {activeTab === 'whiteboard' && <DevWhiteboard />}
          {activeTab === 'profile' && <ProfileView />}
          {activeTab === 'admin' && <AdminPortal />}
        </main>
      </div>

      {/* Global Interactive Overlays & Modals */}
      <PostComposer />
      <CommandPalette />
      <CallModal />
      <ToastContainer />
    </div>
  );
};

export default function App() {
  return (
    <AuthProvider>
      <AppProvider>
        <AppContent />
      </AppProvider>
    </AuthProvider>
  );
}
