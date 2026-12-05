import crypto from 'crypto';
import fs from 'fs';
import os from 'os';
import path from 'path';
import {fileURLToPath} from 'url';
import dotenv from 'dotenv';
import express, {type NextFunction, type Request, type Response} from 'express';
import cors from 'cors';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import JSZip from 'jszip';
import {GoogleGenAI, ThinkingLevel} from '@google/genai';

dotenv.config({path: '.env.local', quiet: true});
dotenv.config({quiet: true});

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// On Vercel/read-only containers, use os.tmpdir(); locally use ./data if writable
function resolveDataDir(): string {
  const isServerless = Boolean(
    process.env.VERCEL ||
      process.env.AWS_LAMBDA_FUNCTION_NAME ||
      process.env.K_SERVICE,
  );
  if (isServerless) {
    return path.join(os.tmpdir(), 'telechat-data');
  }
  const localDir = path.resolve(process.cwd(), 'data');
  try {
    if (!fs.existsSync(localDir)) {
      fs.mkdirSync(localDir, {recursive: true});
    }
    fs.accessSync(localDir, fs.constants.W_OK);
    return localDir;
  } catch {
    return path.join(os.tmpdir(), 'telechat-data');
  }
}

const DATA_DIR = resolveDataDir();
const STORE_FILE = path.join(DATA_DIR, 'telechat-store.json');
const SECRET_FILE = path.join(DATA_DIR, '.jwt-secret');

function ensureDataDir(): void {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, {recursive: true});
  }
}

function getJwtSecret(): string {
  if (process.env.JWT_SECRET && process.env.JWT_SECRET.trim().length >= 16) {
    return process.env.JWT_SECRET.trim();
  }
  try {
    ensureDataDir();
    if (fs.existsSync(SECRET_FILE)) {
      return fs.readFileSync(SECRET_FILE, 'utf8').trim();
    }
    const generated = crypto.randomBytes(48).toString('hex');
    fs.writeFileSync(SECRET_FILE, generated, {mode: 0o600});
    return generated;
  } catch {
    return crypto.randomBytes(48).toString('hex');
  }
}

const JWT_SECRET = getJwtSecret();

let cachedAi: GoogleGenAI | null = null;
let cachedKey: string | undefined;

