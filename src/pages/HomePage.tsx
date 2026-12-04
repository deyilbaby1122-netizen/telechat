import React, {useMemo, useState} from 'react';
import {
  ArrowRight,
  ChevronDown,
  Code2,
  FileSearch,
  Globe,
  MessageSquare,
  PenTool,
  Send,
} from 'lucide-react';
import {useApp} from '../context/AppContext';
import {FAQ_ITEMS, SEO_IMAGES} from '../data/seoContent';
import {usePageSeo} from '../lib/seo';
import {SafeImage} from '../components/SafeImage';
import type {ChatMode} from '../types/telechat';

const QUICK_STARTERS: Array<{label: string; mode: ChatMode; prompt: string}> = [
  {
    label: 'Build a SaaS landing page',
    mode: 'website',
    prompt:
      'Build a responsive SaaS landing page for a fintech treasury tool called Meridian Cash with a hero, pricing table, and clean editorial layout.',
  },
  {
    label: 'Write a TypeScript API route',
    mode: 'code',
    prompt:
      'Write a production Express TypeScript middleware for rate limiting by IP and JWT user ID with clean error responses.',
  },
  {
    label: 'Outline an SEO launch plan',
    mode: 'chat',
    prompt:
      'Create a 30-day technical SEO and content launch checklist for a new AI productivity application.',
  },
];

