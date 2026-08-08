import React, { useState } from 'react';
import {
  Heart,
  MessageSquare,
  Share2,
  Bookmark,
  Sparkles,
  Copy,
  Check,
  CheckCircle2,
  MoreHorizontal,
  Send,
  Radio,
  Eye,
  Trash2,
  CornerDownRight,
  Headphones,
  Volume2,
} from 'lucide-react';
import { Post, Comment } from '../../types';
import { useApp } from '../../context/AppContext';
import { useAuth } from '../../context/AuthContext';
import { VoicePlayer } from './VoicePlayer';

interface PostCardProps {
  post: Post;
}

export const PostCard: React.FC<PostCardProps> = ({ post }) => {
  const { currentUser } = useAuth();
  const {
    comments,
    toggleLikePost,
    toggleBookmarkPost,
    votePoll,
    deletePost,
    addComment,
    toggleLikeComment,
    showToast,
    setSelectedCommunityId,
    setActiveTab,
  } = useApp();

  const [commentsOpen, setCommentsOpen] = useState<boolean>(false);
  const [commentText, setCommentText] = useState<string>('');
  const [copiedCode, setCopiedCode] = useState<boolean>(false);
  const [showAiSummary, setShowAiSummary] = useState<boolean>(false);
  const [showVoicePlayer, setShowVoicePlayer] = useState<boolean>(Boolean(post.voiceNote));
  const [aiSuggestions, setAiSuggestions] = useState<string[]>([]);
  const [loadingSuggestions, setLoadingSuggestions] = useState<boolean>(false);
  const [moreMenuOpen, setMoreMenuOpen] = useState<boolean>(false);

  const postComments = comments[post.id] || [];

  const handleCopyCode = () => {
    if (post.codeSnippet) {
      navigator.clipboard.writeText(post.codeSnippet.code);
      setCopiedCode(true);
      showToast('Code snippet copied to clipboard', 'info');
      setTimeout(() => setCopiedCode(false), 2000);
    }
  };

  const handleShare = () => {
    navigator.clipboard.writeText(`${window.location.origin}/#${post.id}`);
    showToast('Post permalink copied to clipboard', 'success');
  };

  const handleFetchCommentSuggestions = async () => {
    setLoadingSuggestions(true);
    try {
      const res = await fetch('/api/gemini/comment-suggest', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ postContent: post.content }),
      });
      const data = await res.json();
      setAiSuggestions(data.suggestions || []);
    } catch (err) {
      setAiSuggestions([
        'Brilliant architectural breakdown!',
        'How does this perform under heavy concurrency?',
        'Would love to see the benchmark repo.',
      ]);
    } finally {
      setLoadingSuggestions(false);
    }
  };

  const handleSubmitComment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!commentText.trim()) return;
    addComment(post.id, commentText);
    setCommentText('');
  };

  const formatTime = (isoString: string) => {
    try {
      const date = new Date(isoString);
      const diff = Math.floor((Date.now() - date.getTime()) / 1000);
      if (diff < 60) return 'just now';
      if (diff < 3600) return `${Math.floor(diff / 60)}m ago`;
      if (diff < 86400) return `${Math.floor(diff / 3600)}h ago`;
      return `${Math.floor(diff / 86400)}d ago`;
    } catch {
      return 'recent';
    }
  };

  return (
    <article className="glass-card rounded-2xl p-4 sm:p-5 border border-white/5 hover:border-white/10 transition-all duration-200 shadow-xl space-y-3.5">
      {/* Header: Author Info & Meta */}
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="relative">
            <img
              src={post.author.avatar}
              alt={post.author.name}
              className="w-10 h-10 rounded-xl object-cover ring-1 ring-white/10"
            />
            {post.author.isVerified && (
              <span className="absolute -bottom-1 -right-1 w-4 h-4 rounded-full bg-indigo-600 border border-zinc-950 flex items-center justify-center">
                <Check className="w-2.5 h-2.5 text-white" />
              </span>
            )}
          </div>

          <div className="flex flex-col">
            <div className="flex items-center gap-1.5 flex-wrap">
              <span className="font-semibold text-white text-sm hover:underline cursor-pointer">
                {post.author.name}
              </span>
              <span className="text-zinc-400 text-xs font-mono">@{post.author.username}</span>
              <span className="text-[10px] px-1.5 py-0.5 rounded bg-zinc-800 text-zinc-300 font-mono border border-zinc-700">
                Rep: {post.author.reputationScore}
              </span>
            </div>
            <div className="flex items-center gap-2 text-[11px] text-zinc-400">
              <span className="truncate max-w-[200px] sm:max-w-xs">{post.author.title}</span>
              <span>•</span>
              <span>{formatTime(post.createdAt)}</span>
              {post.communityName && (
                <>
                  <span>•</span>
                  <button
                    onClick={() => {
                      if (post.communityId) setSelectedCommunityId(post.communityId);
                      setActiveTab('communities');
                    }}
                    className="text-indigo-400 hover:text-indigo-300 font-medium cursor-pointer truncate max-w-[140px]"
                  >
                    h/{post.communityName}
                  </button>
                </>
              )}
            </div>
          </div>
        </div>

        {/* Top Right: Sentiment / AI Tag & More Menu */}
        <div className="relative flex items-center gap-2">
          {post.sentiment && (
            <span
              className={`hidden sm:inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-mono uppercase tracking-wider ${
                post.sentiment === 'innovative'
                  ? 'bg-cyan-500/10 text-cyan-300 border border-cyan-500/30'
                  : 'bg-indigo-500/10 text-indigo-300 border border-indigo-500/30'
              }`}
            >
              <Sparkles className="w-2.5 h-2.5" />
              {post.sentiment}
            </span>
          )}

          <div className="relative">
            <button
              onClick={() => setMoreMenuOpen(!moreMenuOpen)}
              className="p-1 rounded-lg text-zinc-400 hover:text-white hover:bg-zinc-800 transition-colors cursor-pointer"
            >
              <MoreHorizontal className="w-4 h-4" />
            </button>
            {moreMenuOpen && (
              <div className="absolute right-0 mt-1 w-40 rounded-xl glass-dropdown shadow-xl p-1 z-20 animate-in fade-in duration-100 text-xs">
                <button
                  onClick={() => {
                    handleShare();
                    setMoreMenuOpen(false);
                  }}
                  className="w-full flex items-center gap-2 px-2.5 py-1.5 rounded-lg text-zinc-300 hover:bg-zinc-800 text-left cursor-pointer"
                >
                  <Share2 className="w-3.5 h-3.5" /> Share Post
                </button>
                {(currentUser.id === post.author.id || currentUser.role === 'admin') && (
                  <button
                    onClick={() => {
                      deletePost(post.id);
                      setMoreMenuOpen(false);
                    }}
                    className="w-full flex items-center gap-2 px-2.5 py-1.5 rounded-lg text-rose-400 hover:bg-rose-950/40 text-left cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" /> Delete Post
                  </button>
                )}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Post Text Content with Markdown Formatting */}
      <div className="text-zinc-200 text-xs sm:text-sm leading-relaxed whitespace-pre-line break-words space-y-2">
        {post.content.split('\n\n').map((paragraph, idx) => (
          <p key={idx}>{paragraph}</p>
        ))}
      </div>

      {/* Hashtags & Mentions */}
      {post.hashtags.length > 0 && (
        <div className="flex flex-wrap gap-1.5 pt-1">
          {post.hashtags.map(tag => (
            <span
              key={tag}
              className="text-[11px] font-mono text-indigo-400 hover:text-indigo-300 cursor-pointer bg-indigo-500/10 px-2 py-0.5 rounded-md border border-indigo-500/20"
            >
              #{tag}
            </span>
          ))}
        </div>
      )}

      {/* AI Summary Expandable Box */}
      {post.aiSummary && (
        <div className="pt-1">
          <button
            onClick={() => setShowAiSummary(!showAiSummary)}
            className="flex items-center gap-1.5 text-[11px] font-medium text-indigo-400 hover:text-indigo-300 cursor-pointer"
          >
            <Sparkles className="w-3.5 h-3.5 text-indigo-400" />
            <span>{showAiSummary ? 'Hide AI Summary' : 'Read AI Executive Summary'}</span>
          </button>
          {showAiSummary && (
            <div className="mt-2 p-3 rounded-xl bg-indigo-950/30 border border-indigo-500/20 text-xs text-indigo-200 animate-in fade-in duration-150">
              <span className="font-semibold text-indigo-300">Executive Summary: </span>
              {post.aiSummary}
            </div>
          )}
        </div>
      )}

      {/* Code Snippet Block with Copy */}
      {post.codeSnippet && (
        <div className="rounded-xl bg-zinc-950/90 border border-zinc-800 overflow-hidden font-mono text-xs shadow-inner">
          <div className="flex items-center justify-between px-3.5 py-2 bg-zinc-900/90 border-b border-zinc-800 text-[11px] text-zinc-400">
            <span className="font-semibold text-zinc-300">{post.codeSnippet.title || post.codeSnippet.language}</span>
            <button
              onClick={handleCopyCode}
              className="flex items-center gap-1 px-2 py-0.5 rounded bg-zinc-800 hover:bg-zinc-700 text-zinc-300 hover:text-white transition-colors cursor-pointer"
            >
              {copiedCode ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
              <span>{copiedCode ? 'Copied' : 'Copy'}</span>
            </button>
          </div>
          <pre className="p-3.5 overflow-x-auto text-zinc-300 text-[11px] leading-relaxed">
            <code>{post.codeSnippet.code}</code>
          </pre>
        </div>
      )}

      {/* Voice Note & Speech Player */}
      {(post.voiceNote || showVoicePlayer) && (
        <VoicePlayer
          voiceNote={
            post.voiceNote || {
              audioUrl: `audio_${post.id}`,
              duration: Math.max(15, Math.min(45, Math.ceil(post.content.length / 25))),
              waveform: [20, 45, 65, 85, 95, 75, 50, 70, 90, 80, 60, 40, 65, 85, 95, 70, 50, 30, 60, 80, 50],
              transcript: post.content,
              speakerName: post.author.name,
              speakerVoice: post.author.name.toLowerCase().includes('sarah')
                ? 'sarah'
                : post.author.name.toLowerCase().includes('marcus')
                ? 'marcus'
                : post.author.name.toLowerCase().includes('elena')
                ? 'elena'
                : 'alex',
            }
          }
          textToSpeak={post.content}
          authorName={post.author.name}
        />
      )}

      {/* Interactive Poll */}
      {post.poll && (
        <div className="p-4 rounded-xl bg-zinc-900/60 border border-zinc-800/80 space-y-2.5 my-2">
          <div className="flex items-center justify-between text-xs">
            <span className="font-semibold text-white">{post.poll.question}</span>
            <span className="text-[10px] text-zinc-400 font-mono">{post.poll.totalVotes} votes</span>
          </div>

          <div className="space-y-2">
            {post.poll.options.map(option => {
              const percentage = post.poll!.totalVotes > 0 ? Math.round((option.votes / post.poll!.totalVotes) * 100) : 0;
              const isUserVoted = post.poll!.userVotedOptionId === option.id;
              return (
                <button
                  key={option.id}
                  onClick={() => votePoll(post.id, option.id)}
                  disabled={Boolean(post.poll!.userVotedOptionId)}
                  className={`relative w-full text-left p-2.5 rounded-xl border transition-all overflow-hidden cursor-pointer ${
                    isUserVoted
                      ? 'border-indigo-500 bg-indigo-950/30'
                      : 'border-zinc-800 bg-zinc-900/80 hover:border-zinc-700'
                  }`}
                >
                  {/* Progress Fill Bar */}
                  {post.poll!.userVotedOptionId && (
                    <div
                      className={`absolute top-0 bottom-0 left-0 transition-all duration-500 ${
                        isUserVoted ? 'bg-indigo-600/30' : 'bg-zinc-800/40'
                      }`}
                      style={{ width: `${percentage}%` }}
                    />
                  )}
                  <div className="relative flex items-center justify-between text-xs">
                    <span className="font-medium text-zinc-200 flex items-center gap-2">
                      {isUserVoted && <CheckCircle2 className="w-3.5 h-3.5 text-indigo-400" />}
                      {option.text}
                    </span>
                    {post.poll!.userVotedOptionId && (
                      <span className="font-mono text-xs font-semibold text-indigo-300">{percentage}%</span>
                    )}
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Media Images */}
      {post.mediaUrls && post.mediaUrls.length > 0 && post.mediaUrls[0] && (
        <div className="rounded-xl overflow-hidden border border-white/5 shadow-md">
          <img
            src={post.mediaUrls[0]}
            alt="Post media"
            className="w-full max-h-96 object-cover hover:scale-[1.01] transition-transform duration-300"
          />
        </div>
      )}

      {/* Bottom Actions Bar */}
      <div className="pt-2 flex items-center justify-between border-t border-white/5 text-xs text-zinc-400">
        {/* Like */}
        <button
          onClick={() => toggleLikePost(post.id)}
          className={`flex items-center gap-1.5 px-2.5 py-1 rounded-lg transition-colors cursor-pointer ${
            post.isLiked ? 'text-rose-400 bg-rose-500/10' : 'hover:text-rose-300 hover:bg-zinc-800/50'
          }`}
        >
          <Heart className={`w-4 h-4 ${post.isLiked ? 'fill-rose-400' : ''}`} />
          <span className="font-mono">{post.likesCount}</span>
        </button>

        {/* Comment */}
        <button
          onClick={() => setCommentsOpen(!commentsOpen)}
          className={`flex items-center gap-1.5 px-2.5 py-1 rounded-lg transition-colors cursor-pointer ${
            commentsOpen ? 'text-indigo-300 bg-indigo-500/10' : 'hover:text-indigo-300 hover:bg-zinc-800/50'
          }`}
        >
          <MessageSquare className="w-4 h-4" />
          <span className="font-mono">{postComments.length || post.commentsCount}</span>
        </button>

        {/* Share */}
        <button
          onClick={handleShare}
          className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg hover:text-emerald-300 hover:bg-zinc-800/50 transition-colors cursor-pointer"
        >
          <Share2 className="w-4 h-4" />
          <span className="font-mono">{post.sharesCount}</span>
        </button>

        {/* Bookmark */}
        <button
          onClick={() => toggleBookmarkPost(post.id)}
          className={`flex items-center gap-1.5 px-2.5 py-1 rounded-lg transition-colors cursor-pointer ${
            post.isBookmarked ? 'text-amber-400 bg-amber-500/10' : 'hover:text-amber-300 hover:bg-zinc-800/50'
          }`}
        >
          <Bookmark className={`w-4 h-4 ${post.isBookmarked ? 'fill-amber-400' : ''}`} />
        </button>

        {/* Listen Voice Audio */}
        <button
          onClick={() => {
            setShowVoicePlayer(!showVoicePlayer);
            showToast(showVoicePlayer ? 'Voice audio player hidden' : 'Voice player ready - click Play to listen', 'info');
          }}
          className={`flex items-center gap-1.5 px-2.5 py-1 rounded-lg transition-colors cursor-pointer ${
            showVoicePlayer ? 'text-indigo-400 bg-indigo-500/10 border border-indigo-500/20' : 'hover:text-indigo-300 hover:bg-zinc-800/50'
          }`}
          title="Listen with Voice Engine"
        >
          <Headphones className="w-4 h-4" />
          <span className="font-mono text-[11px] hidden sm:inline">{showVoicePlayer ? 'Voice On' : 'Listen'}</span>
        </button>

        {/* Views */}
        <div className="flex items-center gap-1 text-[11px] text-zinc-500 font-mono">
          <Eye className="w-3.5 h-3.5" />
          <span>{post.viewsCount.toLocaleString()}</span>
        </div>
      </div>

      {/* Expandable Threaded Comments */}
      {commentsOpen && (
        <div className="pt-3 border-t border-white/5 space-y-3 animate-in fade-in duration-150">
          {/* AI Comment Suggestion Pills */}
          <div className="space-y-1.5">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-semibold text-zinc-400 flex items-center gap-1">
                <Sparkles className="w-3 h-3 text-indigo-400" />
                AI Smart Replies
              </span>
              {aiSuggestions.length === 0 && (
                <button
                  onClick={handleFetchCommentSuggestions}
                  disabled={loadingSuggestions}
                  className="text-[10px] text-indigo-400 hover:text-indigo-300 cursor-pointer font-mono"
                >
                  {loadingSuggestions ? 'Generating...' : 'Generate with Gemini'}
                </button>
              )}
            </div>

            {aiSuggestions.length > 0 && (
              <div className="flex flex-wrap gap-1.5">
                {aiSuggestions.map((sug, i) => (
                  <button
                    key={i}
                    onClick={() => {
                      setCommentText(sug);
                    }}
                    className="text-[11px] px-2.5 py-1 rounded-lg bg-indigo-950/40 hover:bg-indigo-900/60 text-indigo-300 border border-indigo-500/30 text-left transition-colors cursor-pointer"
                  >
                    "{sug}"
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Comment Form */}
          <form onSubmit={handleSubmitComment} className="flex items-center gap-2">
            <img src={currentUser.avatar} alt={currentUser.name} className="w-7 h-7 rounded-lg object-cover" />
            <input
              type="text"
              value={commentText}
              onChange={e => setCommentText(e.target.value)}
              placeholder="Write a technical peer-review or insight..."
              className="flex-1 h-9 px-3 rounded-xl bg-zinc-900 border border-zinc-800 focus:border-indigo-500 text-xs text-white placeholder-zinc-500 focus:outline-none"
            />
            <button
              type="submit"
              disabled={!commentText.trim()}
              className="w-9 h-9 rounded-xl bg-indigo-600 disabled:opacity-40 text-white flex items-center justify-center hover:bg-indigo-500 transition-colors cursor-pointer"
            >
              <Send className="w-3.5 h-3.5" />
            </button>
          </form>

          {/* Comments List */}
          <div className="space-y-2 pt-1">
            {postComments.map(comment => (
              <div key={comment.id} className="flex items-start gap-2.5 p-2.5 rounded-xl bg-zinc-900/40 border border-white/5 text-xs">
                <img src={comment.author.avatar} alt={comment.author.name} className="w-6 h-6 rounded-md object-cover mt-0.5" />
                <div className="flex-1 space-y-1">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1.5">
                      <span className="font-semibold text-white">{comment.author.name}</span>
                      <span className="text-[10px] text-zinc-500 font-mono">@{comment.author.username}</span>
                    </div>
                    <span className="text-[10px] text-zinc-500">{formatTime(comment.createdAt)}</span>
                  </div>
                  <p className="text-zinc-300 text-xs leading-relaxed">{comment.content}</p>
                  <div className="flex items-center gap-3 pt-1 text-[10px] text-zinc-500">
                    <button
                      onClick={() => toggleLikeComment(post.id, comment.id)}
                      className={`flex items-center gap-1 hover:text-rose-300 cursor-pointer ${
                        comment.isLiked ? 'text-rose-400 font-semibold' : ''
                      }`}
                    >
                      <Heart className="w-3 h-3" />
                      <span>{comment.likesCount}</span>
                    </button>
                    <button
                      onClick={() => setCommentText(`@${comment.author.username} `)}
                      className="hover:text-indigo-300 flex items-center gap-1 cursor-pointer"
                    >
                      <CornerDownRight className="w-3 h-3" /> Reply
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </article>
  );
};
