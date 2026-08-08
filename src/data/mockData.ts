import pshankarAvatar from '../assets/images/pshankar_avatar_1786171890015.jpg';
import {
  User,
  Badge,
  Achievement,
  Post,
  Comment,
  Community,
  ChatRoom,
  ChatMessage,
  Notification,
  AnalyticsData,
  CodingChallenge,
  MentorshipListing,
  JobReferral,
  AdminReport,
} from '../types';

export const CURRENT_USER: User = {
  id: 'usr_shankar',
  username: 'p_shankar',
  name: 'P SHANKAR',
  email: 'shankarsourav400@gmail.com',
  avatar: pshankarAvatar,
  coverImage: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=1200&auto=format&fit=crop&q=80',
  bio: 'Lead AI Systems Architect & Full-Stack Engineer. Building high-performance distributed systems, WebGPU pipelines, and autonomous agent swarms. Open source contributor.',
  title: 'Lead AI Systems Architect & Engineering Lead',
  location: 'Bangalore, India & San Francisco, CA',
  website: 'https://pshankar.dev',
  skills: ['TypeScript', 'React', 'Rust', 'PyTorch', 'Distributed Systems', 'WebGPU', 'LLM Agents', 'Kubernetes'],
  interests: ['Agentic Workflows', 'Generative UI', 'Quantum Computing', 'Zero-Knowledge Proofs', 'Neural Voice'],
  portfolioLinks: {
    github: 'https://github.com',
    twitter: 'https://twitter.com',
    linkedin: 'https://linkedin.com',
    leetcode: 'https://leetcode.com',
    website: 'https://pshankar.dev',
  },
  badges: [
    {
      id: 'badge_ai_pioneer',
      name: 'AI Pioneer',
      description: 'Engineered 50+ autonomous AI agent workflows',
      icon: 'Cpu',
      rarity: 'legendary',
      color: '#6366f1',
      unlockedAt: '2026-01-15',
    },
    {
      id: 'badge_streak_100',
      name: 'Centurion Streak',
      description: 'Maintained 100 consecutive days of contributions',
      icon: 'Flame',
      rarity: 'epic',
      color: '#f59e0b',
      unlockedAt: '2026-03-20',
    },
    {
      id: 'badge_oss_legend',
      name: 'OSS Star',
      description: 'Authored top 1% downloaded open source package',
      icon: 'Star',
      rarity: 'rare',
      color: '#10b981',
      unlockedAt: '2025-11-04',
    },
  ],
  achievements: [
    {
      id: 'ach_1',
      title: 'Neural Architect',
      description: 'Publish 10 verified architecture blueprints',
      icon: 'Network',
      current: 8,
      target: 10,
      completed: false,
      xpReward: 500,
      category: 'developer',
    },
    {
      id: 'ach_2',
      title: 'Thought Leader',
      description: 'Reach 10,000 post bookmarks across the network',
      icon: 'Bookmark',
      current: 10000,
      target: 10000,
      completed: true,
      xpReward: 1200,
      category: 'social',
    },
    {
      id: 'ach_3',
      title: 'Polyglot Hacker',
      description: 'Solve 25 community algorithmic challenges',
      icon: 'Code2',
      current: 21,
      target: 25,
      completed: false,
      xpReward: 800,
      category: 'developer',
    },
  ],
  followersCount: 16840,
  followingCount: 342,
  reputationScore: 11450,
  profileViews: 42800,
  level: 22,
  xp: 18250,
  xpToNextLevel: 22000,
  streakDays: 48,
  isVerified: true,
  isPro: true,
  status: '🚀 Deploying Synapse v3.2 Neural Audio & Agent Engine',
  role: 'admin',
  createdAt: '2024-03-12',
  twoFactorEnabled: true,
};

