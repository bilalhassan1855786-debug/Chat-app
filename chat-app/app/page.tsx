"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { MessageSquare, ArrowRight } from "lucide-react";
import { generateUserId } from "@/lib/store";

export default function HomePage() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    if (localStorage.getItem("chat_name")) router.push("/chat");
  }, [router]);

  function join() {
    const n = name.trim();
    if (!n || n.length < 2) { setError("Kam az kam 2 characters ka naam likhein."); return; }
    if (!localStorage.getItem("chat_uid")) {
      localStorage.setItem("chat_uid", generateUserId());
    }
    localStorage.setItem("chat_name", n);
    router.push("/chat");
  }

  return (
    <div className="flex h-full items-center justify-center bg-[#0a0e1a] relative overflow-hidden">
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[500px] h-[300px] bg-blue-700/10 blur-[120px] rounded-full pointer-events-none" />

      <div className="relative z-10 w-full max-w-sm mx-4">
        <div className="flex flex-col items-center mb-8">
          <div className="w-16 h-16 rounded-2xl bg-blue-600 flex items-center justify-center mb-4 shadow-lg shadow-blue-600/30">
            <MessageSquare className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-3xl font-bold text-white">NexChat</h1>
          <p className="text-slate-400 text-sm mt-1">Real-time messaging</p>
        </div>

        <div className="bg-[#0d1117] border border-white/[0.07] rounded-2xl p-7 shadow-2xl">
          <h2 className="text-white font-semibold mb-1">Chat join karein</h2>
          <p className="text-slate-400 text-sm mb-5">Sirf apna naam likhein — koi account nahi chahiye</p>

          <input
            type="text"
            value={name}
            onChange={(e) => { setName(e.target.value); setError(""); }}
            onKeyDown={(e) => e.key === "Enter" && join()}
            placeholder="Apna naam likhein..."
            maxLength={30}
            className="w-full bg-[#1c2333] border border-white/[0.08] rounded-xl px-4 py-3 text-white placeholder-slate-500 outline-none focus:border-blue-500/60 text-sm transition-all"
          />
          {error && <p className="text-red-400 text-xs mt-2">{error}</p>}

          <button
            onClick={join}
            className="mt-4 w-full bg-blue-600 hover:bg-blue-500 text-white font-medium rounded-xl py-3 flex items-center justify-center gap-2 transition-all active:scale-[0.98] group"
          >
            Chat Room Join Karein
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>

          <p className="text-xs text-slate-600 text-center mt-5">
            💡 Multiple tabs mein open karo — real-time sync hoga!
          </p>
        </div>
      </div>
    </div>
  );
}
