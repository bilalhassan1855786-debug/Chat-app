import type { Message, TypingUser } from "@/types/message";

// BroadcastChannel allows real-time sync across browser tabs
// Same machine pe multiple tabs open karo — real-time chat!

const MSG_CHANNEL = "nexchat_messages";
const TYPING_CHANNEL = "nexchat_typing";
const STORAGE_KEY = "nexchat_messages";

// ── Load persisted messages ──────────────────────────────────────────────────
export function loadMessages(): Message[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

// ── Save messages to localStorage ────────────────────────────────────────────
function saveMessages(messages: Message[]): void {
  try {
    // Keep last 200 messages only
    const trimmed = messages.slice(-200);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(trimmed));
  } catch {}
}

// ── Send a message ────────────────────────────────────────────────────────────
export function broadcastMessage(msg: Message): void {
  // Save to localStorage
  const existing = loadMessages();
  const updated = [...existing, msg];
  saveMessages(updated);

  // Broadcast to other tabs
  try {
    const ch = new BroadcastChannel(MSG_CHANNEL);
    ch.postMessage(msg);
    ch.close();
  } catch {}
}

// ── Subscribe to incoming messages ────────────────────────────────────────────
export function subscribeToMessages(
  onMessage: (msg: Message) => void
): () => void {
  try {
    const ch = new BroadcastChannel(MSG_CHANNEL);
    ch.onmessage = (e) => onMessage(e.data as Message);
    return () => ch.close();
  } catch {
    return () => {};
  }
}

// ── Typing indicator ──────────────────────────────────────────────────────────
export function broadcastTyping(user: TypingUser | null): void {
  try {
    const ch = new BroadcastChannel(TYPING_CHANNEL);
    ch.postMessage(user);
    ch.close();
  } catch {}
}

export function subscribeToTyping(
  onTyping: (user: TypingUser | null) => void
): () => void {
  try {
    const ch = new BroadcastChannel(TYPING_CHANNEL);
    ch.onmessage = (e) => onTyping(e.data as TypingUser | null);
    return () => ch.close();
  } catch {
    return () => {};
  }
}

// ── Helpers ───────────────────────────────────────────────────────────────────
export function generateId(): string {
  return `${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
}

export function generateUserId(): string {
  return `u_${Math.random().toString(36).slice(2, 10)}`;
}

export function getAvatarColor(name: string): string {
  const colors = [
    "#3b82f6","#8b5cf6","#ec4899","#f97316",
    "#22c55e","#06b6d4","#f59e0b","#ef4444",
  ];
  let h = 0;
  for (let i = 0; i < name.length; i++) h = name.charCodeAt(i) + ((h << 5) - h);
  return colors[Math.abs(h) % colors.length];
}

export function getInitials(name: string): string {
  return name.split(" ").map((w) => w[0]).join("").toUpperCase().slice(0, 2);
}

export function formatTime(ts: number): string {
  return new Date(ts).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
}