export const OTHER_USERS: User[] = [
  {
    id: 'usr_alex',
    username: 'alex_chen',
    name: 'Alex Chen',
    email: 'alex.chen@synapse.ai',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
    coverImage: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=1200&auto=format&fit=crop&q=80',
    bio: 'Staff AI Engineer & Systems Architect. Building autonomous agent swarms and WebGPU tensor pipelines.',
    title: 'Staff AI Engineer @ Nexus Labs',
    location: 'San Francisco, CA & Tokyo',
    website: 'https://alexchen.dev',
    skills: ['TypeScript', 'Rust', 'PyTorch', 'Distributed Systems', 'WebGPU', 'LLM Agents', 'Kubernetes'],
    interests: ['Agentic Workflows', 'Generative UI', 'Quantum Computing'],
    portfolioLinks: { github: 'https://github.com', twitter: 'https://twitter.com' },
    badges: [
      { id: 'b_ai_pioneer', name: 'AI Pioneer', description: 'Autonomous agent specialist', icon: 'Cpu', rarity: 'legendary', color: '#6366f1' },
    ],
    achievements: [],
    followersCount: 14820,
    followingCount: 280,
    reputationScore: 9940,
    profileViews: 38400,
    level: 18,
    xp: 14250,
    xpToNextLevel: 18000,
    streakDays: 42,
    isVerified: true,
    isPro: true,
    status: '🚀 Shipping WebGPU tensor runtime v2.4',
    role: 'admin',
    createdAt: '2024-03-12',
  },
  {
    id: 'usr_sarah',
    username: 'sarah_lin',
    name: 'Dr. Sarah Lin',
    email: 'sarah@stanford.ai',
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80',
    coverImage: 'https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?w=1200&auto=format&fit=crop&q=80',
    bio: 'Director of AI Alignment @ Stanford SAIL. Researching multi-modal reasoning, latent state verification, and safe self-improving agents.',
    title: 'Research Director @ Stanford SAIL',
    location: 'Palo Alto, CA',
    website: 'https://sarahlin.ai',
    skills: ['Deep Learning', 'PyTorch', 'Formal Verification', 'Transformers', 'Reinforcement Learning'],
    interests: ['AI Safety', 'Neurosymbolic AI', 'Philosophy of Mind', 'Jazz Piano'],
    portfolioLinks: { github: 'https://github.com', twitter: 'https://twitter.com' },
    badges: [
      { id: 'b_researcher', name: 'Fellow Researcher', description: 'Top cited researcher', icon: 'Award', rarity: 'legendary', color: '#ec4899' },
    ],
    achievements: [],
    followersCount: 32900,
    followingCount: 180,
    reputationScore: 12400,
    profileViews: 94000,
    level: 24,
    xp: 28000,
    xpToNextLevel: 32000,
    streakDays: 88,
    isVerified: true,
    isPro: true,
    status: '📚 Reviewing NeurIPS benchmark submissions',
    role: 'moderator',
    createdAt: '2023-09-01',
  },
  {
    id: 'usr_marcus',
    username: 'marcus_vance',
    name: 'Marcus Vance',
    email: 'marcus@hyperion.dev',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
    coverImage: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=1200&auto=format&fit=crop&q=80',
    bio: 'Founder @ Hyperion DB. Ex-Rust Core Team. Obsessed with lock-free data structures, SIMD acceleration, and low-latency storage engines.',
    title: 'Founder & CEO @ Hyperion DB',
    location: 'Austin, TX',
    website: 'https://hyperion.dev',
    skills: ['Rust', 'C++', 'LSM-Trees', 'Distributed Raft', 'Wasm', 'Kernel Optimization'],
    interests: ['High Frequency Systems', 'Mechanical Keyboards', 'Rock Climbing'],
    portfolioLinks: { github: 'https://github.com', website: 'https://hyperion.dev' },
    badges: [
      { id: 'b_rustacean', name: 'Rust Maestro', description: 'Master of unsafe Rust memory models', icon: 'ShieldAlert', rarity: 'epic', color: '#f97316' },
    ],
    achievements: [],
    followersCount: 21400,
    followingCount: 290,
    reputationScore: 10800,
    profileViews: 61000,
    level: 21,
    xp: 22400,
    xpToNextLevel: 25000,
    streakDays: 31,
    isVerified: true,
    isPro: true,
    status: '⚡ Benchmarking 10M IOPS on NVMe over Fabrics',
    role: 'member',
    createdAt: '2024-01-10',
  },
  {
    id: 'usr_elena',
    username: 'elena_rostova',
    name: 'Elena Rostova',
    email: 'elena@designcraft.studio',
    avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=150&auto=format&fit=crop&q=80',
    coverImage: 'https://images.unsplash.com/photo-1508739773434-c26b3d09e071?w=1200&auto=format&fit=crop&q=80',
    bio: 'Design Systems Architect & Creative Technologist. Crafting fluid kinetic interfaces, spatial computing paradigms, and generative design tokens.',
    title: 'Head of Design @ Lumin Studio',
    location: 'Berlin, Germany',
    website: 'https://elenarostova.design',
    skills: ['Design Systems', 'Figma', 'WebGL', 'Three.js', 'Framer Motion', 'Micro-interactions'],
    interests: ['Spatial UI', 'Bauhaus Typography', 'Generative Art', 'Modular Synthesizers'],
    portfolioLinks: { twitter: 'https://twitter.com', website: 'https://elenarostova.design' },
    badges: [
      { id: 'b_design_hero', name: 'Pixel Perfectionist', description: 'Crafted 100+ design tokens', icon: 'Palette', rarity: 'legendary', color: '#a855f7' },
    ],
    achievements: [],
    followersCount: 19800,
    followingCount: 412,
    reputationScore: 9750,
    profileViews: 52000,
    level: 19,
    xp: 17800,
    xpToNextLevel: 20000,
    streakDays: 64,
    isVerified: true,
    isPro: true,
    status: '🎨 Polishing the dark luminescence token palette',
    role: 'member',
    createdAt: '2024-02-18',
  },
];

