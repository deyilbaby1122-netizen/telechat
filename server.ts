import crypto from 'crypto';
import fs from 'fs';
import path from 'path';
import {fileURLToPath} from 'url';
import dotenv from 'dotenv';
import express, {type NextFunction, type Request, type Response} from 'express';
import cors from 'cors';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import JSZip from 'jszip';
import {GoogleGenAI, ThinkingLevel} from '@google/genai';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const IS_PROD = process.env.NODE_ENV === 'production';

// Persistent local store directory for users, conversations, and support requests
const DATA_DIR = path.resolve(__dirname, 'data');
const STORE_FILE = path.join(DATA_DIR, 'telechat-store.json');
const SECRET_FILE = path.join(DATA_DIR, '.jwt-secret');

if (!fs.existsSync(DATA_DIR)) {
  fs.mkdirSync(DATA_DIR, {recursive: true});
}

function getJwtSecret(): string {
  if (process.env.JWT_SECRET && process.env.JWT_SECRET.trim().length >= 16) {
    return process.env.JWT_SECRET.trim();
  }
  if (fs.existsSync(SECRET_FILE)) {
    return fs.readFileSync(SECRET_FILE, 'utf8').trim();
  }
  const generated = crypto.randomBytes(48).toString('hex');
  fs.writeFileSync(SECRET_FILE, generated, {mode: 0o600});
  return generated;
}

const JWT_SECRET = getJwtSecret();

let cachedAi: GoogleGenAI | null = null;
let cachedKey: string | undefined;

// Server-side Gemini client initialized with aistudio-build User-Agent header
function getGeminiClient(): GoogleGenAI {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error(
      'GEMINI_API_KEY is not configured. Please add it in Settings > Secrets.',
    );
  }
  if (!cachedAi || cachedKey !== apiKey) {
    cachedAi = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    });
    cachedKey = apiKey;
  }
  return cachedAi;
}

export type ChatMode = 'chat' | 'website' | 'code' | 'analysis' | 'content';

interface StoredUser {
  id: string;
  name: string;
  email: string;
  passwordHash: string;
  plan: 'free' | 'plus' | 'pro';
  theme: 'light' | 'dark';
  language: string;
  createdAt: string;
}

interface StoredAttachment {
  name: string;
  mimeType: string;
  size: number;
  previewText?: string;
}

interface StoredMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  mode: ChatMode;
  attachment?: StoredAttachment;
  createdAt: string;
}

interface StoredConversation {
  id: string;
  ownerId: string; // userId or guest:<sessionId>
  title: string;
  mode: ChatMode;
  messages: StoredMessage[];
  createdAt: string;
  updatedAt: string;
}

interface ContactInquiry {
  id: string;
  name: string;
  email: string;
  topic: string;
  message: string;
  createdAt: string;
}

interface StoreData {
  users: StoredUser[];
  conversations: StoredConversation[];
  inquiries: ContactInquiry[];
}

let memoryStore: StoreData | null = null;
let writeTimer: ReturnType<typeof setTimeout> | null = null;

function readStore(): StoreData {
  if (memoryStore) return memoryStore;
  try {
    if (!fs.existsSync(STORE_FILE)) {
      memoryStore = {users: [], conversations: [], inquiries: []};
      fs.writeFileSync(STORE_FILE, JSON.stringify(memoryStore, null, 2));
      return memoryStore;
    }
    const raw = fs.readFileSync(STORE_FILE, 'utf8');
    const parsed = JSON.parse(raw) as Partial<StoreData>;
    memoryStore = {
      users: Array.isArray(parsed.users) ? parsed.users : [],
      conversations: Array.isArray(parsed.conversations)
        ? parsed.conversations
        : [],
      inquiries: Array.isArray(parsed.inquiries) ? parsed.inquiries : [],
    };
    return memoryStore;
  } catch {
    memoryStore = {users: [], conversations: [], inquiries: []};
    return memoryStore;
  }
}

function writeStore(data: StoreData): void {
  memoryStore = data;
  if (writeTimer) clearTimeout(writeTimer);
  writeTimer = setTimeout(() => {
    const tmpFile = `${STORE_FILE}.${process.pid}.tmp`;
    fs.promises
      .writeFile(tmpFile, JSON.stringify(data))
      .then(() => fs.promises.rename(tmpFile, STORE_FILE))
      .catch(() => {});
  }, 50);
}