export function HomePage() {
  const {navigate, setPendingPrompt} = useApp();
  const [heroPrompt, setHeroPrompt] = useState('');
  const [heroMode, setHeroMode] = useState<ChatMode>('chat');
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const faqJsonLd = useMemo(
    () => ({
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: FAQ_ITEMS.map((item) => ({
        '@type': 'Question',
        name: item.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: item.answer,
        },
      })),
    }),
    [],
  );

  usePageSeo('/', {jsonLd: faqJsonLd});

  const handleLaunchPrompt = (e: React.FormEvent) => {
    e.preventDefault();
    if (heroPrompt.trim()) {
      setPendingPrompt({text: heroPrompt.trim(), mode: heroMode});
    }
    navigate('/app');
  };

  return (
    <main>
      {/* Hero Section */}
      <section className="mx-auto max-w-7xl px-4 pt-14 pb-16 sm:px-6 lg:px-8 lg:pt-20 lg:pb-24">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-6 space-y-6">
            <p className="text-sm font-medium text-blue-600 dark:text-blue-400">
              Web Workspace · iOS & Android Apps · Production SEO
            </p>
            <h1 className="text-4xl font-extrabold tracking-tight text-zinc-950 sm:text-5xl lg:text-[3.5rem] lg:leading-[1.08] dark:text-zinc-50 text-balance">
              TeleChat — Your Intelligent AI Assistant
            </h1>
            <p className="max-w-xl text-base leading-relaxed text-zinc-600 sm:text-lg dark:text-zinc-400">
              Chat with AI, generate full-stack code, build complete responsive
              websites with live browser previews, and analyze documents—across
              desktop web and native mobile apps.
            </p>

            {/* Interactive Prompt Launcher */}
            <form
              onSubmit={handleLaunchPrompt}
              className="rounded-xl border border-zinc-200 bg-white p-3 shadow-xs dark:border-zinc-800 dark:bg-zinc-900"
            >
              <div className="mb-2 flex items-center gap-1.5 border-b border-zinc-100 pb-2 dark:border-zinc-800">
                {(
                  [
                    {id: 'chat', label: 'AI Chat'},
                    {id: 'website', label: 'Website Builder'},
                    {id: 'code', label: 'Code Assistant'},
                  ] as Array<{id: ChatMode; label: string}>
                ).map((m) => (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => setHeroMode(m.id)}
                    className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                      heroMode === m.id
                        ? 'bg-zinc-950 text-white dark:bg-zinc-100 dark:text-zinc-950'
                        : 'text-zinc-600 hover:bg-zinc-100 dark:text-zinc-400 dark:hover:bg-zinc-800'
                    }`}
                  >
                    {m.label}
                  </button>
                ))}
              </div>
              <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
                <input
                  type="text"
                  value={heroPrompt}
                  onChange={(e) => setHeroPrompt(e.target.value)}
                  placeholder="Ask anything or describe a website to build..."
                  aria-label="Prompt TeleChat AI"
                  className="flex-1 bg-transparent px-2 py-2 text-sm text-zinc-950 placeholder:text-zinc-400 focus:outline-none dark:text-zinc-50"
                />
                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-700 whitespace-nowrap shrink-0"
                >
                  <span>Start Chatting</span>
                  <Send className="h-4 w-4" />
                </button>
              </div>
            </form>

            {/* Quick Starter Links */}
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-zinc-500 dark:text-zinc-400">
              <span>Try:</span>
              {QUICK_STARTERS.map((starter) => (
                <button
                  key={starter.label}
                  type="button"
                  onClick={() => {
                    setPendingPrompt({text: starter.prompt, mode: starter.mode});
                    navigate('/app');
                  }}
                  className="font-medium text-zinc-700 underline decoration-zinc-300 underline-offset-4 hover:text-blue-600 dark:text-zinc-300 dark:decoration-zinc-700 dark:hover:text-blue-400"
                >
                  {starter.label}
                </button>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-2xl border border-zinc-200 bg-zinc-100 dark:border-zinc-800 dark:bg-zinc-900">
              <SafeImage
                src={SEO_IMAGES.heroStudio}
                alt="TeleChat AI workspace running on a modern studio workstation"
                loading="eager"
                className="aspect-[16/10] w-full object-cover"
              />
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column Proof Strip */}
        <div className="mt-14 grid grid-cols-2 gap-6 border-y border-zinc-200 py-8 sm:grid-cols-4 dark:border-zinc-800">
          <div>
            <p className="text-2xl font-bold tracking-tight text-zinc-950 tabular-nums dark:text-zinc-50">
              &lt; 450 ms
            </p>
            <p className="mt-1 text-xs text-zinc-600 dark:text-zinc-400">
              First-token streaming latency over SSE
            </p>
          </div>
          <div>
            <p className="text-2xl font-bold tracking-tight text-zinc-950 tabular-nums dark:text-zinc-50">
              5 Modes
            </p>
            <p className="mt-1 text-xs text-zinc-600 dark:text-zinc-400">
              Chat, Website Builder, Code, Files, Content
            </p>
          </div>
          <div>
            <p className="text-2xl font-bold tracking-tight text-zinc-950 tabular-nums dark:text-zinc-50">
              3 Platforms
            </p>
            <p className="mt-1 text-xs text-zinc-600 dark:text-zinc-400">
              Web Next.js, iOS App Store, Google Play
            </p>
          </div>
          <div>
            <p className="text-2xl font-bold tracking-tight text-zinc-950 tabular-nums dark:text-zinc-50">
              100% SEO
            </p>
            <p className="mt-1 text-xs text-zinc-600 dark:text-zinc-400">
              Semantic HTML, XML sitemap, Schema.org
            </p>
          </div>
        </div>
      </section>

      {/* Capabilities Asymmetric Bento Section */}
      <section className="border-t border-zinc-200 bg-white py-20 dark:border-zinc-800 dark:bg-zinc-950">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-12 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-2xl space-y-3">
              <p className="text-sm font-medium text-blue-600 dark:text-blue-400">
                Core Platform Capabilities
              </p>
              <h2 className="text-3xl font-bold tracking-tight text-zinc-950 sm:text-4xl dark:text-zinc-50 text-balance">
                One Workspace Built for Conversation, Code, and Shipping Websites
              </h2>
            </div>
            <button
              type="button"
              onClick={() => navigate('/features')}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-zinc-950 hover:text-blue-600 dark:text-zinc-100 dark:hover:text-blue-400 whitespace-nowrap shrink-0"
            >
              <span>Explore all features</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
            {/* Marquee Card 1: spans 2 columns */}
            <article className="flex flex-col justify-between rounded-2xl border border-zinc-200 bg-zinc-50 p-7 lg:col-span-2 dark:border-zinc-800 dark:bg-zinc-900/60">
              <div className="grid grid-cols-1 gap-6 md:grid-cols-12 md:items-center">
                <div className="md:col-span-7 space-y-3">
                  <div className="flex items-center gap-2 text-blue-600 dark:text-blue-400">
                    <Globe className="h-5 w-5" />
                    <span className="text-xs font-semibold">01. Website Builder</span>
                  </div>
                  <h3 className="text-2xl font-bold text-zinc-950 dark:text-zinc-50">
                    Create Complete Responsive Websites with Live Preview
                  </h3>
                  <p className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                    Describe your business, layout structure, and target audience.
                    TeleChat generates clean HTML5 and Tailwind CSS with an instant
                    interactive preview panel and single-click download.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setPendingPrompt({
                        text: 'Build a clean architectural portfolio website with a hero gallery, studio bio, and project inquiry form.',
                        mode: 'website',
                      });
                      navigate('/app');
                    }}
                    className="inline-flex items-center gap-1.5 pt-2 text-sm font-semibold text-blue-600 hover:underline dark:text-blue-400"
                  >
                    <span>Try Website Builder</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
                <div className="md:col-span-5 overflow-hidden rounded-xl border border-zinc-200 dark:border-zinc-800">
                  <SafeImage
                    src={SEO_IMAGES.websiteBuilder}
                    alt="TeleChat Website Builder displaying responsive grid wireframe layouts"
                    className="aspect-[4/3] w-full object-cover"
                  />
                </div>
              </div>
            </article>

            {/* Card 2: AI Chat */}
            <article className="flex flex-col justify-between rounded-2xl border border-zinc-200 bg-zinc-50 p-7 dark:border-zinc-800 dark:bg-zinc-900/60">
              <div className="space-y-3">
                <div className="flex items-center gap-2 text-blue-600 dark:text-blue-400">
                  <MessageSquare className="h-5 w-5" />
                  <span className="text-xs font-semibold">02. AI Chat</span>
                </div>
                <h3 className="text-xl font-bold text-zinc-950 dark:text-zinc-50">
                  Streaming Multi-Turn Reasoning
                </h3>
                <p className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                  Ask follow-up questions across persisted threads, draft technical
                  specs, or summarize complex research without losing context.
                </p>
              </div>
              <button
                type="button"
                onClick={() => navigate('/app')}
                className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-zinc-950 hover:text-blue-600 dark:text-zinc-100 dark:hover:text-blue-400"
              >
                <span>Open AI Chat</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </article>

            {/* Card 3: Code Assistant */}
            <article className="rounded-2xl border border-zinc-200 bg-zinc-50 p-7 dark:border-zinc-800 dark:bg-zinc-900/60 space-y-3">
              <div className="flex items-center gap-2 text-blue-600 dark:text-blue-400">
                <Code2 className="h-5 w-5" />
                <span className="text-xs font-semibold">03. Code Assistant</span>
              </div>
              <h3 className="text-xl font-bold text-zinc-950 dark:text-zinc-50">
                Write, Debug & Refactor
              </h3>
              <p className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                Generate typed TypeScript, React, Python, SQL, and Express
                endpoints with syntax-highlighted blocks and copy buttons.
              </p>
            </article>

            {/* Card 4: File Analysis */}
            <article className="rounded-2xl border border-zinc-200 bg-zinc-50 p-7 dark:border-zinc-800 dark:bg-zinc-900/60 space-y-3">
              <div className="flex items-center gap-2 text-blue-600 dark:text-blue-400">
                <FileSearch className="h-5 w-5" />
                <span className="text-xs font-semibold">04. File Analysis</span>
              </div>
              <h3 className="text-xl font-bold text-zinc-950 dark:text-zinc-50">
                Inspect Docs, CSVs & Images
              </h3>
              <p className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                Upload JSON schemas, CSV exports, Markdown logs, or UI screenshots
                for structured extraction and audit notes.
              </p>
            </article>

            {/* Card 5: Content Creation */}
            <article className="rounded-2xl border border-zinc-200 bg-zinc-50 p-7 dark:border-zinc-800 dark:bg-zinc-900/60 space-y-3">
              <div className="flex items-center gap-2 text-blue-600 dark:text-blue-400">
                <PenTool className="h-5 w-5" />
                <span className="text-xs font-semibold">05. Content & ASO</span>
              </div>
              <h3 className="text-xl font-bold text-zinc-950 dark:text-zinc-50">
                SEO Articles & Store Copy
              </h3>
              <p className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                Draft search-optimized landing copy, release notes, and Play Store
                or App Store product descriptions in seconds.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* Mobile Apps + Launch Kit Section */}
      <section className="border-t border-zinc-200 py-20 dark:border-zinc-800">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-6 overflow-hidden rounded-2xl border border-zinc-200 bg-zinc-100 dark:border-zinc-800 dark:bg-zinc-900">
              <SafeImage
                src={SEO_IMAGES.mobileShowcase}
                alt="TeleChat iOS and Android mobile apps running on matte slate smartphones"
                className="aspect-[4/3] w-full object-cover"
              />
            </div>

            <div className="lg:col-span-6 space-y-5">
              <p className="text-sm font-medium text-blue-600 dark:text-blue-400">
                iOS App Store & Google Play Ready
              </p>
              <h2 className="text-3xl font-bold tracking-tight text-zinc-950 sm:text-4xl dark:text-zinc-50 text-balance">
                Native Mobile Apps + Complete Store Publishing Kit
              </h2>
              <p className="text-base leading-relaxed text-zinc-600 dark:text-zinc-400">
                Launch TeleChat across every channel. The complete package includes
                the React Native Expo codebase for iOS and Android, Next.js SEO
                website templates, Express + MongoDB backend routes, and ready-to-copy
                App Store and Play Store ASO listings.
              </p>
              <div className="grid grid-cols-1 gap-4 border-t border-zinc-200 pt-5 sm:grid-cols-2 dark:border-zinc-800">
                <div>
                  <p className="text-sm font-semibold text-zinc-950 dark:text-zinc-50">
                    Google Play Store ASO
                  </p>
                  <p className="mt-1 text-xs text-zinc-600 dark:text-zinc-400">
                    Optimized title, 80-char short description, full feature copy,
                    and step-by-step AAB console guide.
                  </p>
                </div>
                <div>
                  <p className="text-sm font-semibold text-zinc-950 dark:text-zinc-50">
                    Apple App Store ASO
                  </p>
                  <p className="mt-1 text-xs text-zinc-600 dark:text-zinc-400">
                    App Name, 30-char subtitle, 100-char keyword string, and EAS
                    App Store Connect submission guide.
                  </p>
                </div>
              </div>
              <div className="flex flex-wrap items-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => navigate('/launch-kit')}
                  className="inline-flex items-center gap-2 rounded-lg bg-zinc-950 px-5 py-2.5 text-sm font-semibold text-white hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-950 dark:hover:bg-zinc-200"
                >
                  <span>Inspect Launch Kit & ASO</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
                <a
                  href="/api/launch-kit/download"
                  className="inline-flex items-center gap-2 rounded-lg border border-zinc-300 px-5 py-2.5 text-sm font-semibold text-zinc-800 hover:bg-zinc-100 dark:border-zinc-700 dark:text-zinc-200 dark:hover:bg-zinc-900"
                >
                  Download Project ZIP
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Proof & Testimonials Adjacent to Capabilities */}
      <section className="border-t border-zinc-200 bg-white py-16 dark:border-zinc-800 dark:bg-zinc-950">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 max-w-2xl">
            <h2 className="text-2xl font-bold tracking-tight text-zinc-950 sm:text-3xl dark:text-zinc-50">
              Built for Teams Shipping Real Products
            </h2>
          </div>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <blockquote className="rounded-2xl border border-zinc-200 bg-zinc-50 p-7 dark:border-zinc-800 dark:bg-zinc-900/60">
              <p className="text-sm leading-relaxed text-zinc-700 dark:text-zinc-300">
                “Before TeleChat, prototyping client marketing pages took two days
                of Figma-to-HTML back-and-forth. Using Website Builder mode, our
                agency now drafts and previews responsive landing pages in under
                twenty minutes.”
              </p>
              <footer className="mt-4 text-xs text-zinc-500 dark:text-zinc-400">
                <strong className="font-semibold text-zinc-950 dark:text-zinc-100">
                  Hannah Lindqvist
                </strong>{' '}
                · Founder, Northline Digital Studio
              </footer>
            </blockquote>

            <blockquote className="rounded-2xl border border-zinc-200 bg-zinc-50 p-7 dark:border-zinc-800 dark:bg-zinc-900/60">
              <p className="text-sm leading-relaxed text-zinc-700 dark:text-zinc-300">
                “Having one authenticated workspace where engineers debug Express
                routes on desktop and review summaries on iOS and Android cut our
                internal tooling overhead by 35% in the first quarter.”
              </p>
              <footer className="mt-4 text-xs text-zinc-500 dark:text-zinc-400">
                <strong className="font-semibold text-zinc-950 dark:text-zinc-100">
                  Daniel Okafor
                </strong>{' '}
                · VP of Engineering, FreightStack Logistics
              </footer>
            </blockquote>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="border-t border-zinc-200 py-20 dark:border-zinc-800">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 space-y-2">
            <h2 className="text-3xl font-bold tracking-tight text-zinc-950 dark:text-zinc-50">
              Frequently Asked Questions
            </h2>
            <p className="text-sm text-zinc-600 dark:text-zinc-400">
              Answers about TeleChat capabilities, mobile apps, and security.
            </p>
          </div>

          <div className="divide-y divide-zinc-200 border-y border-zinc-200 dark:divide-zinc-800 dark:border-zinc-800">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={item.question} className="py-5">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="flex w-full items-center justify-between gap-4 text-left text-base font-semibold text-zinc-950 dark:text-zinc-50"
                  >
                    <span>{item.question}</span>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-zinc-500 transition-transform ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <p className="mt-3 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                      {item.answer}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </main>
  );
}