export const INITIAL_COMMUNITIES: Community[] = [
  {
    id: 'comm_ai_architects',
    name: 'AI & Autonomous Agents',
    slug: 'ai-agents',
    description: 'The premier community for engineers building autonomous agent swarms, tool-calling pipelines, memory vectors, and multi-model consensus engines.',
    avatar: 'https://images.unsplash.com/photo-1677442136019-21780efad99a?w=150&auto=format&fit=crop&q=80',
    banner: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=1200&auto=format&fit=crop&q=80',
    category: 'Artificial Intelligence',
    memberCount: 42800,
    isPrivate: false,
    isJoined: true,
    role: 'moderator',
    rules: [
      'Share verifiable benchmarks and architectural diagrams.',
      'No low-effort hype or unverified claims.',
      'Provide open code snippets when discussing novel architectures.',
      'Constructive peer review on research papers.',
    ],
    pinnedPostIds: ['post_agent_swarm'],
    stageActive: true,
    stageTitle: 'Live Stage: Scaling Multi-Agent Reflection Loops with Gemini 3.6',
    moderators: ['usr_current', 'usr_sarah'],
    tags: ['Agents', 'LLMs', 'Gemini', 'RAG', 'VectorDB'],
    createdAt: '2024-01-01',
  },
  {
    id: 'comm_rust_systems',
    name: 'High-Performance Systems & Rust',
    slug: 'systems-rust',
    description: 'Zero-cost abstractions, lock-free concurrency, kernel bypass, WebAssembly runtimes, and high-throughput distributed data engines.',
    avatar: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=150&auto=format&fit=crop&q=80',
    banner: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=1200&auto=format&fit=crop&q=80',
    category: 'Systems Engineering',
    memberCount: 28400,
    isPrivate: false,
    isJoined: true,
    role: 'member',
    rules: [
      'Include flamegraphs and criterion.rs micro-benchmarks.',
      'Keep discussions technically grounded and courteous.',
    ],
    pinnedPostIds: [],
    stageActive: false,
    moderators: ['usr_marcus'],
    tags: ['Rust', 'SIMD', 'DistributedSystems', 'Performance'],
    createdAt: '2024-01-15',
  },
  {
    id: 'comm_design_systems',
    name: 'Kinetic & Spatial UI Design',
    slug: 'kinetic-ui',
    description: 'Pushing the boundaries of UI craftsmanship, micro-interactions, Apple-grade fluid gestures, and mathematical typography systems.',
    avatar: 'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?w=150&auto=format&fit=crop&q=80',
    banner: 'https://images.unsplash.com/photo-1550684848-fac1c5b4e853?w=1200&auto=format&fit=crop&q=80',
    category: 'Design & Craft',
    memberCount: 31200,
    isPrivate: false,
    isJoined: true,
    role: 'member',
    rules: ['Include video recordings or Figma components.', 'Focus on accessibility and optical balance.'],
    pinnedPostIds: [],
    stageActive: false,
    moderators: ['usr_elena'],
    tags: ['UI/UX', 'Figma', 'FramerMotion', 'DesignTokens'],
    createdAt: '2024-02-01',
  },
  {
    id: 'comm_founders_pitch',
    name: 'Tech Founders & Stealth Pitch Room',
    slug: 'founders-pitch',
    description: 'Private club for venture-backed founders, seed-stage innovators, and technical CTOs sharing revenue metrics, architecture reviews, and hiring pipelines.',
    avatar: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=150&auto=format&fit=crop&q=80',
    banner: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1200&auto=format&fit=crop&q=80',
    category: 'Startups & Venture',
    memberCount: 15600,
    isPrivate: true,
    isJoined: false,
    rules: ['Strict NDA guidelines apply.', 'Direct pitch feedback from verified Series A+ founders.'],
    pinnedPostIds: [],
    stageActive: true,
    stageTitle: 'Private Pitch: Series A AI Infrastructure Demo Day',
    moderators: ['usr_current'],
    tags: ['Startups', 'Venture', 'Architecture', 'SaaS'],
    createdAt: '2024-02-20',
  },
];

