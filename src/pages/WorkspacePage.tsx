import React, {useCallback, useEffect, useMemo, useRef, useState} from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import {
  ArrowUp,
  Check,
  ChevronDown,
  Code2,
  Copy,
  Download,
  FileSearch,
  Globe,
  LogOut,
  Menu,
  MessageSquare,
  Moon,
  PanelLeftClose,
  PanelLeftOpen,
  PanelRightClose,
  PanelRightOpen,
  Paperclip,
  PenTool,
  RotateCcw,
  Settings,
  Smartphone,
  Square,
  SquarePen,
  Sun,
  Trash2,
  X,
  Zap,
} from 'lucide-react';
import {useApp} from '../context/AppContext';
import {
  deleteConversation,
  fetchConversationDetail,
  fetchConversations,
  streamChatMessage,
  updateUserPreferences,
} from '../lib/api';
import {usePageSeo} from '../lib/seo';
import type {
  AttachmentPayload,
  ChatMessage,
  ChatMode,
  ConversationSummary,
} from '../types/telechat';

const WORKSPACE_MODES: Array<{
  id: ChatMode;
  label: string;
  description: string;
  icon: typeof MessageSquare;
}> = [
  {
    id: 'chat',
    label: 'TeleChat',
    description: 'General assistant & reasoning',
    icon: MessageSquare,
  },
  {
    id: 'website',
    label: 'Website Builder',
    description: 'Live HTML + Tailwind preview',
    icon: Globe,
  },
  {
    id: 'code',
    label: 'Code Assistant',
    description: 'Write, debug & refactor',
    icon: Code2,
  },
  {
    id: 'analysis',
    label: 'File Analyst',
    description: 'Inspect docs, CSVs & images',
    icon: FileSearch,
  },
  {
    id: 'content',
    label: 'Writing & SEO',
    description: 'Articles, emails & ASO copy',
    icon: PenTool,
  },
];

const EMPTY_CHIPS: Array<{
  label: string;
  mode: ChatMode;
  prompt: string;
  icon: typeof Globe;
}> = [
  {
    label: 'Create a website',
    mode: 'website',
    icon: Globe,
    prompt:
      'Build a clean modern landing page for an architectural studio called Nordform with hero, gallery, and contact section.',
  },
  {
    label: 'Write code',
    mode: 'code',
    icon: Code2,
    prompt:
      'Write a clean TypeScript Express rate-limiter middleware with sliding window support.',
  },
  {
    label: 'Analyze a file',
    mode: 'analysis',
    icon: FileSearch,
    prompt: 'Attach a file or image using the paperclip button.',
  },
  {
    label: 'Help me write',
    mode: 'content',
    icon: PenTool,
    prompt:
      'Draft a crisp product launch announcement email for a new AI productivity app.',
  },
];

function groupConversationsByDate(list: ConversationSummary[]) {
  const now = new Date();
  const startOfToday = new Date(
    now.getFullYear(),
    now.getMonth(),
    now.getDate(),
  ).getTime();
  const startOfYesterday = startOfToday - 86_400_000;
  const startOfWeek = startOfToday - 7 * 86_400_000;

  const groups: Array<{label: string; items: ConversationSummary[]}> = [
    {label: 'Today', items: []},
    {label: 'Yesterday', items: []},
    {label: 'Previous 7 Days', items: []},
    {label: 'Older', items: []},
  ];

  for (const item of list) {
    const ts = new Date(item.updatedAt).getTime();
    if (ts >= startOfToday) groups[0].items.push(item);
    else if (ts >= startOfYesterday) groups[1].items.push(item);
    else if (ts >= startOfWeek) groups[2].items.push(item);
    else groups[3].items.push(item);
  }

  return groups.filter((g) => g.items.length > 0);
}

