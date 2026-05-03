# NexChat 🚀 — Real-time Chat App

**Koi Firebase nahi! Koi database nahi! Seedha run karo!**

---

## ⚡ Run Karna

```bash
# 1. Dependencies install karo
npm install

# 2. Run karo
npm run dev

# 3. Browser mein open karo
# http://localhost:3000
```

**Bas! Koi .env setup nahi, koi credentials nahi.**

---

## 💡 Real-time Kaise Kaam Karta Hai?

- Messages **localStorage** mein save hote hain (browser storage)
- **BroadcastChannel API** se multiple tabs real-time sync hoti hain
- Same computer pe **2 tabs** open karo aur chat karo!

---

## ✨ Features

- ⚡ Real-time messaging (multiple tabs mein)
- ✍️ Typing indicator
- 📜 Auto-scroll
- 🕐 Timestamps
- 😀 Emoji picker
- 🌙 Dark modern UI
- 📱 Mobile responsive
- 💾 Messages browser mein save rehte hain

---

## 📁 Project Structure

```
nexchat/
├── app/
│   ├── layout.tsx        # Root layout
│   ├── globals.css       # Styles
│   ├── page.tsx          # Login page
│   └── chat/
│       └── page.tsx      # Chat page
├── components/
│   ├── ChatBox.tsx       # Main layout
│   ├── MessageList.tsx   # Messages display
│   └── InputBox.tsx      # Message input
├── lib/
│   └── store.ts          # State & BroadcastChannel logic
└── types/
    └── message.ts        # TypeScript types
```
