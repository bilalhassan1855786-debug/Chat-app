"use client";

import { useState, useEffect, useRef } from "react";
import { LogOut, Hash, Wifi } from "lucide-react";
import MessageList from "@/components/MessageList";
import InputBox from "@/components/InputBox";
import {
  loadMessages,
  broadcastMessage,
  subscribeToMessages,
  broadcastTyping,
  subscribeToTyping,
  generateId,
  getAvatarColor,
  getInitials,
} from "@/lib/store";
import type { Message, TypingUser } from "@/types/message";

interface Props {
  currentUser: { id: string; name: string };
  onLogout: () => void;
}

export default function ChatBox({ currentUser, onLogout }: Props) {
  const [messages, setMessages] = useState<Message[]>([]);
  const [typingUser, setTypingUser] = useState<TypingUser | null>(null);
  const typingTimer = useRef<NodeJS.Timeout | null>(null);

  // Load messages on mount
  useEffect(() => {
    setMessages(loadMessages());
  }, []);

  // Subscribe to new messages from other tabs
  useEffect(() => {
    const unsub = subscribeToMessages((msg) => {
      setMessages((prev) => [...prev, msg]);
    });
    return unsub;
  }, []);

  // Subscribe to typing from other tabs
  useEffect(() => {
    const unsub = subscribeToTyping((user) => {
      setTypingUser(user);
      if (user) {
        // Auto clear typing indicator after 3s
        setTimeout(() => setTypingUser(null), 3000);
      }
    });
    return unsub;
  }, []);

  function handleSend(text: string) {
    const msg: Message = {
      id: generateId(),
      text,
      senderId: currentUser.id,
      senderName: currentUser.name,
      timestamp: Date.now(),
    };
    // Add locally
    setMessages((prev) => [...prev, msg]);
    // Broadcast to other tabs + save
    broadcastMessage(msg);
    // Stop typing
    broadcastTyping(null);
  }

  function handleTyping() {
    broadcastTyping({ userId: currentUser.id, userName: currentUser.name });
    if (typingTimer.current) clearTimeout(typingTimer.current);
    typingTimer.current = setTimeout(() => broadcastTyping(null), 2000);
  }

  const color = getAvatarColor(currentUser.name);
  const initials = getInitials(currentUser.name);

  return (
    <div className="flex h-full bg-[#0a0e1a]">
      {/* Sidebar */}
      <div className="hidden md:flex w-60 flex-col bg-[#0d1117] border-r border-white/[0.06]">
        <div className="p-4 border-b border-white/[0.06] flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg bg-blue-600 flex items-center justify-center">
            <span className="text-white text-xs font-bold">N</span>
          </div>
          <span className="font-semibold text-white text-sm">NexChat</span>
        </div>

        <div className="flex-1 p-3">
          <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider px-2 mb-2">Channels</p>
          <div className="flex items-center gap-2 px-3 py-2.5 rounded-lg bg-blue-600/15 border border-blue-500/20">
            <Hash className="w-4 h-4 text-blue-400" />
            <span className="text-white text-sm font-medium">general</span>
            <span className="ml-auto bg-blue-500 text-white text-xs px-1.5 py-0.5 rounded-full">
              {messages.length}
            </span>
          </div>
        </div>

        <div className="p-3 border-t border-white/[0.06]">
          <div className="flex items-center gap-2 px-2 py-2 rounded-lg">
            <div className="w-8 h-8 rounded-full flex items-center justify-center text-white text-xs font-bold flex-shrink-0"
              style={{ backgroundColor: color }}>
              {initials}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-white text-sm font-medium truncate">{currentUser.name}</p>
              <div className="flex items-center gap-1">
                <div className="w-1.5 h-1.5 rounded-full bg-green-400" />
                <p className="text-slate-500 text-xs">Online</p>
              </div>
            </div>
            <button onClick={onLogout} className="text-slate-500 hover:text-red-400 transition-colors p-1" title="Logout">
              <LogOut className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* Main area */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Header */}
        <div className="flex items-center justify-between px-4 py-3 border-b border-white/[0.06] bg-[#0d1117] flex-shrink-0">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-blue-600/20 border border-blue-500/20 flex items-center justify-center">
              <Hash className="w-4 h-4 text-blue-400" />
            </div>
            <div>
              <h2 className="text-white font-semibold text-sm">general</h2>
              <p className="text-slate-500 text-xs">{messages.length} messages</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1.5 text-green-400">
              <Wifi className="w-3.5 h-3.5" />
              <span className="text-xs hidden sm:block">Live</span>
            </div>
            {/* Mobile controls */}
            <div
              className="md:hidden w-7 h-7 rounded-full flex items-center justify-center text-white text-xs font-bold"
              style={{ backgroundColor: color }}>
              {initials}
            </div>
            <button onClick={onLogout} className="md:hidden text-slate-500 hover:text-red-400 transition-colors">
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Messages */}
        <div className="flex-1 min-h-0 bg-[#111827]">
          <MessageList
            messages={messages}
            currentUserId={currentUser.id}
            typingUser={typingUser}
          />
        </div>

        {/* Input */}
        <InputBox onSend={handleSend} onTyping={handleTyping} />
      </div>
    </div>
  );
}
