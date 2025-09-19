export interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}

export interface ChatSession {
  id: string;
  messages: Message[];
  createdAt: Date;
  updatedAt: Date;
}

export interface ChatRequest {
  message: string;
  sessionId?: string;
}

export interface ChatResponse {
  message: Message;
  sessionId: string;
  error?: string;
}

export type Theme = 'light' | 'dark';

export interface AppConfig {
  name: string;
  description: string;
  geminiApiKey: string;
}