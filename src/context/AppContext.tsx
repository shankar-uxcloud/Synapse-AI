import React, { createContext, useContext, useState, useEffect } from 'react';
import confetti from 'canvas-confetti';
import {
  Post,
  Comment,
  Community,
  ChatRoom,
  ChatMessage,
  Notification,
  ActiveTab,
  AnalyticsData,
  CodingChallenge,
  AdminReport,
  User,
} from '../types';
import {
  INITIAL_POSTS,
  INITIAL_COMMENTS,
  INITIAL_COMMUNITIES,
  INITIAL_CHAT_ROOMS,
  INITIAL_MESSAGES,
  INITIAL_NOTIFICATIONS,
  MOCK_ANALYTICS,
  CODING_CHALLENGES,
  ADMIN_REPORTS,
} from '../data/mockData';
import { useAuth } from './AuthContext';

export type AppTheme = 'dark' | 'light' | 'oled' | 'cyberpunk' | 'emerald';

interface Toast {
  id: string;
  type: 'success' | 'info' | 'warning' | 'error';
  message: string;
}

interface AppContextType {
  posts: Post[];
  comments: Record<string, Comment[]>;
  communities: Community[];
  chatRooms: ChatRoom[];
  messages: Record<string, ChatMessage[]>;
  notifications: Notification[];
  analytics: AnalyticsData;
  challenges: CodingChallenge[];
  adminReports: AdminReport[];
  activeTab: ActiveTab;
  setActiveTab: (tab: ActiveTab) => void;
  activeTheme: AppTheme;
  setActiveTheme: (theme: AppTheme) => void;
  commandPaletteOpen: boolean;
  setCommandPaletteOpen: (open: boolean) => void;
  composerOpen: boolean;
  setComposerOpen: (open: boolean) => void;
  callModalOpen: boolean;
  setCallModalOpen: (open: boolean) => void;
  notificationDrawerOpen: boolean;
  setNotificationDrawerOpen: (open: boolean) => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  selectedCommunityId: string | null;
  setSelectedCommunityId: (id: string | null) => void;
  selectedCategory: string | null;
  setSelectedCategory: (cat: string | null) => void;
  activeChatId: string;
  setActiveChatId: (id: string) => void;
  toasts: Toast[];
  showToast: (message: string, type?: 'success' | 'info' | 'warning' | 'error') => void;
  removeToast: (id: string) => void;
  // Post Actions
  addPost: (newPost: Omit<Post, 'id' | 'createdAt' | 'likesCount' | 'commentsCount' | 'sharesCount' | 'viewsCount' | 'bookmarksCount' | 'author'>) => void;
  toggleLikePost: (postId: string) => void;
  toggleBookmarkPost: (postId: string) => void;
  votePoll: (postId: string, optionId: string) => void;
  deletePost: (postId: string) => void;
  // Comment Actions
  addComment: (postId: string, content: string, parentCommentId?: string) => void;
  toggleLikeComment: (postId: string, commentId: string) => void;
  // Community Actions
  toggleJoinCommunity: (communityId: string) => void;
  createCommunity: (comm: Omit<Community, 'id' | 'memberCount' | 'isJoined' | 'createdAt'>) => void;
  // Chat Actions
  sendMessage: (chatId: string, text: string, codeSnippet?: { language: string; code: string }) => void;
  addMessageReaction: (chatId: string, messageId: string, emoji: string) => void;
  startCallWithUser: (chatId: string) => void;
  typingUsers: Record<string, User[]>;
  setTypingStatus: (chatId: string, isTyping: boolean, user?: User) => void;
  simulatePeerTyping: (chatId: string, customPeer?: User, durationMs?: number) => void;
  // Notifications
  markNotificationAsRead: (id: string) => void;
  markAllNotificationsAsRead: () => void;
  // Gamification & Challenges
  addXP: (amount: number, reason: string) => void;
  solveChallenge: (challengeId: string) => void;
  // Admin Actions
  resolveReport: (reportId: string, actionTaken: string) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { currentUser, updateProfile } = useAuth();

