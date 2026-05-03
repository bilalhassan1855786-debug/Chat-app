"use client";

import { useState, useRef } from "react";
import { Send, Smile } from "lucide-react";

const EMOJIS = ["😀","😂","❤️","👍","🔥","😮","😢","🎉","👏","💯"];

interface Props {
  onSend: (text: string) => void;
  onTyping: () => void;
}

export default function InputBox({ onSend, onTyping }: Props) {
  const [text, setText] = useState("");
  const [showEmoji, setShowEmoji] = useState(false);
  const ref = useRef<HTMLTextAreaElement>(null);

  function handleChange(e: React.ChangeEvent<HTMLTextAreaElement>) {
    setText(e.target.value);
    onTyping();
    if (ref.current) {
      ref.current.style.height = "auto";
      ref.current.style.height = Math.min(ref.current.scrollHeight, 120) + "px";
    }
  }

  function send() {
    const t = text.trim();
    if (!t) return;
    onSend(t);
    setText("");
    if (ref.current) ref.current.style.height = "auto";
    setShowEmoji(false);
  }

  return (
    <div className="flex-shrink-0 px-4 py-3 border-t border-white/[0.06] bg-[#0d1117]">
      {showEmoji && (
        <div className="mb-2 flex items-center gap-2 px-3 py-2.5 bg-[#1c2333] rounded-xl border border-white/[0.06]">
          {EMOJIS.map((e) => (
            <button key={e} onClick={() => { setText(p => p + e); ref.current?.focus(); }}
              className="text-xl hover:scale-125 transition-transform">
              {e}
            </button>
          ))}
          <button onClick={() => setShowEmoji(false)} className="ml-auto text-xs text-slate-500 hover:text-slate-300">✕</button>
        </div>
      )}

      <div className="flex items-end gap-2">
        <button
          onClick={() => setShowEmoji(v => !v)}
          className={`flex-shrink-0 p-2.5 rounded-xl transition-all ${showEmoji ? "bg-blue-600/20 text-blue-400" : "bg-[#1c2333] text-slate-400 hover:text-white"}`}
        >
          <Smile className="w-5 h-5" />
        </button>

        <textarea
          ref={ref}
          value={text}
          onChange={handleChange}
          onKeyDown={(e) => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); send(); } }}
          placeholder="Message #general..."
          rows={1}
          className="flex-1 bg-[#1c2333] border border-white/[0.08] rounded-xl px-4 py-3 text-white placeholder-slate-500 outline-none resize-none focus:border-blue-500/50 text-sm transition-all"
          style={{ maxHeight: "120px" }}
        />

        <button
          onClick={send}
          disabled={!text.trim()}
          className={`flex-shrink-0 p-2.5 rounded-xl transition-all active:scale-95 ${
            text.trim() ? "bg-blue-600 hover:bg-blue-500 text-white shadow-lg shadow-blue-600/20" : "bg-[#1c2333] text-slate-600 cursor-not-allowed"
          }`}
        >
          <Send className="w-5 h-5" />
        </button>
      </div>

      <p className="text-xs text-slate-600 mt-1.5 pl-1">
        <kbd className="px-1 rounded bg-white/[0.05] text-[10px]">Enter</kbd> send ·{" "}
        <kbd className="px-1 rounded bg-white/[0.05] text-[10px]">Shift+Enter</kbd> new line
      </p>
    </div>
  );
}
