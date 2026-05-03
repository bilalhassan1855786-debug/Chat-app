"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import ChatBox from "@/components/ChatBox";

export default function ChatPage() {
  const router = useRouter();
  const [user, setUser] = useState<{ id: string; name: string } | null>(null);

  useEffect(() => {
    const name = localStorage.getItem("chat_name");
    const id = localStorage.getItem("chat_uid");
    if (!name || !id) { router.push("/"); return; }
    setUser({ id, name });
  }, [router]);

  if (!user) return (
    <div className="flex h-full items-center justify-center bg-[#0a0e1a]">
      <div className="w-7 h-7 border-2 border-blue-500 border-t-transparent rounded-full animate-spin" />
    </div>
  );

  return (
    <ChatBox
      currentUser={user}
      onLogout={() => {
        localStorage.removeItem("chat_name");
        router.push("/");
      }}
    />
  );
}
