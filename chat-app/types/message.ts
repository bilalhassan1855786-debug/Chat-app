export interface Message {
  id: string;
  text: string;
  senderId: string;
  senderName: string;
  timestamp: number;
}

export interface TypingUser {
  userId: string;
  userName: string;
}