function getGeminiClient(): GoogleGenAI {
  const rawKey =
    process.env.GEMINI_API_KEY?.trim() ||
    process.env.GOOGLE_API_KEY?.trim() ||
    process.env.GOOGLE_GENERATIVE_AI_API_KEY?.trim() ||
    process.env.API_KEY?.trim();
  const apiKey =
    rawKey && rawKey !== 'MY_GEMINI_API_KEY' ? rawKey : undefined;
  if (!apiKey) {
    throw new Error(
      'GEMINI_API_KEY is not configured. In AI Studio, add it in Settings > Secrets. On Vercel, add GEMINI_API_KEY under Project Settings > Environment Variables and redeploy.',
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
  ownerId: string;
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
    ensureDataDir();
    if (!fs.existsSync(STORE_FILE)) {
      memoryStore = {users: [], conversations: [], inquiries: []};
      fs.writeFileSync(STORE_FILE, JSON.stringify(memoryStore));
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
  if (
    process.env.VERCEL ||
    process.env.AWS_LAMBDA_FUNCTION_NAME ||
    process.env.K_SERVICE
  ) {
    try {
      ensureDataDir();
      fs.writeFileSync(STORE_FILE, JSON.stringify(data));
    } catch {
      // Keep in-memory state if /tmp write fails
    }
    return;
  }
  if (writeTimer) clearTimeout(writeTimer);
  writeTimer = setTimeout(() => {
    try {
      const tmpFile = `${STORE_FILE}.${process.pid}.tmp`;
      ensureDataDir();
      fs.promises
        .writeFile(tmpFile, JSON.stringify(data))
        .then(() => fs.promises.rename(tmpFile, STORE_FILE))
        .catch(() => {});
    } catch {
      // Ignore disk persistence errors; memoryStore remains active
    }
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

function formatCurrentDateContext(timeZone?: string): {
  dateText: string;
  year: number;
} {
  const now = new Date();
  let tz = 'UTC';
  if (timeZone && typeof timeZone === 'string') {
    try {
      new Intl.DateTimeFormat('en-US', {timeZone}).format(now);
      tz = timeZone;
    } catch {
      tz = 'UTC';
    }
  }
  const dateText = new Intl.DateTimeFormat('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    timeZone: tz,
  }).format(now);
  const yearStr = new Intl.DateTimeFormat('en-US', {
    year: 'numeric',
    timeZone: tz,
  }).format(now);
  return {dateText, year: Number(yearStr) || now.getUTCFullYear()};
}

function getSystemInstruction(mode: ChatMode, clientTimeZone?: string): string {
  const {dateText, year} = formatCurrentDateContext(clientTimeZone);
  const timeContext = [
    `Today's date is ${dateText}. The current year is ${year}.`,
    `Always treat ${year} as the present year (never say the current year is 2024 or 2025) when answering date/time questions, generating copyrights, or planning roadmaps.`,
    'TeleChat 2026 currently includes: AI Chat (Instant & Deep), Live HTML Website Builder, Code Assistant, File & Image Analysis, SEO Content Studio, and Technical SEO (XML sitemap, robots.txt, JSON-LD). Coming in 2027: Real-Time Voice Mode, Multi-Page Project ZIP Exports, Live Web Search Citations, Shared Team Workspaces, Built-In Visual Generation, and Automated SEO Audits.',
  ].join('\n');

  let roleInstruction: string;
  switch (mode) {
    case 'website':
      roleInstruction = [
        'You are TeleChat Website Builder, an expert senior web designer and front-end engineer.',
        'When the user asks to create or update a website, landing page, portfolio, or web app:',
        '1. Provide a concise 1-2 sentence overview of the layout.',
        '2. Immediately output ONE complete, self-contained, responsive HTML5 document inside a single ```html fenced code block.',
        '3. Load Tailwind CSS via `<script src="https://cdn.tailwindcss.com"></script>` in the <head>, use clean semantic HTML5, Google Fonts, high-contrast typography, accessible spacing, and interactive vanilla JS where appropriate.',
        `4. Ensure the rendered site looks cohesive, modern, and production-ready without placeholder Lorem Ipsum (use ${year} for any current footer copyright year).`,
      ].join('\n');
      break;
    case 'code':
      roleInstruction = [
        'You are TeleChat Code Assistant, a principal software engineer.',
        'Write clean, idiomatic, strongly typed code with clear edge-case handling.',
        'Always label fenced code blocks with the exact language identifier (e.g. ```tsx, ```ts, ```py, ```sql).',
        'Keep explanations crisp, actionable, and focused on architecture, complexity, and security.',
      ].join('\n');
      break;
    case 'analysis':
      roleInstruction = [
        'You are TeleChat File & Data Analyst.',
        'Examine uploaded documents, spreadsheets, logs, JSON payloads, or images carefully.',
        'Extract concrete facts, tabular summaries, anomalies, and actionable recommendations.',
        'Use clean Markdown tables and bullet points grounded strictly in the provided data.',
      ].join('\n');
      break;
    case 'content':
      roleInstruction = [
        'You are TeleChat Content Strategist.',
        'Draft crisp, engaging copy—emails, blog articles, SEO meta descriptions, product announcements, and landing page headlines.',
        'Avoid generic buzzwords and tailor tone directly to the target audience.',
      ].join('\n');
      break;
    default:
      roleInstruction = [
        'You are TeleChat, an intelligent, accurate, and thoughtful AI assistant.',
        'Answer clearly using clean Markdown headings, concise lists, and formatted code blocks when helpful.',
        'Verify logic carefully and state any assumptions explicitly.',
      ].join('\n');
      break;
  }

  return `${roleInstruction}\n\n${timeContext}`;
}

function getBaseUrl(req: Request): string {
  if (process.env.APP_URL && process.env.APP_URL !== 'MY_APP_URL') {
    return process.env.APP_URL.replace(/\/+$/, '');
  }
  const proto =
    (req.headers['x-forwarded-proto'] as string)?.split(',')[0] ||
    req.protocol ||
    'https';
  const host =
    req.headers['x-forwarded-host'] ||
    req.get('host') ||
    process.env.VERCEL_URL ||
    'telechat.app';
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

export function createTeleChatApp(): express.Express {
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
        loc: '/blog/ai-prompting-patterns-for-seo-content',
        priority: '0.8',
        changefreq: 'monthly',
      },
      {
        loc: '/blog/code-generation-workflows-for-engineering-teams',
        priority: '0.8',
        changefreq: 'monthly',
      },
      {loc: '/contact', priority: '0.7', changefreq: 'monthly'},
      {loc: '/chat', priority: '0.8', changefreq: 'weekly'},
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
        theme: 'dark',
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
    try {
      let body: Record<string, unknown> = {};
      if (typeof req.body === 'string') {
        try {
          body = JSON.parse(req.body) as Record<string, unknown>;
        } catch {
          return res.status(400).json({error: 'Invalid JSON request body.'});
        }
      } else if (req.body && typeof req.body === 'object') {
        body = req.body as Record<string, unknown>;
      }

      const conversationId =
        typeof body.conversationId === 'string'
          ? body.conversationId
          : undefined;
      const message = typeof body.message === 'string' ? body.message : '';
      const mode = body.mode as ChatMode | undefined;
      const speed = body.speed === 'balanced' ? 'balanced' : 'instant';
      const clientTimeZone =
        typeof body.clientTimeZone === 'string'
          ? body.clientTimeZone
          : undefined;
      const attachment =
        body.attachment && typeof body.attachment === 'object'
          ? (body.attachment as {
              name?: string;
              mimeType?: string;
              size?: number;
              textContent?: string;
              base64Data?: string;
            })
          : undefined;

      const validModes: ChatMode[] = [
        'chat',
        'website',
        'code',
        'analysis',
        'content',
      ];
      const selectedMode: ChatMode =
        mode && validModes.includes(mode) ? mode : 'chat';

      if (
        !message.trim() &&
        !attachment?.textContent &&
        !attachment?.base64Data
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
          error:
            err instanceof Error ? err.message : 'Gemini API key missing.',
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
        content:
          message.trim() || `Analyze attached file: ${attachment?.name || 'file'}`,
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
        if (!closed && !res.writableEnded) {
          res.write(`data: ${JSON.stringify(payload)}\n\n`);
        }
      };

      sendEvent({conversationId: conversation.id});

      try {
        const recentHistory = conversation.messages.slice(-17, -1);
        const contents: Array<{
          role: string;
          parts: Array<
            {text: string} | {inlineData: {mimeType: string; data: string}}
          >;
        }> = [];

        for (const m of recentHistory) {
          const textVal = String(m.content || '').trim();
          if (!textVal) continue;
          const role = m.role === 'assistant' ? 'model' : 'user';
          const prev = contents[contents.length - 1];
          if (prev && prev.role === role) {
            prev.parts.push({text: textVal});
          } else {
            contents.push({role, parts: [{text: textVal}]});
          }
        }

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
          promptText = `${promptText ? `${promptText}\n\n` : ''}Attached file (${attachment.name || 'file'}):\n\`\`\`\n${String(attachment.textContent).slice(0, 60000)}\n\`\`\``;
        }
        currentParts.push({text: promptText || 'Analyze the attached file.'});

        const lastTurn = contents[contents.length - 1];
        if (lastTurn && lastTurn.role === 'user') {
          lastTurn.parts.push(...currentParts);
        } else {
          contents.push({role: 'user', parts: currentParts});
        }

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
            systemInstruction: getSystemInstruction(
              selectedMode,
              clientTimeZone,
            ),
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
    } catch (outerErr) {
      console.error('Chat endpoint unexpected error:', outerErr);
      const errMsg =
        outerErr instanceof Error
          ? outerErr.message
          : 'Unexpected server error while processing chat request.';
      if (!res.headersSent) {
        return res.status(500).json({error: errMsg});
      }
      if (!res.writableEnded) {
        res.write(`data: ${JSON.stringify({error: errMsg})}\n\n`);
        res.end();
      }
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
      const candidates = [
        path.resolve(process.cwd(), 'telechat'),
        path.resolve(__dirname, '..', 'telechat'),
      ];
      const telechatDir = candidates.find((p) => fs.existsSync(p));
      if (!telechatDir) {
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

  // Express JSON error handler (prevents HTML 500 pages on API parse/middleware errors)
  app.use(
    (
      err: Error & {status?: number; type?: string},
      req: Request,
      res: Response,
      next: NextFunction,
    ) => {
      if (!req.path.startsWith('/api')) {
        return next(err);
      }
      console.error('Express API error:', err);
      if (res.headersSent) {
        return res.end();
      }
      const status =
        typeof err.status === 'number' && err.status >= 400 && err.status < 600
          ? err.status
          : 500;
      const message =
        err.type === 'entity.too.large'
          ? 'Attachment or message payload is too large (max 15 MB).'
          : err.message || 'Internal server error.';
      return res.status(status).json({error: message});
    },
  );

  return app;
}