export const INITIAL_POSTS: Post[] = [
  {
    id: 'post_agent_swarm',
    author: CURRENT_USER,
    content: `🚀 **Excited to open-source SynapseCore v3.2** — our distributed agent orchestrator running entirely with zero lock contention!

We benchmarked 500 parallel sub-agents handling multi-step code synthesis and verification tasks. Average round-trip latency dropped from **420ms to 48ms** by streaming token probabilities directly over memory-mapped rings.

Check the architectural diagram and snippet below. Thoughts on dynamic token budget allocation?`,
    mediaUrls: [
      'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=1000&auto=format&fit=crop&q=80',
    ],
    mediaType: 'image',
    codeSnippet: {
      language: 'typescript',
      title: 'AgentSwarm.ts — Concurrent Orchestration Layer',
      code: `import { GoogleGenAI } from "@google/genai";

export class AgentSwarmEngine {
  private coordinator: GoogleGenAI;
  private workerPool: Map<string, WorkerState> = new Map();

  async dispatchPipeline(goal: string, context: AgentContext): Promise<SwarmResult> {
    // Partition goal into DAG subtasks with deterministic dependency graph
    const plan = await this.coordinator.models.generateContent({
      model: "gemini-3.6-flash",
      contents: \`Decompose goal into executable AST plan: \${goal}\`,
      config: { responseMimeType: "application/json" }
    });

    const tasks = JSON.parse(plan.text);
    return await this.executeSubAgentsInParallel(tasks, context);
  }
}`,
    },
    poll: {
      id: 'poll_1',
      question: 'What is your primary bottleneck in multi-agent production systems today?',
      options: [
        { id: 'opt_1', text: 'Context Window Latency & TTFT', votes: 412, voters: [] },
        { id: 'opt_2', text: 'Agent Hallucination & Step Drift', votes: 830, voters: [] },
        { id: 'opt_3', text: 'State Synchronization & Concurrency', votes: 245, voters: [] },
        { id: 'opt_4', text: 'Tool Execution Security & Sandboxing', votes: 190, voters: [] },
      ],
      totalVotes: 1677,
      userVotedOptionId: 'opt_2',
      expiresAt: '2026-08-15',
    },
    voiceNote: {
      audioUrl: 'audio_agent_swarm',
      duration: 38,
      waveform: [20, 45, 60, 80, 95, 70, 40, 65, 85, 100, 75, 50, 60, 90, 80, 45, 30, 70, 85, 60, 40, 20],
      transcript: "We just open sourced SynapseCore v3.2. By replacing JSON-RPC over TCP with memory-mapped shared ring buffers and speculative AST tree execution, multi-agent dispatch latency drops from 480 milliseconds down to 34 milliseconds. Check out the coordinator implementation below.",
      speakerName: "Alex Chen",
      speakerVoice: "alex",
    },
    markdown: true,
    hashtags: ['AI', 'DistributedSystems', 'Gemini', 'Rust', 'OpenSource'],
    mentions: ['sarah_lin', 'marcus_vance'],
    locationTag: 'San Francisco, CA',
    isPinned: true,
    likesCount: 1428,
    commentsCount: 94,
    sharesCount: 312,
    viewsCount: 28400,
    bookmarksCount: 680,
    isLiked: true,
    isBookmarked: true,
    createdAt: '2026-08-05T07:30:00Z',
    sentiment: 'innovative',
    aiSummary: 'Introduces SynapseCore v3.2 for low-latency multi-agent orchestration with memory-mapped streaming and asks for feedback on token budgeting.',
    communityId: 'comm_ai_architects',
    communityName: 'AI & Autonomous Agents',
    category: 'Architecture',
  },
  {
    id: 'post_rust_benchmark',
    author: OTHER_USERS[1], // Marcus Vance
    content: `🔥 **Why we rewrote our entire storage engine in Rust with io_uring and zero heap allocations during the hot path:**

1. **Deterministic P99 latency**: 12 microseconds vs 1.8 milliseconds in Go/C#.
2. **Memory safety**: Compiler enforces lifetime constraints across zero-copy network buffers.
3. **Cache line alignment**: Packed structs fit exactly into 64-byte L1 cache lines without false sharing.

Here is how we pin worker threads to NUMA nodes with thread affinity:`,
    codeSnippet: {
      language: 'rust',
      title: 'engine/numa_worker.rs',
      code: `use core_affinity::{get_core_ids, set_for_current};
use crossbeam::channel::bounded;

pub struct NumaWorkerPool {
    core_id: usize,
    ring: io_uring::IoUring,
}

impl NumaWorkerPool {
    pub fn spawn_pinned(core_idx: usize) -> std::thread::JoinHandle<()> {
        std::thread::spawn(move || {
            let cores = get_core_ids().expect("Failed to read CPU topology");
            set_for_current(cores[core_idx]);
            println!("Worker locked to physical core #{}", core_idx);
            // Enter high-frequency lock-free event loop
        })
    }
}`,
    },
    voiceNote: {
      audioUrl: 'audio_rust_numa',
      duration: 32,
      waveform: [15, 30, 55, 75, 90, 85, 95, 70, 50, 80, 100, 85, 60, 45, 65, 80, 55, 35, 20],
      transcript: "Why we rewrote our storage engine in Rust with io_uring and zero heap allocations. P99 latency dropped from 1.8 milliseconds to 12 microseconds, and compiler lifetime guarantees keep our ring buffers zero-copy safe.",
      speakerName: "Marcus Vance",
      speakerVoice: "marcus",
    },
    markdown: true,
    hashtags: ['Rust', 'Performance', 'Database', 'Systems'],
    mentions: ['alex_chen'],
    likesCount: 2180,
    commentsCount: 142,
    sharesCount: 520,
    viewsCount: 45200,
    bookmarksCount: 1120,
    isLiked: false,
    isBookmarked: true,
    createdAt: '2026-08-04T18:15:00Z',
    sentiment: 'positive',
    aiSummary: 'Details performance wins of zero-copy Rust storage engine using io_uring and CPU core pinning.',
    communityId: 'comm_rust_systems',
    communityName: 'High-Performance Systems & Rust',
    category: 'Engineering',
  },
  {
    id: 'post_kinetic_design',
    author: OTHER_USERS[2], // Elena Rostova
    content: `✨ **The Mathematical Physics of Micro-interactions:**

When crafting motion in high-density professional tools like Linear, Apple VisionOS, or Figma, never rely on arbitrary bezier curves.

Instead, use **critically damped harmonic oscillators**:
- Mass: 1.0
- Stiffness: 180 (snappy response)
- Damping: 24 (zero overshoot oscillation)

Notice how the active tab indicator glides with optical weight and dynamic border luminance!`,
    mediaUrls: [
      'https://images.unsplash.com/photo-1550684848-fac1c5b4e853?w=1000&auto=format&fit=crop&q=80',
    ],
    mediaType: 'image',
    voiceNote: {
      audioUrl: 'audio_kinetic_design',
      duration: 26,
      waveform: [20, 35, 60, 80, 70, 85, 90, 65, 55, 75, 90, 60, 45, 70, 85, 40, 25],
      transcript: "When designing high-density interfaces, replace arbitrary cubic beziers with critically damped harmonic oscillators. A stiffness of 180 and damping of 24 delivers instant feedback without visual fatigue.",
      speakerName: "Elena Rostova",
      speakerVoice: "elena",
    },
    markdown: true,
    hashtags: ['DesignSystems', 'FramerMotion', 'UIUX', 'AppleDesign'],
    mentions: ['alex_chen', 'sarah_lin'],
    likesCount: 3840,
    commentsCount: 210,
    sharesCount: 890,
    viewsCount: 68000,
    bookmarksCount: 2410,
    isLiked: true,
    isBookmarked: false,
    createdAt: '2026-08-04T12:00:00Z',
    sentiment: 'innovative',
    aiSummary: 'Explains the physics behind spring-based micro-interactions and critically damped motion in UI design.',
    communityId: 'comm_design_systems',
    communityName: 'Kinetic & Spatial UI Design',
    category: 'Design',
  },
  {
    id: 'post_alignment_paper',
    author: OTHER_USERS[0], // Dr. Sarah Lin
    content: `📄 **New Pre-print Release: Latent State Verification for Autonomous Planning Systems**

We demonstrate that monitoring activation vectors during recursive tool calling can detect logic deviation before irreversible actions occur.

Our benchmark on 10,000 multi-turn software engineering tasks showed a **94.2% reduction in unconstrained runtime hallucinations**. Full paper and PyTorch probes repo linked in the discussion!`,
    voiceNote: {
      audioUrl: 'audio_alignment_paper',
      duration: 29,
      waveform: [18, 40, 65, 85, 90, 75, 60, 80, 95, 70, 50, 65, 80, 90, 60, 35, 20],
      transcript: "In our new preprint from Stanford SAIL, we demonstrate that monitoring internal latent activation vectors during recursive tool calls allows us to detect step drift in autonomous agents with a 94 percent reduction in runtime hallucinations.",
      speakerName: "Dr. Sarah Lin",
      speakerVoice: "sarah",
    },
    markdown: true,
    hashtags: ['AISafety', 'Stanford', 'Alignment', 'DeepLearning'],
    mentions: ['alex_chen'],
    likesCount: 4120,
    commentsCount: 340,
    sharesCount: 1200,
    viewsCount: 89000,
    bookmarksCount: 3800,
    isLiked: true,
    isBookmarked: true,
    createdAt: '2026-08-03T15:40:00Z',
    sentiment: 'innovative',
    aiSummary: 'Presents research on latent state verification to prevent tool hallucination in autonomous AI workflows.',
    communityId: 'comm_ai_architects',
    communityName: 'AI & Autonomous Agents',
    category: 'Research',
  },
];

