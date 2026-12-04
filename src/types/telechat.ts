export type ChatMode = 'chat' | 'website' | 'code' | 'analysis' | 'content';

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  plan: 'free' | 'plus' | 'pro';
  theme: 'light' | 'dark';
  language: string;
  createdAt: string;
}

export interface AttachmentPayload {
  name: string;
  mimeType: string;
  size: number;
  textContent?: string;
  base64Data?: string;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  mode: ChatMode;
  attachment?: {
    name: string;
    mimeType: string;
    size: number;
    previewText?: string;
  };
  createdAt: string;
}

export interface ConversationSummary {
  id: string;
  title: string;
  mode: ChatMode;
  messageCount: number;
  createdAt: string;
  updatedAt: string;
}

export interface ConversationDetail extends ConversationSummary {
  messages: ChatMessage[];
}

export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  author: string;
  authorRole: string;
  publishedAt: string;
  readTime: string;
  metaTitle: string;
  metaDescription: string;
  sections: Array<{
    heading: string;
    paragraphs: string[];
    codeSnippet?: string;
  }>;
}

export interface FaqItem {
  question: string;
  answer: string;
  category: string;
}