interface AuthRequest extends Request {
  authUser?: StoredUser;
  ownerKey?: string;
}

function resolveIdentity(req: AuthRequest, _res: Response, next: NextFunction) {
  const authHeader = req.headers.authorization;
  if (authHeader?.startsWith('Bearer ')) {
    const token = authHeader.slice(7).trim();
    try {
      const decoded = jwt.verify(token, JWT_SECRET) as {userId: string};
      const store = readStore();
      const user = store.users.find((u) => u.id === decoded.userId);
      if (user) {
        req.authUser = user;
        req.ownerKey = `user:${user.id}`;
        return next();
      }
    } catch {
      // Invalid/expired token falls back to guest session
    }
  }
  const sessionId =
    typeof req.headers['x-session-id'] === 'string' &&
    req.headers['x-session-id'].trim().length >= 8
      ? req.headers['x-session-id'].trim().slice(0, 64)
      : 'default-guest';
  req.ownerKey = `guest:${sessionId}`;
  return next();
}

function sanitizeUser(user: StoredUser) {
  return {
    id: user.id,
    name: user.name,
    email: user.email,
    plan: user.plan,
    theme: user.theme,
    language: user.language,
    createdAt: user.createdAt,
  };
}

function getSystemInstruction(mode: ChatMode): string {
  switch (mode) {
    case 'website':
      return [
        'You are TeleChat Website Builder, an expert senior web designer and front-end engineer.',
        'When the user asks to create or update a website, landing page, portfolio, or web app:',
        '1. Provide a concise 1-2 sentence overview of the layout.',
        '2. Immediately output ONE complete, self-contained, responsive HTML5 document inside a single ```html fenced code block.',
        '3. Load Tailwind CSS via `<script src="https://cdn.tailwindcss.com"></script>` in the <head>, use clean semantic HTML5, Google Fonts, high-contrast typography, accessible spacing, and interactive vanilla JS where appropriate.',
        '4. Ensure the rendered site looks cohesive, modern, and production-ready without placeholder Lorem Ipsum.',
      ].join('\n');
    case 'code':
      return [
        'You are TeleChat Code Assistant, a principal software engineer.',
        'Write clean, idiomatic, strongly typed code with clear edge-case handling.',
        'Always label fenced code blocks with the exact language identifier (e.g. ```tsx, ```ts, ```py, ```sql).',
        'Keep explanations crisp, actionable, and focused on architecture, complexity, and security.',
      ].join('\n');
    case 'analysis':
      return [
        'You are TeleChat File & Data Analyst.',
        'Examine uploaded documents, spreadsheets, logs, JSON payloads, or images carefully.',
        'Extract concrete facts, tabular summaries, anomalies, and actionable recommendations.',
        'Use clean Markdown tables and bullet points grounded strictly in the provided data.',
      ].join('\n');
    case 'content':
      return [
        'You are TeleChat Content Strategist.',
        'Draft crisp, engaging copy—emails, blog articles, SEO meta descriptions, product announcements, and App Store descriptions.',
        'Avoid generic buzzwords and tailor tone directly to the target audience.',
      ].join('\n');
    default:
      return [
        'You are TeleChat, an intelligent, accurate, and thoughtful AI assistant.',
        'Answer clearly using clean Markdown headings, concise lists, and formatted code blocks when helpful.',
        'Verify logic carefully and state any assumptions explicitly.',
      ].join('\n');
  }
}

function getBaseUrl(req: Request): string {
  if (process.env.APP_URL && process.env.APP_URL !== 'MY_APP_URL') {
    return process.env.APP_URL.replace(/\/+$/, '');
  }
  const proto =
    (req.headers['x-forwarded-proto'] as string)?.split(',')[0] || req.protocol;
  const host = req.headers['x-forwarded-host'] || req.get('host');
  return `${proto}://${host}`;
}