export const INITIAL_COMMENTS: Record<string, Comment[]> = {
  post_agent_swarm: [
    {
      id: 'comm_1',
      postId: 'post_agent_swarm',
      author: OTHER_USERS[0], // Sarah Lin
      content: 'Remarkable latency reduction, Alex. Are you validating token log-probabilities before committing state mutations to the shared ring buffer?',
      likesCount: 42,
      isLiked: true,
      createdAt: '2026-08-05T08:00:00Z',
    },
    {
      id: 'comm_2',
      postId: 'post_agent_swarm',
      author: OTHER_USERS[1], // Marcus Vance
      content: 'The memory-mapped ring design is pristine. If you wrap the buffer with atomic sequence counters, you get zero-contention cross-process telemetry for free.',
      likesCount: 29,
      isLiked: false,
      createdAt: '2026-08-05T08:15:00Z',
    },
  ],
  post_rust_benchmark: [
    {
      id: 'comm_3',
      postId: 'post_rust_benchmark',
      author: CURRENT_USER,
      content: '12 microseconds P99 is mind-bending Marcus! Have you tested how this behaves under cache thrashing with 128 concurrent threads?',
      likesCount: 34,
      isLiked: true,
      createdAt: '2026-08-04T19:00:00Z',
    },
  ],
};

