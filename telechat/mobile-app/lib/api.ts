import AsyncStorage from '@react-native-async-storage/async-storage';
import Constants from 'expo-constants';

const API_URL =
  (Constants.expoConfig?.extra?.apiUrl as string) || 'https://api.telechat.app';
const TOKEN_KEY = 'telechat_mobile_token';

export async function getToken(): Promise<string | null> {
  return AsyncStorage.getItem(TOKEN_KEY);
}

export async function setToken(token: string | null): Promise<void> {
  if (token) await AsyncStorage.setItem(TOKEN_KEY, token);
  else await AsyncStorage.removeItem(TOKEN_KEY);
}

async function request<T>(path: string, options: RequestInit = {}): Promise<T> {
  const token = await getToken();
  const res = await fetch(`${API_URL}${path}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...(options.headers || {}),
    },
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(data.error || `API request failed (${res.status})`);
  }
  return data as T;
}

export const mobileApi = {
  login: (email: string, password: string) =>
    request<{ token: string; user: { id: string; name: string; email: string; plan: string } }>(
      '/api/auth/login',
      { method: 'POST', body: JSON.stringify({ email, password }) }
    ),
  register: (name: string, email: string, password: string) =>
    request<{ token: string; user: { id: string; name: string; email: string; plan: string } }>(
      '/api/auth/register',
      { method: 'POST', body: JSON.stringify({ name, email, password }) }
    ),
  getConversations: () =>
    request<{ conversations: Array<{ _id: string; title: string; mode: string }> }>(
      '/api/conversations'
    ),
  getConversation: (id: string) =>
    request<{
      conversation: {
        _id: string;
        title: string;
        mode: string;
        messages: Array<{ role: 'user' | 'assistant'; content: string }>;
      };
    }>(`/api/conversations/${id}`),
  sendMessage: (payload: { conversationId?: string; message: string; mode: string }) =>
    request<{
      conversation: { _id: string; title: string; messages: Array<{ role: 'user' | 'assistant'; content: string }> };
      reply: string;
    }>('/api/chat', { method: 'POST', body: JSON.stringify(payload) }),
};