function extractHtmlBlock(markdown: string): string | null {
  const htmlMatch = markdown.match(/```html\s*([\s\S]*?)```/i);
  if (htmlMatch?.[1]) {
    return htmlMatch[1].trim();
  }
  const genericDocMatch = markdown.match(
    /```[a-z]*\s*(<!doctype html[\s\S]*?<\/html>)/i,
  );
  if (genericDocMatch?.[1]) {
    return genericDocMatch[1].trim();
  }
  return null;
}

function CodeBlock({
  className,
  children,
}: {
  className?: string;
  children?: React.ReactNode;
}) {
  const [copied, setCopied] = useState(false);
  const codeText = String(children ?? '').replace(/\n$/, '');
  const match = /language-(\w+)/.exec(className || '');
  const isBlock = Boolean(match) || codeText.includes('\n');

  if (!isBlock) {
    return (
      <code className="rounded bg-black/10 px-1.5 py-0.5 font-mono text-[0.87em] dark:bg-white/10">
        {children}
      </code>
    );
  }

  return (
    <div className="my-3 overflow-hidden rounded-xl border border-zinc-200 bg-[#0d0d0d] dark:border-white/10">
      <div className="flex items-center justify-between bg-[#1b1b1b] px-4 py-2 text-xs text-zinc-400">
        <span className="font-mono lowercase">{match?.[1] || 'code'}</span>
        <button
          type="button"
          onClick={() => {
            navigator.clipboard.writeText(codeText);
            setCopied(true);
            setTimeout(() => setCopied(false), 1500);
          }}
          className="inline-flex items-center gap-1.5 rounded px-2 py-0.5 text-zinc-300 hover:bg-white/10"
        >
          {copied ? (
            <>
              <Check className="h-3.5 w-3.5 text-emerald-400" />
              <span>Copied</span>
            </>
          ) : (
            <>
              <Copy className="h-3.5 w-3.5" />
              <span>Copy code</span>
            </>
          )}
        </button>
      </div>
      <pre className="overflow-x-auto p-4 font-mono text-[13px] leading-relaxed text-zinc-100">
        <code>{codeText}</code>
      </pre>
    </div>
  );
}

export function WorkspacePage() {
  usePageSeo('/');
  const {
    navigate,
    user,
    logout,
    theme,
    toggleTheme,
    language,
    setLanguage,
    pendingPrompt,
    setPendingPrompt,
  } = useApp();

  const [desktopSidebarOpen, setDesktopSidebarOpen] = useState(true);
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const [modelMenuOpen, setModelMenuOpen] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);

  const [conversations, setConversations] = useState<ConversationSummary[]>([]);
  const [activeId, setActiveId] = useState<string | undefined>(undefined);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [mode, setMode] = useState<ChatMode>('chat');
  const [speed, setSpeed] = useState<'instant' | 'balanced'>('instant');
  const [input, setInput] = useState('');
  const [attachment, setAttachment] = useState<AttachmentPayload | null>(null);
  const [streaming, setStreaming] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [previewHtml, setPreviewHtml] = useState<string | null>(null);
  const [showPreviewPane, setShowPreviewPane] = useState(true);

  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const inputRef = useRef<HTMLTextAreaElement | null>(null);
  const messagesEndRef = useRef<HTMLDivElement | null>(null);
  const abortRef = useRef<AbortController | null>(null);

  const loadHistory = useCallback(async () => {
    try {
      const {conversations: list} = await fetchConversations();
      setConversations(list);
    } catch {
      // ignore initial error
    }
  }, []);

  useEffect(() => {
    loadHistory();
  }, [loadHistory, user?.id]);

  useEffect(() => {
    const assistantMessages = [...messages].reverse();
    for (const msg of assistantMessages) {
      if (msg.role === 'assistant') {
        const html = extractHtmlBlock(msg.content);
        if (html) {
          setPreviewHtml(html);
          return;
        }
      }
    }
    setPreviewHtml(null);
  }, [messages]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({behavior: 'auto'});
  }, [messages.length, streaming]);

  // Auto-resize textarea like ChatGPT
  useEffect(() => {
    const el = inputRef.current;
    if (!el) return;
    el.style.height = 'auto';
    el.style.height = `${Math.min(el.scrollHeight, 180)}px`;
  }, [input]);

  const stopGeneration = useCallback(() => {
    abortRef.current?.abort();
    abortRef.current = null;
    setStreaming(false);
  }, []);

  const sendPrompt = useCallback(
    async (
      promptText: string,
      chosenMode: ChatMode,
      attached?: AttachmentPayload | null,
      existingConvoId?: string,
    ) => {
      if (streaming) return;
      if (!promptText.trim() && !attached) return;

      setError(null);
      setStreaming(true);

      const controller = new AbortController();
      abortRef.current = controller;

      const userTempId = `u_${Date.now()}`;
      const assistantTempId = `a_${Date.now()}`;

      const userMsg: ChatMessage = {
        id: userTempId,
        role: 'user',
        content:
          promptText.trim() || `Analyze attached file: ${attached?.name}`,
        mode: chosenMode,
        attachment: attached
          ? {
              name: attached.name,
              mimeType: attached.mimeType,
              size: attached.size,
            }
          : undefined,
        createdAt: new Date().toISOString(),
      };

      const assistantPlaceholder: ChatMessage = {
        id: assistantTempId,
        role: 'assistant',
        content: '',
        mode: chosenMode,
        createdAt: new Date().toISOString(),
      };

      setMessages((prev) => [...prev, userMsg, assistantPlaceholder]);
      setInput('');
      setAttachment(null);

      try {
        await streamChatMessage({
          conversationId: existingConvoId,
          message: promptText,
          mode: chosenMode,
          speed,
          attachment: attached || undefined,
          signal: controller.signal,
          onStart: (convoId) => {
            if (!existingConvoId) {
              setActiveId(convoId);
            }
          },
          onChunk: (chunk, convoId) => {
            if (convoId && !existingConvoId) {
              setActiveId(convoId);
            }
            setMessages((prev) =>
              prev.map((m) =>
                m.id === assistantTempId
                  ? {...m, content: m.content + chunk}
                  : m,
              ),
            );
          },
          onDone: (convo) => {
            setActiveId(convo.id);
            setMessages(convo.messages);
            if (chosenMode === 'website') {
              setShowPreviewPane(true);
            }
            loadHistory();
          },
        });
      } catch (err) {
        if ((err as Error)?.name === 'AbortError') {
          loadHistory();
        } else {
          const msg =
            err instanceof Error
              ? err.message
              : 'Unable to reach TeleChat API.';
          setError(msg);
          setMessages((prev) =>
            prev.filter(
              (m) => m.id !== assistantTempId || m.content.trim().length > 0,
            ),
          );
        }
      } finally {
        abortRef.current = null;
        setStreaming(false);
        setTimeout(() => inputRef.current?.focus(), 20);
      }
    },
    [streaming, speed, loadHistory],
  );

  useEffect(() => {
    if (pendingPrompt) {
      const next = pendingPrompt;
      setPendingPrompt(null);
      setMode(next.mode);
      setActiveId(undefined);
      setMessages([]);
      sendPrompt(next.text, next.mode, null, undefined);
    }
  }, [pendingPrompt, setPendingPrompt, sendPrompt]);

  const handleSelectConversation = async (id: string) => {
    setMobileSidebarOpen(false);
    setError(null);
    try {
      const {conversation} = await fetchConversationDetail(id);
      setActiveId(conversation.id);
      setMode(conversation.mode);
      setMessages(conversation.messages);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : 'Could not load conversation.',
      );
    }
  };

  const handleNewChat = (targetMode?: ChatMode) => {
    stopGeneration();
    setActiveId(undefined);
    setMessages([]);
    setPreviewHtml(null);
    setError(null);
    if (targetMode) setMode(targetMode);
    setMobileSidebarOpen(false);
    setTimeout(() => inputRef.current?.focus(), 20);
  };

  const handleDeleteConversation = async (
    e: React.MouseEvent,
    id: string,
  ) => {
    e.stopPropagation();
    try {
      await deleteConversation(id);
      if (activeId === id) {
        handleNewChat();
      }
      loadHistory();
    } catch {
      // ignore
    }
  };

  const handleRegenerateLast = () => {
    if (streaming || messages.length === 0) return;
    const lastUser = [...messages].reverse().find((m) => m.role === 'user');
    if (lastUser) {
      sendPrompt(lastUser.content, mode, null, activeId);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    e.target.value = '';

    if (file.size > 5 * 1024 * 1024) {
      setError('Please select a file smaller than 5 MB.');
      return;
    }

    const isImage = file.type.startsWith('image/');
    const reader = new FileReader();
    reader.onload = () => {
      if (isImage) {
        const result = String(reader.result || '');
        const base64 = result.includes(',') ? result.split(',')[1] : result;
        setAttachment({
          name: file.name,
          mimeType: file.type,
          size: file.size,
          base64Data: base64,
        });
      } else {
        setAttachment({
          name: file.name,
          mimeType: file.type || 'text/plain',
          size: file.size,
          textContent: String(reader.result || ''),
        });
      }
      setMode('analysis');
    };
    if (isImage) {
      reader.readAsDataURL(file);
    } else {
      reader.readAsText(file);
    }
  };

  const handleDownloadHtml = () => {
    if (!previewHtml) return;
    const blob = new Blob([previewHtml], {type: 'text/html;charset=utf-8'});
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'telechat-website.html';
    a.click();
    URL.revokeObjectURL(url);
  };

  const groupedHistory = useMemo(
    () => groupConversationsByDate(conversations),
    [conversations],
  );

  const activeModeObj =
    WORKSPACE_MODES.find((m) => m.id === mode) || WORKSPACE_MODES[0];

  const markdownComponents = useMemo(
    () => ({
      code({
        className,
        children,
      }: {
        className?: string;
        children?: React.ReactNode;
      }) {
        return <CodeBlock className={className}>{children}</CodeBlock>;
      },
    }),
    [],
  );

  const isEmpty = messages.length === 0;
  const userInitials = user?.name
    ? user.name
        .split(' ')
        .map((n) => n[0])
        .join('')
        .slice(0, 2)
        .toUpperCase()
    : 'TC';

  const composerElement = (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        sendPrompt(input, mode, attachment, activeId);
      }}
      className="w-full max-w-[48rem] mx-auto"
    >
      <div className="rounded-[26px] border border-zinc-200 bg-[#f4f4f4] px-3 py-2.5 shadow-xs transition-colors focus-within:border-zinc-300 dark:border-white/10 dark:bg-[#2f2f2f] dark:focus-within:border-white/20">
        {attachment && (
          <div className="mb-2 flex items-center justify-between rounded-xl border border-zinc-200 bg-white px-3 py-1.5 text-xs dark:border-white/10 dark:bg-[#212121]">
            <span className="truncate font-medium">
              {attachment.name} (
              {Math.max(1, Math.round(attachment.size / 1024))} KB)
            </span>
            <button
              type="button"
              aria-label="Remove attachment"
              onClick={() => setAttachment(null)}
              className="text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-100"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        )}

        <textarea
          ref={inputRef}
          rows={1}
          autoFocus
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' && !e.shiftKey) {
              e.preventDefault();
              sendPrompt(input, mode, attachment, activeId);
            }
          }}
          placeholder={
            mode === 'website'
              ? 'Describe a website to build...'
              : 'Message TeleChat'
          }
          className="w-full resize-none bg-transparent px-2 py-1 text-[15px] leading-6 text-zinc-900 placeholder:text-zinc-500 focus:outline-none dark:text-zinc-100 dark:placeholder:text-zinc-400"
        />

        <div className="mt-1.5 flex items-center justify-between gap-2 px-1">
          <div className="flex items-center gap-1.5">
            <input
              ref={fileInputRef}
              type="file"
              accept=".txt,.md,.csv,.json,.js,.ts,.tsx,.py,.html,.css,image/png,image/jpeg,image/webp"
              onChange={handleFileChange}
              className="hidden"
            />
            <button
              type="button"
              aria-label="Attach file or image"
              onClick={() => fileInputRef.current?.click()}
              className="inline-flex h-8 w-8 items-center justify-center rounded-full text-zinc-600 transition-colors hover:bg-black/5 dark:text-zinc-300 dark:hover:bg-white/10"
            >
              <Paperclip className="h-4 w-4" />
            </button>

            {mode !== 'chat' && (
              <button
                type="button"
                onClick={() => setMode('chat')}
                className="inline-flex items-center gap-1 rounded-full bg-black/5 px-2.5 py-1 text-xs font-medium text-zinc-700 hover:bg-black/10 dark:bg-white/10 dark:text-zinc-200 dark:hover:bg-white/15"
              >
                <span>{activeModeObj.label}</span>
                <X className="h-3 w-3" />
              </button>
            )}
          </div>

          <div className="flex items-center gap-2">
            {streaming ? (
              <button
                type="button"
                onClick={stopGeneration}
                aria-label="Stop generating"
                className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-zinc-900 text-white hover:bg-zinc-700 dark:bg-white dark:text-zinc-900 dark:hover:bg-zinc-200"
              >
                <Square className="h-3.5 w-3.5 fill-current" />
              </button>
            ) : (
              <button
                type="submit"
                disabled={!input.trim() && !attachment}
                aria-label="Send message"
                className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-zinc-950 text-white transition-opacity hover:opacity-90 disabled:opacity-30 dark:bg-white dark:text-zinc-950"
              >
                <ArrowUp className="h-4 w-4" />
              </button>
            )}
          </div>
        </div>
      </div>
    </form>
  );

  return (
    <div className="flex h-screen overflow-hidden bg-white text-zinc-900 dark:bg-[#212121] dark:text-[#ececec]">
      {/* Mobile Sidebar Backdrop */}
      {mobileSidebarOpen && (
        <div
          onClick={() => setMobileSidebarOpen(false)}
          className="fixed inset-0 z-30 bg-black/50 lg:hidden"
        />
      )}

      {/* Left Sidebar — Classic ChatGPT Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-40 flex w-[260px] shrink-0 flex-col bg-[#f9f9f9] transition-all duration-150 lg:static dark:bg-[#171717] ${
          mobileSidebarOpen ? 'translate-x-0' : '-translate-x-full'
        } ${
          desktopSidebarOpen
            ? 'lg:translate-x-0'
            : 'lg:w-0 lg:overflow-hidden lg:opacity-0'
        }`}
      >
        {/* Top Sidebar Row */}
        <div className="flex h-14 items-center justify-between px-3">
          <button
            type="button"
            aria-label="Collapse sidebar"
            onClick={() => {
              setDesktopSidebarOpen(false);
              setMobileSidebarOpen(false);
            }}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-zinc-600 hover:bg-black/5 dark:text-zinc-400 dark:hover:bg-white/10"
          >
            <PanelLeftClose className="h-5 w-5" />
          </button>

          <button
            type="button"
            aria-label="New chat"
            onClick={() => handleNewChat('chat')}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-zinc-600 hover:bg-black/5 dark:text-zinc-400 dark:hover:bg-white/10"
          >
            <SquarePen className="h-5 w-5" />
          </button>
        </div>

        {/* GPTs / Modes List */}
        <div className="px-2 pb-2 space-y-0.5">
          {WORKSPACE_MODES.map((item) => {
            const Icon = item.icon;
            const active = mode === item.id && isEmpty;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setMode(item.id);
                  setMobileSidebarOpen(false);
                  inputRef.current?.focus();
                }}
                className={`flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-sm transition-colors ${
                  active
                    ? 'bg-black/5 font-medium text-zinc-950 dark:bg-white/10 dark:text-white'
                    : 'text-zinc-700 hover:bg-black/5 dark:text-zinc-300 dark:hover:bg-white/10'
                }`}
              >
                <Icon className="h-4 w-4 shrink-0 opacity-80" />
                <span className="truncate">{item.label}</span>
              </button>
            );
          })}
        </div>

        {/* Date-Grouped Conversation History */}
        <div className="flex-1 overflow-y-auto px-2 py-2">
          {groupedHistory.length === 0 ? (
            <p className="px-2.5 py-4 text-xs text-zinc-500 dark:text-zinc-500">
              No previous chats yet.
            </p>
          ) : (
            <div className="space-y-4">
              {groupedHistory.map((group) => (
                <div key={group.label}>
                  <p className="mb-1 px-2.5 text-[11px] font-semibold text-zinc-500 dark:text-zinc-500">
                    {group.label}
                  </p>
                  <div className="space-y-0.5">
                    {group.items.map((c) => {
                      const isActive = c.id === activeId;
                      return (
                        <div
                          key={c.id}
                          role="button"
                          tabIndex={0}
                          onClick={() => handleSelectConversation(c.id)}
                          onKeyDown={(e) => {
                            if (e.key === 'Enter') handleSelectConversation(c.id);
                          }}
                          className={`group flex cursor-pointer items-center justify-between gap-2 rounded-lg px-2.5 py-2 text-[13px] transition-colors ${
                            isActive
                              ? 'bg-black/10 font-medium text-zinc-950 dark:bg-white/10 dark:text-white'
                              : 'text-zinc-700 hover:bg-black/5 dark:text-zinc-300 dark:hover:bg-white/10'
                          }`}
                        >
                          <span className="truncate">{c.title}</span>
                          <button
                            type="button"
                            aria-label={`Delete ${c.title}`}
                            onClick={(e) => handleDeleteConversation(e, c.id)}
                            className="opacity-0 group-hover:opacity-100 text-zinc-400 hover:text-red-500 shrink-0"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Sidebar Footer: Platform & User Account */}
        <div className="border-t border-zinc-200/80 p-2 space-y-0.5 dark:border-white/10">
          <button
            type="button"
            onClick={() => navigate('/launch-kit')}
            className="flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-xs font-medium text-zinc-600 hover:bg-black/5 dark:text-zinc-400 dark:hover:bg-white/10"
          >
            <Smartphone className="h-4 w-4 shrink-0" />
            <span className="truncate">Mobile Apps & Store Kit</span>
          </button>

          <button
            type="button"
            onClick={() => setSettingsOpen(true)}
            className="flex w-full items-center justify-between rounded-lg px-2 py-2 text-sm hover:bg-black/5 dark:hover:bg-white/10"
          >
            <span className="flex items-center gap-2.5 min-w-0">
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-zinc-900 text-xs font-semibold text-white dark:bg-zinc-100 dark:text-zinc-900">
                {userInitials}
              </span>
              <span className="truncate text-sm font-medium">
                {user ? user.name : 'TeleChat Guest'}
              </span>
            </span>
            <Settings className="h-4 w-4 shrink-0 text-zinc-500" />
          </button>
        </div>
      </aside>

      {/* Main Chat Canvas */}
      <div className="flex min-w-0 flex-1 flex-col">
        {/* Clean Minimal ChatGPT Top Bar */}
        <header className="relative flex h-14 shrink-0 items-center justify-between px-3 sm:px-4">
          <div className="flex items-center gap-1.5">
            {/* Mobile Hamburger */}
            <button
              type="button"
              aria-label="Open sidebar"
              onClick={() => setMobileSidebarOpen(true)}
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-zinc-600 hover:bg-black/5 lg:hidden dark:text-zinc-300 dark:hover:bg-white/10"
            >
              <Menu className="h-5 w-5" />
            </button>

            {/* Desktop Expand Sidebar when collapsed */}
            {!desktopSidebarOpen && (
              <div className="hidden lg:flex items-center gap-1">
                <button
                  type="button"
                  aria-label="Expand sidebar"
                  onClick={() => setDesktopSidebarOpen(true)}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-zinc-600 hover:bg-black/5 dark:text-zinc-300 dark:hover:bg-white/10"
                >
                  <PanelLeftOpen className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  aria-label="New chat"
                  onClick={() => handleNewChat('chat')}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-zinc-600 hover:bg-black/5 dark:text-zinc-300 dark:hover:bg-white/10"
                >
                  <SquarePen className="h-5 w-5" />
                </button>
              </div>
            )}

            {/* ChatGPT-style Model Picker Dropdown */}
            <div className="relative">
              <button
                type="button"
                onClick={() => setModelMenuOpen((o) => !o)}
                className="inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-base font-semibold tracking-tight text-zinc-800 hover:bg-black/5 dark:text-zinc-100 dark:hover:bg-white/10"
              >
                <span>TeleChat</span>
                <span className="text-sm font-normal text-zinc-500 dark:text-zinc-400">
                  {speed === 'instant' ? 'Fast' : 'Deep'}
                </span>
                <ChevronDown className="h-4 w-4 text-zinc-500" />
              </button>

              {modelMenuOpen && (
                <>
                  <div
                    onClick={() => setModelMenuOpen(false)}
                    className="fixed inset-0 z-20"
                  />
                  <div className="absolute left-0 top-full z-30 mt-1.5 w-64 rounded-2xl border border-zinc-200 bg-white p-1.5 shadow-lg dark:border-white/10 dark:bg-[#2f2f2f]">
                    <button
                      type="button"
                      onClick={() => {
                        setSpeed('instant');
                        setModelMenuOpen(false);
                      }}
                      className="flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-left hover:bg-black/5 dark:hover:bg-white/10"
                    >
                      <div>
                        <p className="flex items-center gap-1.5 text-sm font-semibold">
                          <Zap className="h-3.5 w-3.5 text-blue-500" />
                          <span>TeleChat Fast</span>
                        </p>
                        <p className="text-xs text-zinc-500 dark:text-zinc-400">
                          Instant everyday chat & quick answers
                        </p>
                      </div>
                      {speed === 'instant' && <Check className="h-4 w-4" />}
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        setSpeed('balanced');
                        setModelMenuOpen(false);
                      }}
                      className="flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-left hover:bg-black/5 dark:hover:bg-white/10"
                    >
                      <div>
                        <p className="text-sm font-semibold">TeleChat Deep</p>
                        <p className="text-xs text-zinc-500 dark:text-zinc-400">
                          Higher reasoning for websites & code
                        </p>
                      </div>
                      {speed === 'balanced' && <Check className="h-4 w-4" />}
                    </button>
                  </div>
                </>
              )}
            </div>
          </div>

          {/* Right Utilities */}
          <div className="flex items-center gap-2">
            {previewHtml && (
              <button
                type="button"
                onClick={() => setShowPreviewPane((s) => !s)}
                className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-200 px-3 py-1.5 text-xs font-medium hover:bg-black/5 dark:border-white/15 dark:hover:bg-white/10"
              >
                {showPreviewPane ? (
                  <>
                    <PanelRightClose className="h-3.5 w-3.5" />
                    <span className="hidden sm:inline">Hide Preview</span>
                  </>
                ) : (
                  <>
                    <PanelRightOpen className="h-3.5 w-3.5" />
                    <span className="hidden sm:inline">Live Preview</span>
                  </>
                )}
              </button>
            )}

            <button
              type="button"
              onClick={() => navigate('/overview')}
              className="hidden sm:inline-flex rounded-lg px-2.5 py-1.5 text-xs font-medium text-zinc-600 hover:bg-black/5 dark:text-zinc-300 dark:hover:bg-white/10"
            >
              Website & SEO
            </button>

            <button
              type="button"
              aria-label="Toggle theme"
              onClick={toggleTheme}
              className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-zinc-600 hover:bg-black/5 dark:text-zinc-300 dark:hover:bg-white/10"
            >
              {theme === 'dark' ? (
                <Sun className="h-4 w-4" />
              ) : (
                <Moon className="h-4 w-4" />
              )}
            </button>

            {!user && (
              <button
                type="button"
                onClick={() => navigate('/login')}
                className="rounded-full bg-zinc-950 px-3.5 py-1.5 text-xs font-semibold text-white hover:opacity-90 dark:bg-white dark:text-zinc-950"
              >
                Log in
              </button>
            )}
          </div>
        </header>

        {/* Main Split Area (Chat + Optional Website Live Preview) */}
        <div className="flex min-h-0 flex-1 overflow-hidden">
          <div className="flex min-w-0 flex-1 flex-col">
            {isEmpty ? (
              /* Signature ChatGPT Centered Empty State */
              <div className="flex flex-1 flex-col items-center justify-center px-4 pb-16">
                <div className="w-full max-w-[48rem] space-y-6">
                  <h1 className="text-center text-2xl font-semibold tracking-tight text-zinc-900 sm:text-3xl dark:text-zinc-100">
                    What can I help with?
                  </h1>

                  {composerElement}

                  <div className="flex flex-wrap items-center justify-center gap-2 pt-1">
                    {EMPTY_CHIPS.map((chip) => {
                      const Icon = chip.icon;
                      return (
                        <button
                          key={chip.label}
                          type="button"
                          onClick={() => {
                            if (chip.mode === 'analysis') {
                              fileInputRef.current?.click();
                            } else {
                              setMode(chip.mode);
                              sendPrompt(chip.prompt, chip.mode, null, activeId);
                            }
                          }}
                          className="inline-flex items-center gap-2 rounded-full border border-zinc-200 bg-white px-3.5 py-2 text-xs font-medium text-zinc-700 transition-colors hover:bg-zinc-100 dark:border-white/10 dark:bg-transparent dark:text-zinc-300 dark:hover:bg-white/10"
                        >
                          <Icon className="h-3.5 w-3.5 opacity-75" />
                          <span>{chip.label}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            ) : (
              /* Active Conversation Stream + Bottom Pinned Composer */
              <>
                <div className="flex-1 overflow-y-auto px-4 py-6 sm:px-6">
                  <div className="mx-auto max-w-[48rem] space-y-6">
                    {messages.map((msg, idx) => {
                      const isLastAssistant =
                        msg.role === 'assistant' && idx === messages.length - 1;
                      return (
                        <div key={msg.id}>
                          {msg.role === 'user' ? (
                            <div className="flex justify-end">
                              <div className="max-w-[78%] rounded-3xl bg-[#f4f4f4] px-5 py-3 text-[15px] leading-relaxed text-zinc-900 dark:bg-[#2f2f2f] dark:text-[#ececec]">
                                {msg.attachment && (
                                  <div className="mb-1 text-xs font-medium text-blue-600 dark:text-blue-400">
                                    Attached: {msg.attachment.name}
                                  </div>
                                )}
                                <p className="whitespace-pre-wrap">{msg.content}</p>
                              </div>
                            </div>
                          ) : (
                            <div className="flex items-start gap-3.5">
                              <div
                                aria-hidden="true"
                                className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-zinc-200 bg-white text-xs font-bold text-zinc-900 dark:border-white/15 dark:bg-[#212121] dark:text-white"
                              >
                                T
                              </div>

                              <div className="min-w-0 flex-1 space-y-1.5 text-[15px] leading-7 text-zinc-900 dark:text-[#ececec]">
                                {msg.content ? (
                                  <div className="telechat-prose">
                                    <ReactMarkdown
                                      remarkPlugins={[remarkGfm]}
                                      components={markdownComponents}
                                    >
                                      {msg.content}
                                    </ReactMarkdown>
                                  </div>
                                ) : (
                                  <span className="inline-block h-4 w-2 animate-pulse bg-zinc-400 align-middle" />
                                )}

                                {msg.content && !streaming && (
                                  <div className="flex items-center gap-1 pt-1 text-zinc-500 dark:text-zinc-400">
                                    <button
                                      type="button"
                                      aria-label="Copy response"
                                      onClick={() => {
                                        navigator.clipboard.writeText(msg.content);
                                        setCopiedId(msg.id);
                                        setTimeout(() => setCopiedId(null), 1500);
                                      }}
                                      className="inline-flex h-7 items-center gap-1 rounded-md px-2 text-xs hover:bg-black/5 dark:hover:bg-white/10"
                                    >
                                      {copiedId === msg.id ? (
                                        <>
                                          <Check className="h-3.5 w-3.5 text-emerald-500" />
                                          <span>Copied</span>
                                        </>
                                      ) : (
                                        <Copy className="h-3.5 w-3.5" />
                                      )}
                                    </button>
                                    {isLastAssistant && (
                                      <button
                                        type="button"
                                        aria-label="Regenerate response"
                                        onClick={handleRegenerateLast}
                                        className="inline-flex h-7 items-center gap-1 rounded-md px-2 text-xs hover:bg-black/5 dark:hover:bg-white/10"
                                      >
                                        <RotateCcw className="h-3.5 w-3.5" />
                                      </button>
                                    )}
                                  </div>
                                )}
                              </div>
                            </div>
                          )}
                        </div>
                      );
                    })}

                    {error && (
                      <div
                        role="alert"
                        className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs font-medium text-red-800 dark:border-red-900/50 dark:bg-red-950/40 dark:text-red-300"
                      >
                        {error}
                      </div>
                    )}
                    <div ref={messagesEndRef} />
                  </div>
                </div>

                <div className="px-4 pb-3 pt-1 sm:px-6">
                  {composerElement}
                  <p className="mt-2 text-center text-[11px] text-zinc-500 dark:text-zinc-400">
                    TeleChat can make mistakes. Check important info.
                  </p>
                </div>
              </>
            )}
          </div>

          {/* Live Website Preview Split Pane (when Website Builder produces HTML) */}
          {previewHtml && showPreviewPane && (
            <section
              aria-label="Website Builder Live Preview"
              className="hidden w-[46%] shrink-0 flex-col border-l border-zinc-200 bg-white lg:flex dark:border-white/10 dark:bg-[#171717]"
            >
              <div className="flex h-12 items-center justify-between border-b border-zinc-200 px-4 dark:border-white/10">
                <span className="text-xs font-semibold">Live Website Preview</span>
                <button
                  type="button"
                  onClick={handleDownloadHtml}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-200 px-3 py-1.5 text-xs font-semibold hover:bg-black/5 dark:border-white/15 dark:hover:bg-white/10"
                >
                  <Download className="h-3.5 w-3.5" />
                  <span>Export HTML</span>
                </button>
              </div>
              <iframe
                title="TeleChat Generated Website Preview"
                srcDoc={previewHtml}
                sandbox="allow-scripts"
                className="flex-1 w-full bg-white"
              />
            </section>
          )}
        </div>
      </div>

      {/* Settings Modal */}
      {settingsOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="TeleChat Settings"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4"
        >
          <div className="w-full max-w-md rounded-2xl border border-zinc-200 bg-white p-6 shadow-xl dark:border-white/10 dark:bg-[#2f2f2f]">
            <div className="flex items-center justify-between border-b border-zinc-200 pb-4 dark:border-white/10">
              <h2 className="text-lg font-bold">Settings</h2>
              <button
                type="button"
                aria-label="Close settings"
                onClick={() => setSettingsOpen(false)}
                className="rounded-lg p-1 text-zinc-500 hover:bg-black/5 dark:hover:bg-white/10"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-5 space-y-4 text-sm">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium">Account</p>
                  <p className="text-xs text-zinc-500 dark:text-zinc-400">
                    {user ? `${user.name} · ${user.email}` : 'Guest Session'}
                  </p>
                </div>
                {user ? (
                  <button
                    type="button"
                    onClick={() => {
                      logout();
                      setSettingsOpen(false);
                    }}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-200 px-3 py-1.5 text-xs font-semibold hover:bg-black/5 dark:border-white/15 dark:hover:bg-white/10"
                  >
                    <LogOut className="h-3.5 w-3.5" />
                    <span>Sign Out</span>
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => {
                      setSettingsOpen(false);
                      navigate('/login');
                    }}
                    className="rounded-lg bg-zinc-950 px-3 py-1.5 text-xs font-semibold text-white dark:bg-white dark:text-zinc-950"
                  >
                    Log in
                  </button>
                )}
              </div>

              <div className="flex items-center justify-between border-t border-zinc-200 pt-4 dark:border-white/10">
                <span className="font-medium">Theme</span>
                <button
                  type="button"
                  onClick={toggleTheme}
                  className="rounded-lg border border-zinc-200 px-3 py-1.5 text-xs font-semibold dark:border-white/15"
                >
                  {theme === 'dark' ? 'Dark' : 'Light'}
                </button>
              </div>

              <div className="flex items-center justify-between border-t border-zinc-200 pt-4 dark:border-white/10">
                <label htmlFor="settings-language" className="font-medium">
                  Language
                </label>
                <select
                  id="settings-language"
                  value={language}
                  onChange={(e) => setLanguage(e.target.value)}
                  className="rounded-lg border border-zinc-200 bg-white px-3 py-1.5 text-xs dark:border-white/15 dark:bg-[#212121]"
                >
                  <option>English</option>
                  <option>Spanish</option>
                  <option>French</option>
                  <option>German</option>
                  <option>Japanese</option>
                </select>
              </div>

              {user && (
                <div className="flex items-center justify-between border-t border-zinc-200 pt-4 dark:border-white/10">
                  <span className="font-medium">Subscription</span>
                  <select
                    value={user.plan}
                    onChange={(e) =>
                      updateUserPreferences({
                        plan: e.target.value as 'free' | 'plus' | 'pro',
                      })
                    }
                    className="rounded-lg border border-zinc-200 bg-white px-3 py-1.5 text-xs uppercase dark:border-white/15 dark:bg-[#212121]"
                  >
                    <option value="free">Free</option>
                    <option value="plus">Plus</option>
                    <option value="pro">Pro</option>
                  </select>
                </div>
              )}

              <div className="flex flex-wrap items-center justify-between gap-2 border-t border-zinc-200 pt-4 text-xs dark:border-white/10">
                <button
                  type="button"
                  onClick={() => {
                    setSettingsOpen(false);
                    navigate('/pricing');
                  }}
                  className="font-medium text-blue-600 hover:underline dark:text-blue-400"
                >
                  Pricing Plans
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setSettingsOpen(false);
                    navigate('/blog');
                  }}
                  className="font-medium text-blue-600 hover:underline dark:text-blue-400"
                >
                  Blog
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setSettingsOpen(false);
                    navigate('/contact');
                  }}
                  className="font-medium text-blue-600 hover:underline dark:text-blue-400"
                >
                  Help Center
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