export const INITIAL_CHAT_ROOMS: ChatRoom[] = [
  {
    id: 'chat_sarah',
    type: 'direct',
    participants: [CURRENT_USER, OTHER_USERS[0]],
    unreadCount: 2,
    isPinned: true,
    isOnline: true,
    lastMessage: {
      id: 'msg_1',
      chatId: 'chat_sarah',
      senderId: OTHER_USERS[0].id,
      sender: OTHER_USERS[0],
      text: 'Alex, could we review the multi-agent consensus telemetry before tomorrow’s Stanford lab meeting?',
      reactions: [{ emoji: '⚡', count: 2, users: ['usr_current', 'usr_sarah'] }],
      status: 'delivered',
      createdAt: '2026-08-05T08:45:00Z',
    },
  },
  {
    id: 'chat_marcus',
    type: 'direct',
    participants: [CURRENT_USER, OTHER_USERS[1]],
    unreadCount: 0,
    isPinned: false,
    isOnline: true,
    lastMessage: {
      id: 'msg_2',
      chatId: 'chat_marcus',
      senderId: CURRENT_USER.id,
      sender: CURRENT_USER,
      text: 'Pushed the lock-free queue benchmarks to main. Take a look at the criterion report!',
      reactions: [{ emoji: '🔥', count: 1, users: ['usr_marcus'] }],
      status: 'seen',
      createdAt: '2026-08-04T22:10:00Z',
    },
  },
  {
    id: 'chat_swarm_team',
    type: 'group',
    name: '🧠 Core Swarm Architects',
    avatar: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=150&auto=format&fit=crop&q=80',
    participants: [CURRENT_USER, OTHER_USERS[0], OTHER_USERS[1], OTHER_USERS[2]],
    unreadCount: 4,
    isPinned: true,
    lastMessage: {
      id: 'msg_3',
      chatId: 'chat_swarm_team',
      senderId: OTHER_USERS[2].id,
      sender: OTHER_USERS[2],
      text: 'Updated the canvas visualizer component for the live agent inspection inspector. Ready for review!',
      reactions: [{ emoji: '🚀', count: 3, users: ['usr_current', 'usr_sarah', 'usr_marcus'] }],
      status: 'delivered',
      createdAt: '2026-08-05T08:50:00Z',
    },
  },
];

export const INITIAL_MESSAGES: Record<string, ChatMessage[]> = {
  chat_sarah: [
    {
      id: 'm1',
      chatId: 'chat_sarah',
      senderId: CURRENT_USER.id,
      sender: CURRENT_USER,
      text: 'Hey Sarah! Did you review the latest activation telemetry probe for the Gemini 3.6 Flash pipeline?',
      reactions: [{ emoji: '👍', count: 1, users: ['usr_sarah'] }],
      status: 'seen',
      createdAt: '2026-08-05T08:30:00Z',
    },
    {
      id: 'm2',
      chatId: 'chat_sarah',
      senderId: OTHER_USERS[0].id,
      sender: OTHER_USERS[0],
      text: 'Yes! The latent deviation scores dropped significantly when we constrained recursive sub-tasks to 4 depth levels.',
      reactions: [],
      status: 'seen',
      createdAt: '2026-08-05T08:38:00Z',
    },
    {
      id: 'm3',
      chatId: 'chat_sarah',
      senderId: OTHER_USERS[0].id,
      sender: OTHER_USERS[0],
      text: 'Alex, could we review the multi-agent consensus telemetry before tomorrow’s Stanford lab meeting?',
      reactions: [{ emoji: '⚡', count: 2, users: ['usr_current', 'usr_sarah'] }],
      status: 'delivered',
      createdAt: '2026-08-05T08:45:00Z',
    },
  ],
  chat_marcus: [
    {
      id: 'm4',
      chatId: 'chat_marcus',
      senderId: OTHER_USERS[1].id,
      sender: OTHER_USERS[1],
      text: 'Hey Alex, do you have that Rust NUMA pinning snippet handy?',
      reactions: [],
      status: 'seen',
      createdAt: '2026-08-04T21:40:00Z',
    },
    {
      id: 'm5',
      chatId: 'chat_marcus',
      senderId: CURRENT_USER.id,
      sender: CURRENT_USER,
      text: 'Pushed the lock-free queue benchmarks to main. Take a look at the criterion report!',
      reactions: [{ emoji: '🔥', count: 1, users: ['usr_marcus'] }],
      status: 'seen',
      createdAt: '2026-08-04T22:10:00Z',
    },
  ],
  chat_swarm_team: [
    {
      id: 'm6',
      chatId: 'chat_swarm_team',
      senderId: CURRENT_USER.id,
      sender: CURRENT_USER,
      text: 'Team, we hit 99.98% uptime on the cluster during today’s multi-region failover drill.',
      reactions: [{ emoji: '🎉', count: 3, users: ['usr_sarah', 'usr_marcus', 'usr_elena'] }],
      status: 'seen',
      createdAt: '2026-08-05T08:20:00Z',
    },
    {
      id: 'm7',
      chatId: 'chat_swarm_team',
      senderId: OTHER_USERS[2].id,
      sender: OTHER_USERS[2],
      text: 'Updated the canvas visualizer component for the live agent inspection inspector. Ready for review!',
      reactions: [{ emoji: '🚀', count: 3, users: ['usr_current', 'usr_sarah', 'usr_marcus'] }],
      status: 'delivered',
      createdAt: '2026-08-05T08:50:00Z',
    },
  ],
};