async function addFolderToZip(
  zipFolder: JSZip,
  diskFolderPath: string,
): Promise<void> {
  if (!fs.existsSync(diskFolderPath)) return;
  const entries = fs.readdirSync(diskFolderPath, {withFileTypes: true});
  for (const entry of entries) {
    if (entry.name === 'node_modules' || entry.name === '.next') continue;
    const fullPath = path.join(diskFolderPath, entry.name);
    if (entry.isDirectory()) {
      const subZip = zipFolder.folder(entry.name);
      if (subZip) {
        await addFolderToZip(subZip, fullPath);
      }
    } else if (entry.isFile()) {
      zipFolder.file(entry.name, fs.readFileSync(fullPath));
    }
  }
}

async function startServer() {
  const app = express();
  app.use(cors());
  app.use(express.json({limit: '15mb'}));

  // SEO Endpoints: robots.txt & dynamic sitemap.xml
  app.get('/robots.txt', (req, res) => {
    const baseUrl = getBaseUrl(req);
    res.type('text/plain').send(
      [
        'User-agent: *',
        'Allow: /',
        'Disallow: /api/',
        'Disallow: /app',
        '',
        `Sitemap: ${baseUrl}/sitemap.xml`,
      ].join('\n'),
    );
  });

  app.get('/sitemap.xml', (req, res) => {
    const baseUrl = getBaseUrl(req);
    const today = new Date().toISOString().split('T')[0];
    const urls = [
      {loc: '/', priority: '1.0', changefreq: 'daily'},
      {loc: '/features', priority: '0.9', changefreq: 'weekly'},
      {loc: '/pricing', priority: '0.9', changefreq: 'weekly'},
      {loc: '/about', priority: '0.8', changefreq: 'monthly'},
      {loc: '/blog', priority: '0.9', changefreq: 'weekly'},
      {
        loc: '/blog/how-telechat-builds-websites-in-seconds',
        priority: '0.8',
        changefreq: 'monthly',
      },
      {
        loc: '/blog/seo-architecture-for-ai-saas-platforms',
        priority: '0.8',
        changefreq: 'monthly',
      },
      {
        loc: '/blog/shipping-cross-platform-ai-apps-with-expo',
        priority: '0.8',
        changefreq: 'monthly',
      },
      {
        loc: '/blog/code-generation-workflows-for-engineering-teams',
        priority: '0.8',
        changefreq: 'monthly',
      },
      {loc: '/launch-kit', priority: '0.8', changefreq: 'weekly'},
      {loc: '/contact', priority: '0.7', changefreq: 'monthly'},
      {loc: '/login', priority: '0.5', changefreq: 'yearly'},
      {loc: '/signup', priority: '0.6', changefreq: 'yearly'},
    ];

    const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
  .map(
    (u) => `  <url>
    <loc>${baseUrl}${u.loc}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>${u.changefreq}</changefreq>
    <priority>${u.priority}</priority>
  </url>`,
  )
  .join('\n')}
</urlset>`;

    res.type('application/xml').send(xml);
  });

  // Health check
  app.get('/api/health', (_req, res) => {
    res.json({status: 'ok', service: 'telechat-api'});
  });

  // --- AUTH ROUTES ---
  app.post('/api/auth/register', async (req, res) => {
    try {
      const {name, email, password} = req.body ?? {};
      if (
        typeof name !== 'string' ||
        name.trim().length < 2 ||
        typeof email !== 'string' ||
        !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()) ||
        typeof password !== 'string' ||
        password.length < 6
      ) {
        return res.status(400).json({
          error:
            'Please provide a valid name, email address, and password (at least 6 characters).',
        });
      }

      const normalizedEmail = email.trim().toLowerCase();
      const store = readStore();
      if (store.users.some((u) => u.email === normalizedEmail)) {
        return res
          .status(409)
          .json({error: 'An account with this email already exists.'});
      }

      const passwordHash = await bcrypt.hash(password, 10);
      const user: StoredUser = {
        id: crypto.randomUUID(),
        name: name.trim(),
        email: normalizedEmail,
        passwordHash,
        plan: 'free',
        theme: 'light',
        language: 'English',
        createdAt: new Date().toISOString(),
      };

      store.users.push(user);
      writeStore(store);

      const token = jwt.sign({userId: user.id}, JWT_SECRET, {expiresIn: '7d'});
      return res.status(201).json({token, user: sanitizeUser(user)});
    } catch (err) {
      console.error('Register error:', err);
      return res.status(500).json({error: 'Unable to create account.'});
    }
  });

  app.post('/api/auth/login', async (req, res) => {
    try {
      const {email, password} = req.body ?? {};
      if (typeof email !== 'string' || typeof password !== 'string') {
        return res
          .status(400)
          .json({error: 'Email and password are required.'});
      }

      const normalizedEmail = email.trim().toLowerCase();
      const store = readStore();
      const user = store.users.find((u) => u.email === normalizedEmail);
      if (!user) {
        return res.status(401).json({error: 'Invalid email or password.'});
      }

      const valid = await bcrypt.compare(password, user.passwordHash);
      if (!valid) {
        return res.status(401).json({error: 'Invalid email or password.'});
      }

      const token = jwt.sign({userId: user.id}, JWT_SECRET, {expiresIn: '7d'});
      return res.json({token, user: sanitizeUser(user)});
    } catch (err) {
      console.error('Login error:', err);
      return res.status(500).json({error: 'Unable to sign in.'});
    }
  });

  app.post('/api/auth/reset-password', async (req, res) => {
    try {
      const {email, newPassword} = req.body ?? {};
      if (
        typeof email !== 'string' ||
        !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())
      ) {
        return res
          .status(400)
          .json({error: 'Please enter a valid email address.'});
      }

      const store = readStore();
      const user = store.users.find(
        (u) => u.email === email.trim().toLowerCase(),
      );

      if (user && typeof newPassword === 'string' && newPassword.length >= 6) {
        user.passwordHash = await bcrypt.hash(newPassword, 10);
        writeStore(store);
        return res.json({
          message:
            'Your password has been updated. You can now sign in with your new credentials.',
        });
      }

      return res.json({
        message:
          'If an account exists for that email address, password reset instructions have been processed.',
      });
    } catch (err) {
      console.error('Reset password error:', err);
      return res
        .status(500)
        .json({error: 'Unable to process password reset request.'});
    }
  });

  app.get('/api/auth/me', resolveIdentity, (req: AuthRequest, res) => {
    if (!req.authUser) {
      return res.status(401).json({error: 'Not authenticated'});
    }
    return res.json({user: sanitizeUser(req.authUser)});
  });

  app.patch('/api/auth/preferences', resolveIdentity, (req: AuthRequest, res) => {
    if (!req.authUser) {
      return res.status(401).json({error: 'Authentication required'});
    }
    const {theme, language, plan, name} = req.body ?? {};
    const store = readStore();
    const user = store.users.find((u) => u.id === req.authUser!.id);
    if (!user) {
      return res.status(404).json({error: 'User not found'});
    }
    if (theme === 'light' || theme === 'dark') user.theme = theme;
    if (typeof language === 'string' && language.trim())
      user.language = language.trim();
    if (plan === 'free' || plan === 'plus' || plan === 'pro') user.plan = plan;
    if (typeof name === 'string' && name.trim().length >= 2)
      user.name = name.trim();
    writeStore(store);
    return res.json({user: sanitizeUser(user)});
  });

  // --- CONVERSATIONS ROUTES ---
  app.get('/api/conversations', resolveIdentity, (req: AuthRequest, res) => {
    const store = readStore();
    const list = store.conversations
      .filter((c) => c.ownerId === req.ownerKey)
      .sort(
        (a, b) =>
          new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime(),
      )
      .map((c) => ({
        id: c.id,
        title: c.title,
        mode: c.mode,
        messageCount: c.messages.length,
        createdAt: c.createdAt,
        updatedAt: c.updatedAt,
      }));
    return res.json({conversations: list});
  });

  app.get(
    '/api/conversations/:id',
    resolveIdentity,
    (req: AuthRequest, res) => {
      const store = readStore();
      const convo = store.conversations.find(
        (c) => c.id === req.params.id && c.ownerId === req.ownerKey,
      );
      if (!convo) {
        return res.status(404).json({error: 'Conversation not found'});
      }
      return res.json({conversation: convo});
    },
  );

  app.delete(
    '/api/conversations/:id',
    resolveIdentity,
    (req: AuthRequest, res) => {
      const store = readStore();
      const idx = store.conversations.findIndex(
        (c) => c.id === req.params.id && c.ownerId === req.ownerKey,
      );
      if (idx === -1) {
        return res.status(404).json({error: 'Conversation not found'});
      }
      store.conversations.splice(idx, 1);
      writeStore(store);
      return res.json({deleted: true});
    },
  );

  // --- GEMINI AI STREAMING CHAT ENDPOINT ---
  app.post('/api/chat/stream', resolveIdentity, async (req: AuthRequest, res) => {
    const {
      conversationId,
      message,
      mode = 'chat',
      speed = 'instant',
      attachment,
    } = req.body ?? {};
    const validModes: ChatMode[] = [
      'chat',
      'website',
      'code',
      'analysis',
      'content',
    ];
    const selectedMode: ChatMode = validModes.includes(mode) ? mode : 'chat';

    if (
      typeof message !== 'string' ||
      (!message.trim() && !attachment?.textContent && !attachment?.base64Data)
    ) {
      return res
        .status(400)
        .json({error: 'Please enter a prompt or attach a file.'});
    }

    let ai: GoogleGenAI;
    try {
      ai = getGeminiClient();
    } catch (err) {
      return res.status(500).json({
        error: err instanceof Error ? err.message : 'Gemini API key missing.',
      });
    }

    const store = readStore();
    let conversation = conversationId
      ? store.conversations.find(
          (c) => c.id === conversationId && c.ownerId === req.ownerKey,
        )
      : undefined;

    const now = new Date().toISOString();
    if (!conversation) {
      const trimmedTitle =
        message.trim().slice(0, 48) ||
        (attachment?.name ? `Analysis: ${attachment.name}` : 'New Chat');
      conversation = {
        id: crypto.randomUUID(),
        ownerId: req.ownerKey!,
        title:
          trimmedTitle.length === 48 ? `${trimmedTitle}...` : trimmedTitle,
        mode: selectedMode,
        messages: [],
        createdAt: now,
        updatedAt: now,
      };
      store.conversations.push(conversation);
    }

    const userMessage: StoredMessage = {
      id: crypto.randomUUID(),
      role: 'user',
      content: message.trim() || `Analyze attached file: ${attachment?.name}`,
      mode: selectedMode,
      attachment: attachment
        ? {
            name: String(attachment.name || 'file'),
            mimeType: String(attachment.mimeType || 'text/plain'),
            size: Number(attachment.size || 0),
            previewText: attachment.textContent
              ? String(attachment.textContent).slice(0, 400)
              : undefined,
          }
        : undefined,
      createdAt: now,
    };

    conversation.messages.push(userMessage);
    conversation.mode = selectedMode;
    conversation.updatedAt = now;
    writeStore(store);

    // Prepare SSE stream & flush headers immediately for lowest latency
    res.setHeader('Content-Type', 'text/event-stream; charset=utf-8');
    res.setHeader('Cache-Control', 'no-cache, no-transform');
    res.setHeader('Connection', 'keep-alive');
    res.setHeader('X-Accel-Buffering', 'no');
    res.flushHeaders?.();

    let closed = false;
    res.on('close', () => {
      if (!res.writableEnded) {
        closed = true;
      }
    });

    const sendEvent = (payload: Record<string, unknown>) => {
      if (!closed) {
        res.write(`data: ${JSON.stringify(payload)}\n\n`);
      }
    };

    sendEvent({conversationId: conversation.id});

    try {
      // Keep last 16 turns for fast context window and low latency
      const recentHistory = conversation.messages.slice(-17, -1);
      const contents: Array<{
        role: string;
        parts: Array<
          {text: string} | {inlineData: {mimeType: string; data: string}}
        >;
      }> = recentHistory.map((m) => ({
        role: m.role === 'assistant' ? 'model' : 'user',
        parts: [{text: m.content}],
      }));

      const currentParts: Array<
        | {text: string}
        | {inlineData: {mimeType: string; data: string}}
      > = [];

      if (attachment?.base64Data && attachment?.mimeType) {
        currentParts.push({
          inlineData: {
            mimeType: String(attachment.mimeType),
            data: String(attachment.base64Data),
          },
        });
      }

      let promptText = message.trim();
      if (attachment?.textContent) {
        promptText = `${promptText ? `${promptText}\n\n` : ''}Attached file (${attachment.name}):\n\`\`\`\n${String(attachment.textContent).slice(0, 60000)}\n\`\`\``;
      }
      currentParts.push({text: promptText || 'Analyze the attached file.'});
      contents.push({role: 'user', parts: currentParts});

      // Instant mode uses gemini-3.1-flash-lite with MINIMAL thinking for sub-200ms first token
      const useBalanced = speed === 'balanced';
      const modelName = useBalanced
        ? 'gemini-4-hydrogen'
        : 'gemini-3.1-flash-lite';
      const thinkingLevel = useBalanced
        ? ThinkingLevel.LOW
        : ThinkingLevel.MINIMAL;

      const stream = await ai.models.generateContentStream({
        model: modelName,
        contents,
        config: {
          systemInstruction: getSystemInstruction(selectedMode),
          thinkingConfig: {thinkingLevel},
        },
      });

      let fullReply = '';
      for await (const chunk of stream) {
        if (closed) break;
        const text = chunk.text ?? '';
        if (text) {
          fullReply += text;
          sendEvent({chunk: text, conversationId: conversation.id});
        }
      }

      const assistantMessage: StoredMessage = {
        id: crypto.randomUUID(),
        role: 'assistant',
        content: fullReply || 'No response was generated. Please try again.',
        mode: selectedMode,
        createdAt: new Date().toISOString(),
      };

      conversation.messages.push(assistantMessage);
      conversation.updatedAt = new Date().toISOString();
      writeStore(store);

      sendEvent({done: true, conversation});
      res.end();
    } catch (err) {
      console.error('Gemini chat stream error:', err);
      const errMsg =
        err instanceof Error
          ? err.message
          : 'Failed to generate response from AI.';
      sendEvent({error: errMsg});
      res.end();
    }
  });

  // --- CONTACT / HELP CENTER ---
  app.post('/api/contact', (req, res) => {
    const {name, email, topic, message} = req.body ?? {};
    if (
      typeof name !== 'string' ||
      name.trim().length < 2 ||
      typeof email !== 'string' ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()) ||
      typeof message !== 'string' ||
      message.trim().length < 10
    ) {
      return res.status(400).json({
        error:
          'Please provide your name, a valid email, and a message of at least 10 characters.',
      });
    }

    const store = readStore();
    const inquiry: ContactInquiry = {
      id: crypto.randomUUID(),
      name: name.trim(),
      email: email.trim().toLowerCase(),
      topic: typeof topic === 'string' && topic.trim() ? topic.trim() : 'General',
      message: message.trim(),
      createdAt: new Date().toISOString(),
    };
    store.inquiries.push(inquiry);
    writeStore(store);

    return res.status(201).json({
      id: inquiry.id,
      message:
        'Thank you for reaching out. Your inquiry has been logged and our team will respond within 1 business day.',
    });
  });

  // --- DOWNLOAD COMPLETE TELECHAT LAUNCH KIT (.ZIP) ---
  app.get('/api/launch-kit/download', async (_req, res) => {
    try {
      const telechatDir = path.resolve(__dirname, 'telechat');
      if (!fs.existsSync(telechatDir)) {
        return res
          .status(404)
          .json({error: 'Launch kit directory not found.'});
      }

      const zip = new JSZip();
      const rootFolder = zip.folder('telechat');
      if (rootFolder) {
        await addFolderToZip(rootFolder, telechatDir);
      }

      const buffer = await zip.generateAsync({
        type: 'nodebuffer',
        compression: 'DEFLATE',
      });
      res.setHeader('Content-Type', 'application/zip');
      res.setHeader(
        'Content-Disposition',
        'attachment; filename="telechat-complete-launch-kit.zip"',
      );
      return res.send(buffer);
    } catch (err) {
      console.error('Zip generation error:', err);
      return res
        .status(500)
        .json({error: 'Unable to package TeleChat launch kit.'});
    }
  });

  // --- VITE / STATIC SPA SERVING ---
  if (!IS_PROD) {
    const {createServer: createViteServer} = await import('vite');
    const vite = await createViteServer({
      server: {middlewareMode: true},
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`TeleChat server running on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start TeleChat server:', err);
  process.exit(1);
});
