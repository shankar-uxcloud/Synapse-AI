export interface User {
  id: string;
  username: string;
  name: string;
  email: string;
  avatar: string;
  coverImage: string;
  bio: string;
  title: string;
  location: string;
  website: string;
  skills: string[];
  interests: string[];
  portfolioLinks: {
    github?: string;
    twitter?: string;
    linkedin?: string;
    leetcode?: string;
    website?: string;
  };
  badges: Badge[];
  achievements: Achievement[];
  followersCount: number;
  followingCount: number;
  reputationScore: number;
  profileViews: number;
  level: number;
  xp: number;
  xpToNextLevel: number;
  streakDays: number;
  isVerified: boolean;
  isPro: boolean;
  status?: string;
  role: 'admin' | 'moderator' | 'member';
  createdAt: string;
  twoFactorEnabled?: boolean;
}

export interface Badge {
  id: string;
  name: string;
  description: string;
  icon: string;
  rarity: 'common' | 'rare' | 'epic' | 'legendary';
  color: string;
  unlockedAt?: string;
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: string;
  current: number;
  target: number;
  completed: boolean;
  xpReward: number;
  category: 'social' | 'developer' | 'community' | 'streak';
}

export interface PollOption {
  id: string;
  text: string;
  votes: number;
  voters: string[];
}

export interface Poll {
  id: string;
  question: string;
  options: PollOption[];
  totalVotes: number;
  userVotedOptionId?: string;
  expiresAt: string;
}

export interface CodeSnippet {
  language: string;
  code: string;
  title?: string;
}

export interface VoiceNote {
  audioUrl?: string;
  duration: number; // in seconds
  waveform: number[];
  transcript?: string;
  speakerName?: string;
  speakerVoice?: string;
  audioBlobUrl?: string;
}

export interface Post {
  id: string;
  author: User;
  content: string;
  mediaUrls?: string[];
  mediaType?: 'image' | 'video' | 'pdf' | 'none';
  codeSnippet?: CodeSnippet;
  poll?: Poll;
  voiceNote?: VoiceNote;
  markdown: boolean;
  hashtags: string[];
  mentions: string[];
  locationTag?: string;
  isPinned?: boolean;
  isAnonymous?: boolean;
  likesCount: number;
  commentsCount: number;
  sharesCount: number;
  viewsCount: number;
  bookmarksCount: number;
  isLiked?: boolean;
  isBookmarked?: boolean;
  createdAt: string;
  sentiment?: 'positive' | 'neutral' | 'innovative' | 'critical';
  aiSummary?: string;
  communityId?: string;
  communityName?: string;
  category?: string;
}

export interface Comment {
  id: string;
  postId: string;
  author: User;
  content: string;
  likesCount: number;
  isLiked?: boolean;
  createdAt: string;
  parentCommentId?: string;
  replies?: Comment[];
  codeSnippet?: CodeSnippet;
}

export interface Community {
  id: string;
  name: string;
  slug: string;
  description: string;
  avatar: string;
  banner: string;
  category: string;
  memberCount: number;
  isPrivate: boolean;
  isJoined: boolean;
  role?: 'owner' | 'moderator' | 'member';
  rules: string[];
  pinnedPostIds: string[];
  stageActive?: boolean;
  stageTitle?: string;
  moderators: string[];
  tags: string[];
  createdAt: string;
}

export interface ChatMessage {
  id: string;
  chatId: string;
  senderId: string;
  sender: User;
  text: string;
  mediaUrl?: string;
  codeSnippet?: CodeSnippet;
  voiceNote?: VoiceNote;
  reactions: {
    emoji: string;
    count: number;
    users: string[];
  }[];
  status: 'sent' | 'delivered' | 'seen';
  createdAt: string;
}

export interface ChatRoom {
  id: string;
  type: 'direct' | 'group';
  name?: string;
  avatar?: string;
  participants: User[];
  lastMessage?: ChatMessage;
  unreadCount: number;
  isPinned?: boolean;
  isMuted?: boolean;
  isOnline?: boolean;
  isTyping?: boolean;
  typingUsers?: User[];
}

export interface Notification {
  id: string;
  type: 'like' | 'comment' | 'mention' | 'follow' | 'community' | 'achievement' | 'system' | 'call';
  sender?: User;
  post?: Partial<Post>;
  message: string;
  read: boolean;
  createdAt: string;
  actionUrl?: string;
}

export interface AnalyticsData {
  profileViewsOverTime: { date: string; views: number; uniqueVisitors: number }[];
  engagementRate: number;
  totalImpressions: number;
  followerGrowth: { date: string; count: number }[];
  topPosts: { id: string; title: string; views: number; engagement: number }[];
  demographics: { country: string; percentage: number }[];
  peakHours: { hour: number; activity: number }[];
  categoryBreakdown: { category: string; count: number; engagement: number }[];
}

export interface CodingChallenge {
  id: string;
  title: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  description: string;
  starterCode: string;
  expectedBehavior: string;
  testCases: { input: string; expectedOutput: string }[];
  xpReward: number;
  tags: string[];
  solved: boolean;
}

export interface MentorshipListing {
  id: string;
  mentor: User;
  expertise: string[];
  hourlyRate: string;
  availableSlots: string[];
  rating: number;
  reviewsCount: number;
  company: string;
  role: string;
}

export interface JobReferral {
  id: string;
  company: string;
  logo: string;
  role: string;
  location: string;
  type: string;
  salary: string;
  postedBy: User;
  skills: string[];
  applicantsCount: number;
}

export interface AdminReport {
  id: string;
  targetType: 'post' | 'user' | 'comment';
  targetId: string;
  targetContent: string;
  reportedBy: User;
  reason: string;
  aiToxicityScore: number;
  status: 'pending' | 'reviewed' | 'resolved' | 'dismissed';
  createdAt: string;
}

export interface WhiteboardElement {
  id: string;
  type: 'rect' | 'circle' | 'text' | 'sticky';
  x: number;
  y: number;
  width: number;
  height: number;
  color: string;
  text?: string;
}

export type ActiveTab =
  | 'feed'
  | 'discover'
  | 'communities'
  | 'messages'
  | 'profile'
  | 'analytics'
  | 'gamification'
  | 'admin'
  | 'whiteboard'
  | 'mentorship'
  | 'settings';