export const INITIAL_NOTIFICATIONS: Notification[] = [
  {
    id: 'notif_1',
    type: 'like',
    sender: OTHER_USERS[0],
    message: 'Dr. Sarah Lin liked your architecture blueprint: SynapseCore v3.2',
    read: false,
    createdAt: '5m ago',
    actionUrl: 'post_agent_swarm',
  },
  {
    id: 'notif_2',
    type: 'comment',
    sender: OTHER_USERS[1],
    message: 'Marcus Vance commented on your post: "The memory-mapped ring design is pristine..."',
    read: false,
    createdAt: '15m ago',
    actionUrl: 'post_agent_swarm',
  },
  {
    id: 'notif_3',
    type: 'achievement',
    message: '🏆 Level 18 Achieved! Unlocked "Centurion Streak" milestone (+500 XP)',
    read: false,
    createdAt: '1h ago',
  },
  {
    id: 'notif_4',
    type: 'community',
    sender: OTHER_USERS[2],
    message: 'Elena Rostova invited you to speak at the "Kinetic & Spatial UI" Stage Room',
    read: true,
    createdAt: '3h ago',
  },
  {
    id: 'notif_5',
    type: 'mention',
    sender: OTHER_USERS[0],
    message: 'Dr. Sarah Lin mentioned you in a research pre-print discussion: "@alex_chen"',
    read: true,
    createdAt: '1d ago',
    actionUrl: 'post_alignment_paper',
  },
];

export const MOCK_ANALYTICS: AnalyticsData = {
  profileViewsOverTime: [
    { date: 'Jul 30', views: 3200, uniqueVisitors: 2100 },
    { date: 'Jul 31', views: 4100, uniqueVisitors: 2800 },
    { date: 'Aug 01', views: 5400, uniqueVisitors: 3600 },
    { date: 'Aug 02', views: 4900, uniqueVisitors: 3200 },
    { date: 'Aug 03', views: 6800, uniqueVisitors: 4500 },
    { date: 'Aug 04', views: 8200, uniqueVisitors: 5900 },
    { date: 'Aug 05', views: 9800, uniqueVisitors: 7200 },
  ],
  engagementRate: 8.4,
  totalImpressions: 248000,
  followerGrowth: [
    { date: 'Jul 30', count: 13900 },
    { date: 'Jul 31', count: 14100 },
    { date: 'Aug 01', count: 14320 },
    { date: 'Aug 02', count: 14450 },
    { date: 'Aug 03', count: 14590 },
    { date: 'Aug 04', count: 14710 },
    { date: 'Aug 05', count: 14820 },
  ],
  topPosts: [
    { id: 'post_agent_swarm', title: 'SynapseCore v3.2 Multi-Agent Orchestrator', views: 28400, engagement: 9.8 },
    { id: 'post_rust_benchmark', title: 'Rust io_uring Zero-Heap Storage Engine', views: 45200, engagement: 8.6 },
    { id: 'post_kinetic_design', title: 'Mathematical Physics of Micro-interactions', views: 68000, engagement: 11.2 },
  ],
  demographics: [
    { country: 'United States', percentage: 44 },
    { country: 'Germany', percentage: 16 },
    { country: 'Japan', percentage: 14 },
    { country: 'United Kingdom', percentage: 12 },
    { country: 'Others', percentage: 14 },
  ],
  peakHours: [
    { hour: 6, activity: 22 },
    { hour: 9, activity: 78 },
    { hour: 12, activity: 92 },
    { hour: 15, activity: 98 },
    { hour: 18, activity: 84 },
    { hour: 21, activity: 65 },
  ],
  categoryBreakdown: [
    { category: 'AI & Machine Learning', count: 42, engagement: 10.4 },
    { category: 'Systems & Concurrency', count: 28, engagement: 8.9 },
    { category: 'Design Systems & UI', count: 18, engagement: 9.2 },
    { category: 'Open Source Tools', count: 32, engagement: 7.8 },
  ],
};

