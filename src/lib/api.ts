import type {
  AttachmentPayload,
  ChatMode,
  ConversationDetail,
  ConversationSummary,
  UserProfile,
} from '../types/telechat';

const TOKEN_KEY = 'telechat_auth_token';
const SESSION_KEY = 'telechat_guest_session';

export function getAuthToken(): string | null {
  return localStorage.getItem(TOKEN_KEY);
}

export function setAuthToken(token: string | null): void {
  if (token) {
    localStorage.setItem(TOKEN_KEY, token);
  } else {
    localStorage.removeItem(TOKEN_KEY);
  }
}

export function getGuestSessionId(): string {
  let sid = localStorage.getItem(SESSION_KEY);
  if (!sid) {
    sid = `sess_${Math.random().toString(36).slice(2)}_${Date.now().toString(36)}`;
    localStorage.setItem(SESSION_KEY, sid);
  }
  return sid;
}

function authHeaders(extra?: Record<string, string>): Record<string, string> {
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    'x-session-id': getGuestSessionId(),
    ...extra,
  };
  const token = getAuthToken();
  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }
  return headers;
}

async function parseJson<T>(res: Response): Promise<T> {
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(
      typeof data?.error === 'string'
        ? data.error
        : `Request failed with status ${res.status}`,
    );
  }
  return data as T;
}

export async function registerUser(payload: {
  name: string;
  email: string;
  password: string;
}): Promise<{token: string; user: UserProfile}> {
  const res = await fetch('/api/auth/register', {
    method: 'POST',
    headers: authHeaders(),
    body: JSON.stringify(payload),
  });
  return parseJson(res);
}

export async function loginUser(payload: {
  email: string;
  password: string;
}): Promise<{token: string; user: UserProfile}> {
  const res = await fetch('/api/auth/login', {
    method: 'POST',
    headers: authHeaders(),
    body: JSON.stringify(payload),
  });
  return parseJson(res);
}

export async function resetUserPassword(payload: {
  email: string;
  newPassword: string;
}): Promise<{message: string}> {
  const res = await fetch('/api/auth/reset-password', {
    method: 'POST',
    headers: authHeaders(),
    body: JSON.stringify(payload),
  });
  return parseJson(res);
}

export async function fetchCurrentUser(): Promise<{user: UserProfile}> {
  const res = await fetch('/api/auth/me', {
    headers: authHeaders(),
  });
  return parseJson(res);
}

export async function updateUserPreferences(payload: {
  theme?: 'light' | 'dark';
  language?: string;
  plan?: 'free' | 'plus' | 'pro';
  name?: string;
}): Promise<{user: UserProfile}> {
  const res = await fetch('/api/auth/preferences', {
    method: 'PATCH',
    headers: authHeaders(),
    body: JSON.stringify(payload),
  });
  return parseJson(res);
}

export async function fetchConversations(): Promise<{
  conversations: ConversationSummary[];
}> {
  const res = await fetch('/api/conversations', {
    headers: authHeaders(),
  });
  return parseJson(res);
}

export async function fetchConversationDetail(
  id: string,
): Promise<{conversation: ConversationDetail}> {
  const res = await fetch(`/api/conversations/${encodeURIComponent(id)}`, {
    headers: authHeaders(),
  });
  return parseJson(res);
}

export async function deleteConversation(id: string): Promise<void> {
  const res = await fetch(`/api/conversations/${encodeURIComponent(id)}`, {
    method: 'DELETE',
    headers: authHeaders(),
  });
  await parseJson(res);
}

export async function submitContactInquiry(payload: {
  name: string;
  email: string;
  topic: string;
  message: string;
}): Promise<{id: string; message: string}> {
  const res = await fetch('/api/contact', {
    method: 'POST',
    headers: authHeaders(),
    body: JSON.stringify(payload),
  });
  return parseJson(res);
}

export async function streamChatMessage(params: {
  conversationId?: string;
  message: string;
  mode: ChatMode;
  speed?: 'instant' | 'balanced';
  attachment?: AttachmentPayload;
  signal?: AbortSignal;
  onStart?: (conversationId: string) => void;
  onChunk: (chunk: string, conversationId?: string) => void;
  onDone: (conversation: ConversationDetail) => void;
}): Promise<void> {
  const res = await fetch('/api/chat/stream', {
    method: 'POST',
    headers: authHeaders(),
    signal: params.signal,
    body: JSON.stringify({
      conversationId: params.conversationId,
      message: params.message,
      mode: params.mode,
      speed: params.speed ?? 'instant',
      clientTimeZone: Intl.DateTimeFormat().resolvedOptions().timeZone,
      attachment: params.attachment,
    }),
  });

  if (!res.ok) {
    const rawText = await res.text().catch(() => '');
    let parsedError: string | undefined;
    try {
      const errBody = JSON.parse(rawText) as {error?: unknown};
      if (typeof errBody?.error === 'string' && errBody.error.trim()) {
        parsedError = errBody.error;
      }
    } catch {
      // Non-JSON response body
    }
    const cleanSnippet = rawText.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
    throw new Error(
      parsedError ||
        (cleanSnippet
          ? `Chat request failed (${res.status}): ${cleanSnippet.slice(0, 180)}`
          : `Chat request failed (${res.status})`),
    );
  }

  const reader = res.body?.getReader();
  if (!reader) {
    throw new Error('Streaming response body unavailable.');
  }

  const decoder = new TextDecoder();
  let buffer = '';

  while (true) {
    const {done, value} = await reader.read();
    if (done) break;
    buffer += decoder.decode(value, {stream: true});

    const lines = buffer.split('\n\n');
    buffer = lines.pop() ?? '';

    for (const block of lines) {
      const dataLine = block
        .split('\n')
        .find((line) => line.startsWith('data: '));
      if (!dataLine) continue;

      const jsonStr = dataLine.slice(6).trim();
      if (!jsonStr) continue;

      const event = JSON.parse(jsonStr) as {
        chunk?: string;
        conversationId?: string;
        done?: boolean;
        conversation?: ConversationDetail;
        error?: string;
      };

      if (event.error) {
        throw new Error(event.error);
      }
      if (event.conversationId && !event.chunk && !event.done) {
        params.onStart?.(event.conversationId);
      }
      if (event.chunk) {
        params.onChunk(event.chunk, event.conversationId);
      }
      if (event.done && event.conversation) {
        params.onDone(event.conversation);
      }
    }
  }
}
