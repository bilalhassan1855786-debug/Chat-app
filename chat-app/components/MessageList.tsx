"use client";

import { useEffect, useRef } from "react";
import { MessageSquare } from "lucide-react";
import type { Message, TypingUser } from "@/types/message";
import { formatTime, getAvatarColor, getInitials } from "@/lib/store";

interface Props {
  messages: Message[];
  currentUserId: string;
  typingUser: TypingUser | null;
}

export default function MessageList({ messages, currentUserId, typingUser }: Props) {
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, typingUser]);

  if (messages.length === 0 && !typingUser) {
    return (
      <div className="flex h-full items-center justify-center">
        <div className="flex flex-col items-center gap-3 text-center px-6">
          <div className="w-14 h-14 rounded-2xl bg-blue-600/10 border border-blue-500/20 flex items-center justify-center">
            <MessageSquare className="w-6 h-6 text-blue-400" />
          </div>
          <h3 className="text-white font-semibold">Koi message nahi</h3>
          <p className="text-slate-500 text-sm">Pehla message bhejein! Multiple tabs mein open karein aur real-time chat karein.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="h-full overflow-y-auto px-4 py-4">
      {messages.map((msg, i) => {
        const isMe = msg.senderId === currentUserId;
        const prev = messages[i - 1];
        const grouped = prev && prev.senderId === msg.senderId && msg.timestamp - prev.timestamp < 300_000;

        return (
          <div key={msg.id} className={`flex items-end gap-2 msg-in ${isMe ? "flex-row-reverse" : "flex-row"} ${grouped ? "mt-0.5" : "mt-4"}`}>
            {/* Avatar */}
            {!isMe && (
              <div className="flex-shrink-0 mb-1">
                {!grouped ? (
                  <div
                    className="w-8 h-8 rounded-full flex items-center justify-center text-white text-xs font-bold"
                    style={{ backgroundColor: getAvatarColor(msg.senderName) }}
                  >
                    {getInitials(msg.senderName)}
                  </div>
                ) : <div className="w-8" />}
              </div>
            )}

            <div className={`flex flex-col max-w-[70%] ${isMe ? "items-end" : "items-start"}`}>
              {!isMe && !grouped && (
                <span className="text-xs font-semibold mb-1 ml-1" style={{ color: getAvatarColor(msg.senderName) }}>
                  {msg.senderName}
                </span>
              )}

              <div
                className={`relative px-4 py-2.5 text-sm leading-relaxed rounded-2xl ${
                  isMe
                    ? "text-white rounded-br-sm"
                    : "text-slate-100 rounded-bl-sm"
                }`}
                style={{
                  backgroundColor: isMe ? "#1d4ed8" : "#1e2a3a",
                }}
              >
                <span>{msg.text}</span>
                <span className={`text-[10px] ml-3 float-right mt-1 opacity-60 ${isMe ? "text-blue-200" : "text-slate-400"}`}>
                  {formatTime(msg.timestamp)}
                </span>
              </div>
            </div>
          </div>
        );
      })}

      {/* Typing indicator */}
      {typingUser && typingUser.userId !== currentUserId && (
        <div className="flex items-end gap-2 mt-4 msg-in">
          <div
            className="w-8 h-8 rounded-full flex items-center justify-center text-white text-xs font-bold flex-shrink-0"
            style={{ backgroundColor: getAvatarColor(typingUser.userName) }}
          >
            {getInitials(typingUser.userName)}
          </div>
          <div className="flex flex-col items-start">
            <span className="text-xs font-semibold mb-1 ml-1" style={{ color: getAvatarColor(typingUser.userName) }}>
              {typingUser.userName}
            </span>
            <div className="px-4 py-3 rounded-2xl rounded-bl-sm flex items-center gap-1.5" style={{ backgroundColor: "#1e2a3a" }}>
              <div className="dot1 w-1.5 h-1.5 rounded-full bg-slate-400" />
              <div className="dot2 w-1.5 h-1.5 rounded-full bg-slate-400" />
              <div className="dot3 w-1.5 h-1.5 rounded-full bg-slate-400" />
            </div>
          </div>
        </div>
      )}

      <div ref={bottomRef} />
    </div>
  );
}