export const CODING_CHALLENGES: CodingChallenge[] = [
  {
    id: 'ch_1',
    title: 'Zero-Copy Token Stream Buffer',
    difficulty: 'Medium',
    description: 'Implement a circular ring buffer in TypeScript that allows lock-free pushing of streaming token probabilities with sequence wraparound.',
    starterCode: `export class TokenRingBuffer {
  private buffer: Float32Array;
  private head: number = 0;
  private tail: number = 0;

  constructor(public readonly capacity: number) {
    this.buffer = new Float32Array(capacity);
  }

  push(value: number): boolean {
    // TODO: Implement zero-copy atomic circular write
    return true;
  }

  pop(): number | null {
    // TODO: Implement zero-copy read
    return null;
  }
}`,
    expectedBehavior: 'Buffer should maintain O(1) time complexity without dynamic memory re-allocations.',
    testCases: [
      { input: 'push(0.95), push(0.82), pop()', expectedOutput: '0.95' },
      { input: 'fill to capacity and check head wraparound', expectedOutput: 'true' },
    ],
    xpReward: 350,
    tags: ['DataStructures', 'Performance', 'Memory'],
    solved: false,
  },
  {
    id: 'ch_2',
    title: 'DAG Task Topological Sorter with Cycle Detection',
    difficulty: 'Hard',
    description: 'Given a set of autonomous agent tasks with dependent parent IDs, output the valid execution order or detect cyclic deadlock.',
    starterCode: `export function resolveTaskDependencies(
  tasks: { id: string; dependencies: string[] }[]
): string[] | 'CYCLE_DETECTED' {
  // TODO: Build adjacency list and compute in-degrees
  return [];
}`,
    expectedBehavior: 'Returns topological sequence array or detects recursive cycle.',
    testCases: [
      { input: 'A->B, B->C', expectedOutput: '["C", "B", "A"]' },
      { input: 'A->B, B->A', expectedOutput: '"CYCLE_DETECTED"' },
    ],
    xpReward: 600,
    tags: ['GraphAlgorithms', 'AgenticAI', 'TopologicalSort'],
    solved: true,
  },
];

export const MENTORSHIP_LISTINGS: MentorshipListing[] = [
  {
    id: 'mentor_1',
    mentor: CURRENT_USER,
    expertise: ['AI Agent Pipelines', 'Distributed Systems', 'Staff Engineering Career', 'System Design'],
    hourlyRate: '$0 (Community Free)',
    availableSlots: ['Thu 3:00 PM PST', 'Sat 10:00 AM PST'],
    rating: 5.0,
    reviewsCount: 48,
    company: 'Nexus Labs',
    role: 'Staff AI Engineer',
  },
  {
    id: 'mentor_2',
    mentor: OTHER_USERS[0],
    expertise: ['AI Safety Research', 'PhD Applications', 'NeurIPS Paper Writing', 'Alignment Probing'],
    hourlyRate: '$0 (Community Free)',
    availableSlots: ['Wed 1:00 PM PST', 'Fri 4:00 PM PST'],
    rating: 4.98,
    reviewsCount: 62,
    company: 'Stanford SAIL',
    role: 'Director of AI Alignment',
  },
  {
    id: 'mentor_3',
    mentor: OTHER_USERS[1],
    expertise: ['Rust Production Systems', 'Database Internals', 'Seed Fundraising & Pitching'],
    hourlyRate: '$0 (Community Free)',
    availableSlots: ['Tue 11:00 AM CST'],
    rating: 4.95,
    reviewsCount: 39,
    company: 'Hyperion DB',
    role: 'Founder & CEO',
  },
];

export const JOB_REFERRALS: JobReferral[] = [
  {
    id: 'job_1',
    company: 'Anthropic',
    logo: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=100&auto=format&fit=crop&q=80',
    role: 'Staff Systems Engineer, Distributed Training',
    location: 'San Francisco, CA (Hybrid / Remote)',
    type: 'Full-time',
    salary: '$320,000 - $480,000 + Equity',
    postedBy: OTHER_USERS[0],
    skills: ['PyTorch', 'C++', 'CUDA', 'InfiniBand', 'NCCL'],
    applicantsCount: 38,
  },
  {
    id: 'job_2',
    company: 'Linear',
    logo: 'https://images.unsplash.com/photo-1550684848-fac1c5b4e853?w=100&auto=format&fit=crop&q=80',
    role: 'Senior Product Engineer, Client Performance',
    location: 'Remote (Global)',
    type: 'Full-time',
    salary: '$220,000 - $310,000 + Equity',
    postedBy: OTHER_USERS[2],
    skills: ['TypeScript', 'React', 'WebAssembly', 'SQLite', 'CRDTs'],
    applicantsCount: 84,
  },
  {
    id: 'job_3',
    company: 'Hyperion DB',
    logo: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=100&auto=format&fit=crop&q=80',
    role: 'Core Database Architect (Rust & io_uring)',
    location: 'Austin, TX / Remote',
    type: 'Full-time',
    salary: '$240,000 - $350,000 + 1.5% Equity',
    postedBy: OTHER_USERS[1],
    skills: ['Rust', 'LSM-Trees', 'Distributed Systems', 'Linux Kernel'],
    applicantsCount: 29,
  },
];

export const ADMIN_REPORTS: AdminReport[] = [
  {
    id: 'rep_1',
    targetType: 'post',
    targetId: 'post_spam_test',
    targetContent: 'Check out this external crypto trading bot guaranteed 500% APY!',
    reportedBy: OTHER_USERS[1],
    reason: 'Spam / Financial Scam',
    aiToxicityScore: 0.88,
    status: 'pending',
    createdAt: '2026-08-05T06:20:00Z',
  },
  {
    id: 'rep_2',
    targetType: 'comment',
    targetId: 'comm_toxic_1',
    targetContent: 'You have no idea what you are talking about, this whole architecture is garbage.',
    reportedBy: OTHER_USERS[0],
    reason: 'Uncivil Harassment',
    aiToxicityScore: 0.74,
    status: 'reviewed',
    createdAt: '2026-08-04T16:40:00Z',
  },
];
