import React, { useState, useRef, useEffect } from 'react';
import {
  Search,
  Phone,
  Video,
  Send,
  Code,
  Sparkles,
  Check,
  CheckCheck,
  X,
  Bot,
  Zap,
  Radio,
  Flame,
  ThumbsUp,
  Heart,
  Smile,
  Volume2,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { useAuth } from '../../context/AuthContext';
import { ChatMessage, User } from '../../types';
import { voiceEngine } from '../../utils/voiceService';

export const ChatView: React.FC = () => {
  const { currentUser } = useAuth();
  const {
    chatRooms,
    activeChatId,
    setActiveChatId,
    messages,
    sendMessage,
    addMessageReaction,
    startCallWithUser,
    typingUsers,
    setTypingStatus,
    simulatePeerTyping,
    showToast,
  } = useApp();

  const [inputText, setInputText] = useState<string>('');
  const [showCodeInput, setShowCodeInput] = useState<boolean>(false);
  const [codeLanguage, setCodeLanguage] = useState<string>('typescript');
  const [codeText, setCodeText] = useState<string>('');
  const [searchFilter, setSearchFilter] = useState<string>('');
  const [showReactionPickerForMsg, setShowReactionPickerForMsg] = useState<string | null>(null);

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const typingTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  const activeRoom = (chatRooms && chatRooms.find(r => r.id === activeChatId)) || (chatRooms && chatRooms[0]) || null;
  const peerUser = activeRoom?.participants?.find(p => p && p.id !== currentUser?.id) || activeRoom?.participants?.[0];
  const currentMessages = (activeRoom && messages[activeRoom.id]) || [];
  const currentRoomTypingUsers = (activeRoom && (typingUsers[activeRoom.id] || []).filter(u => u && u.id !== currentUser?.id)) || [];

  // Scroll on new message or typing state change
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [currentMessages.length, currentRoomTypingUsers.length]);

  // Handle local user typing with debounce
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setInputText(val);

    if (activeRoom && val.trim().length > 0) {
      setTypingStatus(activeRoom.id, true);
      if (typingTimeoutRef.current) clearTimeout(typingTimeoutRef.current);
      typingTimeoutRef.current = setTimeout(() => {
        if (activeRoom) setTypingStatus(activeRoom.id, false);
      }, 2000);
    } else if (activeRoom) {
      setTypingStatus(activeRoom.id, false);
      if (typingTimeoutRef.current) clearTimeout(typingTimeoutRef.current);
    }
  };

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeRoom) return;
    if (!inputText.trim() && !codeText.trim()) return;

    if (typingTimeoutRef.current) clearTimeout(typingTimeoutRef.current);
    setTypingStatus(activeRoom.id, false);

    sendMessage(
      activeRoom.id,
      inputText || (codeText ? 'Shared code snippet:' : ''),
      showCodeInput && codeText ? { language: codeLanguage, code: codeText } : undefined
    );

    setInputText('');
    setCodeText('');
    setShowCodeInput(false);
  };

  const filteredRooms = (chatRooms || []).filter(r =>
    r && (r.name || (r.participants ? r.participants.map(p => p?.name || '').join(' ') : '')).toLowerCase().includes(searchFilter.toLowerCase())
  );

  const triggerSimulatedTyping = () => {
    if (!activeRoom) return;
    simulatePeerTyping(activeRoom.id, peerUser, 3000);
    showToast(`Triggered typing simulation for @${peerUser?.username || 'peer'}`, 'info');
  };

  return (
    <div className="w-full max-w-7xl mx-auto h-[calc(100vh-4rem)] p-3 sm:p-6 grid grid-cols-1 md:grid-cols-12 gap-4">
      {/* Left Column: Rooms & Contacts List (4 cols) */}
      <div className="md:col-span-4 glass-panel rounded-2xl border border-white/5 flex flex-col overflow-hidden shadow-xl">
        {/* Search & Header */}
        <div className="p-3.5 border-b border-white/5 space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="font-bold text-white text-sm tracking-tight">Direct Sync & Hubs</h2>
            <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-indigo-500/20 text-indigo-300 flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              Live Socket
            </span>
          </div>

          <div className="relative">
            <Search className="w-3.5 h-3.5 text-zinc-400 absolute left-3 top-2.5 pointer-events-none" />
            <input
              type="text"
              value={searchFilter}
              onChange={e => setSearchFilter(e.target.value)}
              placeholder="Filter channels & engineers..."
              className="w-full h-8 pl-8 pr-3 rounded-xl bg-zinc-900 border border-zinc-800 text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-indigo-500"
            />
          </div>
        </div>

        {/* Room List */}
        <div className="flex-1 overflow-y-auto p-2 space-y-1">
          {filteredRooms.map(room => {
            const peer = room.participants?.find(p => p && p.id !== currentUser?.id) || room.participants?.[0];
            const isActive = activeRoom && room.id === activeRoom.id;
            const roomTyping = (typingUsers[room.id] || []).filter(u => u && u.id !== currentUser?.id);
            const isPeerTyping = roomTyping.length > 0;
            const lastMsg = room.lastMessage;

            return (
              <button
                key={room.id}
                onClick={() => setActiveChatId(room.id)}
                className={`w-full flex items-center gap-3 p-2.5 rounded-xl transition-all cursor-pointer text-left ${
                  isActive
                    ? 'bg-indigo-600/20 text-indigo-200 border border-indigo-500/30'
                    : 'hover:bg-zinc-800/40 text-zinc-400 border border-transparent'
                }`}
              >
                <div className="relative flex-shrink-0">
                  <img
                    src={room.avatar || peer?.avatar}
                    alt={room.name || peer?.name}
                    className="w-10 h-10 rounded-xl object-cover ring-1 ring-white/10"
                  />
                  {peer?.isOnline && (
                    <span className="absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full bg-emerald-500 ring-2 ring-zinc-950" />
                  )}
                </div>

                <div className="flex-1 truncate">
                  <div className="flex items-center justify-between">
                    <span className="font-semibold text-white text-xs truncate">
                      {room.name || peer?.name}
                    </span>
                    <span className="text-[10px] text-zinc-500 font-mono">
                      {isPeerTyping ? (
                        <span className="text-indigo-400 font-bold animate-pulse">typing</span>
                      ) : lastMsg?.createdAt ? (
                        new Date(lastMsg.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
                      ) : (
                        ''
                      )}
                    </span>
                  </div>

                  {/* Typing Indicator in Sidebar */}
                  {isPeerTyping ? (
                    <div className="flex items-center gap-1.5 mt-0.5 text-[11px] text-indigo-300 font-mono">
                      <div className="flex items-center gap-0.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-indigo-400 typing-dot-1" />
                        <span className="w-1.5 h-1.5 rounded-full bg-indigo-400 typing-dot-2" />
                        <span className="w-1.5 h-1.5 rounded-full bg-indigo-400 typing-dot-3" />
                      </div>
                      <span className="italic truncate">
                        {roomTyping.length === 1
                          ? `${(roomTyping[0]?.name || 'Peer').split(' ')[0]} is typing...`
                          : `${roomTyping.length} people are typing...`}
                      </span>
                    </div>
                  ) : (
                    <p className="text-[11px] text-zinc-400 truncate mt-0.5">
                      {lastMsg?.text || (lastMsg?.codeSnippet ? 'Shared code snippet' : 'No messages yet')}
                    </p>
                  )}
                </div>

                {room.unreadCount && !isPeerTyping ? (
                  <span className="px-1.5 py-0.5 rounded-full bg-indigo-600 text-white text-[10px] font-mono font-bold">
                    {room.unreadCount}
                  </span>
                ) : null}
              </button>
            );
          })}
        </div>
      </div>

      {/* Right Column: Active Chat Stream (8 cols) */}
      <div className="md:col-span-8 glass-panel rounded-2xl border border-white/5 flex flex-col overflow-hidden shadow-xl">
        {/* Active Chat Header */}
        <div className="px-5 py-3.5 border-b border-white/5 bg-zinc-900/40 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="relative">
              <img
                src={activeRoom?.avatar || peerUser?.avatar}
                alt={activeRoom?.name || peerUser?.name}
                className="w-9 h-9 rounded-xl object-cover ring-1 ring-white/10"
              />
              {peerUser?.isOnline && (
                <span className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-emerald-500 ring-2 ring-zinc-950" />
              )}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-bold text-white text-xs">
                  {activeRoom?.name || peerUser?.name || 'Direct Sync'}
                </span>

                {/* Header Real-Time Typing Badge */}
                {currentRoomTypingUsers.length > 0 ? (
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 flex items-center gap-1.5 animate-pulse">
                    <span className="w-1.5 h-1.5 rounded-full bg-indigo-400 animate-ping" />
                    <span>
                      {currentRoomTypingUsers.length === 1
                        ? `${currentRoomTypingUsers[0]?.name || 'Peer'} is typing...`
                        : `${currentRoomTypingUsers.map(u => (u?.name || 'Peer').split(' ')[0]).join(', ')} are typing...`}
                    </span>
                  </span>
                ) : (
                  <span className="text-[10px] font-mono px-1.5 py-0.2 rounded bg-zinc-800 text-zinc-400">
                    {peerUser?.isOnline ? 'Online • 14ms' : 'Offline'}
                  </span>
                )}
              </div>
              <p className="text-[10px] text-zinc-400 truncate max-w-[280px] sm:max-w-none">
                {peerUser?.title || 'Distributed Systems & AI Guild'}
              </p>
            </div>
          </div>

          {/* Action Buttons & Simulation Helper */}
          <div className="flex items-center gap-2">
            <button
              onClick={triggerSimulatedTyping}
              className="hidden sm:flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-zinc-800/80 hover:bg-zinc-700 text-zinc-300 hover:text-white text-xs border border-white/5 transition-all cursor-pointer"
              title="Test peer typing animation"
            >
              <Sparkles className="w-3 h-3 text-indigo-400" />
              <span className="text-[11px]">Simulate Typing</span>
            </button>

            <button
              onClick={() => activeRoom && startCallWithUser(activeRoom.id)}
              className="p-2 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-zinc-300 hover:text-white transition-colors cursor-pointer"
              title="Start Voice Sync"
            >
              <Phone className="w-4 h-4" />
            </button>
            <button
              onClick={() => activeRoom && startCallWithUser(activeRoom.id)}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-gradient-to-r from-indigo-600 to-indigo-500 hover:from-indigo-500 hover:to-indigo-400 text-white text-xs font-semibold shadow-md shadow-indigo-600/30 transition-all cursor-pointer"
            >
              <Video className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Screen Sync</span>
            </button>
          </div>
        </div>

        {/* Messages Stream */}
        <div className="flex-1 overflow-y-auto p-4 space-y-3.5 text-xs">
          {currentMessages.map((msg: ChatMessage) => {
            const isMe = msg.senderId === currentUser.id;
            return (
              <div
                key={msg.id}
                className={`group relative flex items-start gap-2.5 max-w-[85%] ${
                  isMe ? 'ml-auto flex-row-reverse' : 'mr-auto'
                }`}
              >
                {!isMe && (
                  <img
                    src={msg.sender?.avatar}
                    alt={msg.sender?.name}
                    className="w-7 h-7 rounded-lg object-cover flex-shrink-0 mt-1 ring-1 ring-white/10"
                  />
                )}

                <div className="space-y-1 relative">
                  <div
                    className={`p-3 rounded-2xl relative ${
                      isMe
                        ? 'bg-indigo-600 text-white rounded-tr-none shadow-md shadow-indigo-600/20'
                        : 'bg-zinc-900/90 text-zinc-200 border border-zinc-800 rounded-tl-none'
                    }`}
                  >
                    {!isMe && (
                      <p className="text-[10px] font-semibold text-zinc-400 mb-1 flex items-center justify-between gap-2">
                        <span>{msg.sender?.name}</span>
                        {msg.sender?.role && (
                          <span className="text-[9px] font-mono px-1 py-0.2 rounded bg-zinc-800 text-zinc-400 uppercase">
                            {msg.sender.role}
                          </span>
                        )}
                      </p>
                    )}
                    <p className="leading-relaxed whitespace-pre-line break-words text-xs">{msg.text}</p>

                    {/* Embedded Code Snippet */}
                    {msg.codeSnippet && (
                      <div className="mt-2 rounded-lg bg-zinc-950 p-2.5 font-mono text-[11px] text-emerald-300 border border-zinc-800 overflow-x-auto">
                        <div className="text-[10px] text-zinc-500 uppercase pb-1 border-b border-zinc-800 mb-1 flex justify-between">
                          <span>{msg.codeSnippet.language}</span>
                          <span className="text-zinc-600">Executable AST</span>
                        </div>
                        <code>{msg.codeSnippet.code}</code>
                      </div>
                    )}

                    {/* Reactions Bar */}
                    {msg.reactions && msg.reactions.length > 0 && (
                      <div className="flex flex-wrap gap-1 mt-2 pt-1.5 border-t border-white/5">
                        {msg.reactions.map((r, i) => {
                          const hasReacted = r.users.includes(currentUser.id);
                          return (
                            <button
                              key={i}
                              onClick={() => activeRoom && addMessageReaction(activeRoom.id, msg.id, r.emoji)}
                              className={`px-1.5 py-0.5 rounded-md text-[11px] font-mono flex items-center gap-1 transition-colors cursor-pointer ${
                                hasReacted
                                  ? 'bg-indigo-500/30 text-indigo-200 border border-indigo-500/40'
                                  : 'bg-zinc-950/60 text-zinc-400 border border-white/5 hover:bg-zinc-800'
                              }`}
                            >
                              <span>{r.emoji}</span>
                              <span className="text-[10px] font-bold">{r.count}</span>
                            </button>
                          );
                        })}
                      </div>
                    )}
                  </div>

                  {/* Timestamp & Status */}
                  <div
                    className={`flex items-center gap-1.5 text-[10px] text-zinc-500 font-mono ${
                      isMe ? 'justify-end' : 'justify-start'
                    }`}
                  >
                    <span>
                      {new Date(msg.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </span>
                    {isMe && (
                      msg.status === 'seen' ? (
                        <CheckCheck className="w-3 h-3 text-cyan-400" />
                      ) : (
                        <Check className="w-3 h-3" />
                      )
                    )}

                    {/* Quick Reaction Trigger & Voice Readout */}
                    <div className="opacity-0 group-hover:opacity-100 transition-opacity flex items-center gap-1.5 ml-1">
                      <button
                        onClick={() => {
                          const persona = msg.sender?.name?.toLowerCase().includes('sarah')
                            ? 'sarah'
                            : msg.sender?.name?.toLowerCase().includes('marcus')
                            ? 'marcus'
                            : msg.sender?.name?.toLowerCase().includes('elena')
                            ? 'elena'
                            : 'alex';
                          voiceEngine.speak({
                            text: msg.text,
                            voicePersonaId: persona,
                          });
                          showToast(`Playing voice message from ${msg.sender?.name || 'peer'}`, 'info');
                        }}
                        className="p-0.5 rounded hover:bg-zinc-800 text-zinc-400 hover:text-indigo-300 transition-colors cursor-pointer"
                        title="Listen to message in voice"
                      >
                        <Volume2 className="w-3.5 h-3.5" />
                      </button>

                      {['👍', '⚡', '🔥', '💡'].map(emoji => (
                        <button
                          key={emoji}
                          onClick={() => activeRoom && addMessageReaction(activeRoom.id, msg.id, emoji)}
                          className="hover:scale-125 transition-transform text-xs cursor-pointer"
                        >
                          {emoji}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}

          {/* Real-time Typing Indicator in Chat Stream */}
          {currentRoomTypingUsers.map((typingUser: User) => (
            <div
              key={`typing_${typingUser.id}`}
              className="flex items-start gap-2.5 max-w-[80%] mr-auto animate-in fade-in slide-in-from-bottom-2 duration-200"
            >
              <div className="relative flex-shrink-0 mt-1">
                <img
                  src={typingUser.avatar}
                  alt={typingUser.name}
                  className="w-7 h-7 rounded-lg object-cover ring-1 ring-indigo-500/30 shadow-md"
                />
                <span className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-emerald-500 ring-2 ring-zinc-950" />
              </div>

              <div className="space-y-1">
                <div className="bg-zinc-900/90 border border-indigo-500/30 text-zinc-200 rounded-2xl rounded-tl-none p-3.5 shadow-lg shadow-indigo-950/20">
                  <div className="flex items-center gap-2 mb-1.5">
                    <span className="text-[11px] font-semibold text-white">{typingUser.name}</span>
                    <span className="text-[9px] font-mono px-1.5 py-0.2 rounded bg-indigo-500/20 text-indigo-300 uppercase">
                      typing response
                    </span>
                  </div>

                  {/* Bouncing Animated Dots & Dynamic Status */}
                  <div className="flex items-center gap-2.5 py-0.5">
                    <div className="flex items-center gap-1 px-2.5 py-1 rounded-full bg-zinc-950/80 border border-zinc-800">
                      <span className="w-2 h-2 rounded-full bg-indigo-400 typing-dot-1" />
                      <span className="w-2 h-2 rounded-full bg-indigo-400 typing-dot-2" />
                      <span className="w-2 h-2 rounded-full bg-indigo-400 typing-dot-3" />
                    </div>
                    <span className="text-[11px] text-zinc-400 font-mono italic">
                      Composing technical insight...
                    </span>
                  </div>
                </div>

                <div className="text-[10px] text-zinc-500 font-mono">
                  Live connection • Zero-latency telemetry
                </div>
              </div>
            </div>
          ))}

          <div ref={messagesEndRef} />
        </div>

        {/* Code Snippet Drawer */}
        {showCodeInput && (
          <div className="p-3 bg-zinc-950 border-t border-zinc-800 space-y-2 animate-in slide-in-from-bottom-2 duration-150">
            <div className="flex items-center justify-between text-xs">
              <span className="font-semibold text-zinc-300 flex items-center gap-1.5">
                <Code className="w-3.5 h-3.5 text-indigo-400" /> Insert Code Snippet
              </span>
              <div className="flex items-center gap-2">
                <select
                  value={codeLanguage}
                  onChange={e => setCodeLanguage(e.target.value)}
                  className="px-2 py-0.5 rounded bg-zinc-900 border border-zinc-800 text-[11px] font-mono text-zinc-300 focus:outline-none"
                >
                  <option value="typescript">TypeScript</option>
                  <option value="rust">Rust</option>
                  <option value="python">Python</option>
                  <option value="go">Go</option>
                  <option value="sql">SQL</option>
                </select>
                <button onClick={() => setShowCodeInput(false)} className="text-zinc-500 hover:text-white cursor-pointer">
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>
            <textarea
              value={codeText}
              onChange={e => setCodeText(e.target.value)}
              placeholder="Paste or write TypeScript/Rust/Go code to share directly..."
              rows={3}
              className="w-full p-2.5 rounded-lg bg-zinc-900 border border-zinc-800 font-mono text-xs text-emerald-300 focus:outline-none"
            />
          </div>
        )}

        {/* Message Input Bar */}
        <form onSubmit={handleSend} className="p-3 border-t border-white/5 bg-zinc-900/60 flex items-center gap-2">
          <button
            type="button"
            onClick={() => setShowCodeInput(!showCodeInput)}
            className={`p-2 rounded-xl transition-colors cursor-pointer ${
              showCodeInput ? 'bg-indigo-600 text-white' : 'text-zinc-400 hover:text-white hover:bg-zinc-800'
            }`}
            title="Attach Code Snippet"
          >
            <Code className="w-4 h-4" />
          </button>

          <input
            type="text"
            value={inputText}
            onChange={handleInputChange}
            placeholder="Type your message or ask peer for architecture review..."
            className="flex-1 h-10 px-4 rounded-xl bg-zinc-900 border border-zinc-800 focus:border-indigo-500 text-xs text-white placeholder-zinc-500 focus:outline-none"
          />

          <button
            type="submit"
            disabled={!inputText.trim() && !codeText.trim()}
            className="w-10 h-10 rounded-xl bg-indigo-600 disabled:opacity-40 text-white flex items-center justify-center hover:bg-indigo-500 shadow-md shadow-indigo-600/30 transition-all cursor-pointer flex-shrink-0"
          >
            <Send className="w-4 h-4" />
          </button>
        </form>
      </div>
    </div>
  );
};