  const [posts, setPosts] = useState<Post[]>(() => {
    const saved = localStorage.getItem('synapse_posts');
    return saved ? JSON.parse(saved) : INITIAL_POSTS;
  });

  const [comments, setComments] = useState<Record<string, Comment[]>>(INITIAL_COMMENTS);
  const [communities, setCommunities] = useState<Community[]>(INITIAL_COMMUNITIES);
  const [chatRooms, setChatRooms] = useState<ChatRoom[]>(INITIAL_CHAT_ROOMS);
  const [messages, setMessages] = useState<Record<string, ChatMessage[]>>(INITIAL_MESSAGES);
  const [notifications, setNotifications] = useState<Notification[]>(INITIAL_NOTIFICATIONS);
  const [analytics, setAnalytics] = useState<AnalyticsData>(MOCK_ANALYTICS);
  const [challenges, setChallenges] = useState<CodingChallenge[]>(CODING_CHALLENGES);
  const [adminReports, setAdminReports] = useState<AdminReport[]>(ADMIN_REPORTS);

  const [activeTab, setActiveTab] = useState<ActiveTab>('feed');
  const [activeTheme, setActiveTheme] = useState<AppTheme>('dark');
  const [commandPaletteOpen, setCommandPaletteOpen] = useState<boolean>(false);
  const [composerOpen, setComposerOpen] = useState<boolean>(false);
  const [callModalOpen, setCallModalOpen] = useState<boolean>(false);
  const [notificationDrawerOpen, setNotificationDrawerOpen] = useState<boolean>(false);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedCommunityId, setSelectedCommunityId] = useState<string | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [activeChatId, setActiveChatId] = useState<string>('chat_sarah');
  const [typingUsers, setTypingUsers] = useState<Record<string, User[]>>({});
  const [toasts, setToasts] = useState<Toast[]>([]);

  useEffect(() => {
    localStorage.setItem('synapse_posts', JSON.stringify(posts));
  }, [posts]);

  const showToast = (message: string, type: 'success' | 'info' | 'warning' | 'error' = 'info') => {
    const id = `toast_${Date.now()}_${Math.random().toString(36).substring(2, 5)}`;
    setToasts(prev => [...prev, { id, type, message }]);
    setTimeout(() => {
      removeToast(id);
    }, 4000);
  };

  const removeToast = (id: string) => {
    setToasts(prev => prev.filter(t => t.id !== id));
  };

  const addXP = (amount: number, reason: string) => {
    const newXP = currentUser.xp + amount;
    let newLevel = currentUser.level;
    let newXpToNext = currentUser.xpToNextLevel;

    if (newXP >= currentUser.xpToNextLevel) {
      newLevel += 1;
      newXpToNext = Math.floor(currentUser.xpToNextLevel * 1.3);
      confetti({
        particleCount: 120,
        spread: 80,
        origin: { y: 0.6 },
        colors: ['#6366f1', '#a855f7', '#10b981', '#f59e0b'],
      });
      showToast(`🎉 Level Up! You reached Level ${newLevel}!`, 'success');
    } else {
      showToast(`+${amount} XP: ${reason}`, 'success');
    }

    updateProfile({
      xp: newXP,
      level: newLevel,
      xpToNextLevel: newXpToNext,
      reputationScore: currentUser.reputationScore + Math.floor(amount / 5),
    });
  };

  const addPost = (newPostData: Omit<Post, 'id' | 'createdAt' | 'likesCount' | 'commentsCount' | 'sharesCount' | 'viewsCount' | 'bookmarksCount' | 'author'>) => {
    const post: Post = {
      ...newPostData,
      id: `post_${Date.now()}`,
      author: currentUser,
      createdAt: new Date().toISOString(),
      likesCount: 0,
      commentsCount: 0,
      sharesCount: 0,
      viewsCount: 1,
      bookmarksCount: 0,
      isLiked: false,
      isBookmarked: false,
    };
    setPosts(prev => [post, ...prev]);
    addXP(100, 'Published a new technical insight');
    setComposerOpen(false);
    showToast('Post published successfully to the neural network', 'success');
  };

  const toggleLikePost = (postId: string) => {
    setPosts(prev =>
      prev.map(p => {
        if (p.id === postId) {
          const isLiked = !p.isLiked;
          const count = isLiked ? p.likesCount + 1 : Math.max(0, p.likesCount - 1);
          return { ...p, isLiked, likesCount: count };
        }
        return p;
      })
    );
  };

  const toggleBookmarkPost = (postId: string) => {
    let isBookmarkedNow = false;
    setPosts(prev =>
      prev.map(p => {
        if (p.id === postId) {
          const isBookmarked = !p.isBookmarked;
          isBookmarkedNow = isBookmarked;
          const count = isBookmarked ? p.bookmarksCount + 1 : Math.max(0, p.bookmarksCount - 1);
          return { ...p, isBookmarked, bookmarksCount: count };
        }
        return p;
      })
    );
    if (isBookmarkedNow) {
      showToast('Post saved to your bookmarks collection', 'info');
    }
  };

  const votePoll = (postId: string, optionId: string) => {
    const post = posts.find(p => p.id === postId);
    if (!post || !post.poll || post.poll.userVotedOptionId) return;

    setPosts(prev =>
      prev.map(p => {
        if (p.id === postId && p.poll) {
          if (p.poll.userVotedOptionId) return p; // already voted
          const updatedOptions = p.poll.options.map(opt => {
            if (opt.id === optionId) {
              return { ...opt, votes: opt.votes + 1, voters: [...opt.voters, currentUser?.id || 'current_user'] };
            }
            return opt;
          });
          return {
            ...p,
            poll: {
              ...p.poll,
              options: updatedOptions,
              totalVotes: p.poll.totalVotes + 1,
              userVotedOptionId: optionId,
            },
          };
        }
        return p;
      })
    );
    addXP(25, 'Voted in architectural poll');
  };

  const deletePost = (postId: string) => {
    setPosts(prev => prev.filter(p => p.id !== postId));
    showToast('Post removed from network', 'info');
  };

  const addComment = (postId: string, content: string, parentCommentId?: string) => {
    const newComment: Comment = {
      id: `comm_${Date.now()}`,
      postId,
      author: currentUser,
      content,
      likesCount: 0,
      isLiked: false,
      createdAt: new Date().toISOString(),
      parentCommentId,
    };

    setComments(prev => {
      const existing = prev[postId] || [];
      return { ...prev, [postId]: [...existing, newComment] };
    });

    setPosts(prev =>
      prev.map(p => (p.id === postId ? { ...p, commentsCount: p.commentsCount + 1 } : p))
    );

    addXP(50, 'Contributed peer-review discussion');
    showToast('Comment submitted to thread', 'success');
  };

  const toggleLikeComment = (postId: string, commentId: string) => {
    setComments(prev => {
      const list = prev[postId] || [];
      const updated = list.map(c => {
        if (c.id === commentId) {
          const isLiked = !c.isLiked;
          return { ...c, isLiked, likesCount: isLiked ? c.likesCount + 1 : Math.max(0, c.likesCount - 1) };
        }
        return c;
      });
      return { ...prev, [postId]: updated };
    });
  };

  const toggleJoinCommunity = (communityId: string) => {
    const targetComm = communities.find(c => c.id === communityId);
    if (!targetComm) return;
    const willBeJoined = !targetComm.isJoined;

    setCommunities(prev =>
      prev.map(c => {
        if (c.id === communityId) {
          const count = willBeJoined ? c.memberCount + 1 : Math.max(0, c.memberCount - 1);
          return { ...c, isJoined: willBeJoined, memberCount: count };
        }
        return c;
      })
    );

    showToast(willBeJoined ? `Joined ${targetComm.name}` : `Left ${targetComm.name}`, 'info');
    if (willBeJoined) addXP(50, `Joined ${targetComm.name} community`);
  };

  const createCommunity = (commData: Omit<Community, 'id' | 'memberCount' | 'isJoined' | 'createdAt'>) => {
    const newComm: Community = {
      ...commData,
      id: `comm_${Date.now()}`,
      memberCount: 1,
      isJoined: true,
      role: 'owner',
      createdAt: new Date().toISOString(),
    };
    setCommunities(prev => [newComm, ...prev]);
    addXP(200, `Founded new community: ${newComm.name}`);
    showToast(`Community "${newComm.name}" created successfully!`, 'success');
  };

  const setTypingStatus = (chatId: string, isTyping: boolean, user?: User) => {
    const targetUser = user || currentUser;
    setTypingUsers(prev => {
      const currentList = prev[chatId] || [];
      let updated: User[];
      if (isTyping) {
        if (!currentList.some(u => u.id === targetUser.id)) {
          updated = [...currentList, targetUser];
        } else {
          updated = currentList;
        }
      } else {
        updated = currentList.filter(u => u.id !== targetUser.id);
      }
      return { ...prev, [chatId]: updated };
    });

    setChatRooms(prev =>
      prev.map(room => {
        if (room.id === chatId) {
          const list = isTyping
            ? [...(room.typingUsers || []).filter(u => u.id !== targetUser.id), targetUser]
            : (room.typingUsers || []).filter(u => u.id !== targetUser.id);
          return {
            ...room,
            isTyping: list.length > 0,
            typingUsers: list,
          };
        }
        return room;
      })
    );
  };

  const simulatePeerTyping = (chatId: string, customPeer?: User, durationMs = 2800) => {
    const room = chatRooms?.find(r => r.id === chatId);
    const peer = customPeer || room?.participants?.find(p => p && p.id !== currentUser?.id) || room?.participants?.[0];
    if (!peer) return;

    setTypingStatus(chatId, true, peer);
    setTimeout(() => {
      setTypingStatus(chatId, false, peer);
    }, durationMs);
  };

  const sendMessage = (chatId: string, text: string, codeSnippet?: { language: string; code: string }) => {
    const newMsg: ChatMessage = {
      id: `msg_${Date.now()}`,
      chatId,
      senderId: currentUser?.id || 'current_user',
      sender: currentUser,
      text,
      codeSnippet,
      reactions: [],
      status: 'sent',
      createdAt: new Date().toISOString(),
    };

    setMessages(prev => ({
      ...prev,
      [chatId]: [...(prev[chatId] || []), newMsg],
    }));

    setChatRooms(prev =>
      prev.map(room => (room.id === chatId ? { ...room, lastMessage: newMsg } : room))
    );

    // Realistic Real-Time Typing Simulation
    const room = chatRooms?.find(r => r.id === chatId);
    const peer = room?.participants?.find(p => p && p.id !== currentUser?.id) || room?.participants?.[0];

    if (peer) {
      // Start typing after 500ms
      setTimeout(() => {
        setTypingStatus(chatId, true, peer);

        // Keep typing for 2.4s then send peer response
        setTimeout(() => {
          setTypingStatus(chatId, false, peer);

          let replyText = `Acknowledged! Analyzing this with our telemetry pipeline. Let's sync on the latency profile.`;
          if (codeSnippet) {
            replyText = `Reviewed your ${codeSnippet.language.toUpperCase()} snippet! The abstraction is solid. I tested it against the local mock buffer and throughput is hitting <15μs P99.`;
          } else if (text.toLowerCase().includes('hello') || text.toLowerCase().includes('hey')) {
            replyText = `Hey Alex! Glad to connect. How is the swarm consensus benchmark progressing today?`;
          } else if (text.toLowerCase().includes('rust') || text.toLowerCase().includes('performance')) {
            replyText = `Agreed on the zero-copy approach. Combining SIMD vectorization with cache-line alignment should yield a 2.8x speedup on heavy loads.`;
          } else if (text.toLowerCase().includes('review') || text.toLowerCase().includes('pr') || text.toLowerCase().includes('code')) {
            replyText = `On it! Pulling your branch now to run criterion benchmarks and memory leak sanitizers.`;
          }

          const peerReply: ChatMessage = {
            id: `msg_reply_${Date.now()}`,
            chatId,
            senderId: peer.id,
            sender: peer,
            text: replyText,
            reactions: [{ emoji: '⚡', count: 1, users: [peer.id] }],
            status: 'delivered',
            createdAt: new Date().toISOString(),
          };

          setMessages(curr => ({
            ...curr,
            [chatId]: [...(curr[chatId] || []), peerReply],
          }));

          setChatRooms(currRooms =>
            currRooms.map(r => (r.id === chatId ? { ...r, lastMessage: peerReply } : r))
          );
        }, 2400);
      }, 500);
    }
  };

  const addMessageReaction = (chatId: string, messageId: string, emoji: string) => {
    setMessages(prev => {
      const list = prev[chatId] || [];
      const updated = list.map(m => {
        if (m.id === messageId) {
          const existing = m.reactions.find(r => r.emoji === emoji);
          let newReactions = [...m.reactions];
          if (existing) {
            if (existing.users.includes(currentUser.id)) {
              newReactions = newReactions
                .map(r => (r.emoji === emoji ? { ...r, count: r.count - 1, users: r.users.filter(u => u !== currentUser.id) } : r))
                .filter(r => r.count > 0);
            } else {
              newReactions = newReactions.map(r => (r.emoji === emoji ? { ...r, count: r.count + 1, users: [...r.users, currentUser.id] } : r));
            }
          } else {
            newReactions.push({ emoji, count: 1, users: [currentUser.id] });
          }
          return { ...m, reactions: newReactions };
        }
        return m;
      });
      return { ...prev, [chatId]: updated };
    });
  };

  const startCallWithUser = (chatId: string) => {
    setActiveChatId(chatId);
    setCallModalOpen(true);
  };

  const markNotificationAsRead = (id: string) => {
    setNotifications(prev => prev.map(n => (n.id === id ? { ...n, read: true } : n)));
  };

  const markAllNotificationsAsRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
    showToast('All notifications marked as read', 'info');
  };

  const solveChallenge = (challengeId: string) => {
    const ch = challenges.find(c => c.id === challengeId);
    if (!ch) return;
    const wasUnsolved = !ch.solved;

    setChallenges(prev =>
      prev.map(item => {
        if (item.id === challengeId) {
          return { ...item, solved: true };
        }
        return item;
      })
    );

    if (wasUnsolved) {
      addXP(ch.xpReward, `Solved challenge: ${ch.title}`);
    }
  };

  const resolveReport = (reportId: string, actionTaken: string) => {
    setAdminReports(prev =>
      prev.map(r => (r.id === reportId ? { ...r, status: 'resolved' } : r))
    );
    showToast(`Moderation report resolved: ${actionTaken}`, 'success');
  };

  return (
    <AppContext.Provider
      value={{
        posts,
        comments,
        communities,
        chatRooms,
        messages,
        notifications,
        analytics,
        challenges,
        adminReports,
        activeTab,
        setActiveTab,
        activeTheme,
        setActiveTheme,
        commandPaletteOpen,
        setCommandPaletteOpen,
        composerOpen,
        setComposerOpen,
        callModalOpen,
        setCallModalOpen,
        notificationDrawerOpen,
        setNotificationDrawerOpen,
        searchQuery,
        setSearchQuery,
        selectedCommunityId,
        setSelectedCommunityId,
        selectedCategory,
        setSelectedCategory,
        activeChatId,
        setActiveChatId,
        toasts,
        showToast,
        removeToast,
        addPost,
        toggleLikePost,
        toggleBookmarkPost,
        votePoll,
        deletePost,
        addComment,
        toggleLikeComment,
        toggleJoinCommunity,
        createCommunity,
        sendMessage,
        addMessageReaction,
        startCallWithUser,
        typingUsers,
        setTypingStatus,
        simulatePeerTyping,
        markNotificationAsRead,
        markAllNotificationsAsRead,
        addXP,
        solveChallenge,
        resolveReport,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp must be used within AppProvider');
  return context;
};
