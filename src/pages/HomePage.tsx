import React, {useMemo, useState} from 'react';
import {
  ArrowRight,
  CalendarClock,
  ChevronDown,
  Code2,
  FileSearch,
  Globe,
  MessageSquare,
  PenTool,
  Send,
} from 'lucide-react';
import {useApp} from '../context/AppContext';
import {FAQ_ITEMS, ROADMAP_2027, SEO_IMAGES} from '../data/seoContent';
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
    navigate('/chat');
  };

  return (
    <main>
      {/* Hero Section */}
      <section className="mx-auto max-w-7xl px-4 pt-14 pb-16 sm:px-6 lg:px-8 lg:pt-20 lg:pb-24">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-6 space-y-6">
            <p className="text-sm font-medium text-blue-600 dark:text-blue-400">
              2026 Web Release · AI Chat & Website Builder · More Coming in 2027
            </p>
            <h1 className="text-4xl font-extrabold tracking-tight text-zinc-950 sm:text-5xl lg:text-[3.5rem] lg:leading-[1.08] dark:text-zinc-50 text-balance">
              TeleChat — Your Intelligent AI Assistant
            </h1>
            <p className="max-w-xl text-base leading-relaxed text-zinc-600 sm:text-lg dark:text-zinc-400">
              Chat with AI, generate production code, build complete responsive
              websites with live browser previews, and analyze documents in one
              2026 web workspace—with voice, citations, and team tools coming in
              2027.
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
                    navigate('/chat');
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
              6 Tools (2026)
            </p>
            <p className="mt-1 text-xs text-zinc-600 dark:text-zinc-400">
              Chat, Website Builder, Code, Files, SEO Copy, Sitemaps
            </p>
          </div>
          <div>
            <p className="text-2xl font-bold tracking-tight text-zinc-950 tabular-nums dark:text-zinc-50">
              6 Coming (2027)
            </p>
            <p className="mt-1 text-xs text-zinc-600 dark:text-zinc-400">
              Voice Mode, Multi-Page Export, Citations & Teams
            </p>
          </div>
          <div>
            <p className="text-2xl font-bold tracking-tight text-zinc-950 tabular-nums dark:text-zinc-50">
              100% SEO
            </p>
            <p className="mt-1 text-xs text-zinc-600 dark:text-zinc-400">
              Open Graph, Canonicals, Schema.org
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
                All 2026 Features · Live Today
              </p>
              <h2 className="text-3xl font-bold tracking-tight text-zinc-950 sm:text-4xl dark:text-zinc-50 text-balance">
                One 2026 Workspace Built for Conversation, Code, and Shipping Websites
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
                      navigate('/chat');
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
                onClick={() => navigate('/chat')}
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

            {/* Card 5: Content & SEO */}
            <article className="rounded-2xl border border-zinc-200 bg-zinc-50 p-7 dark:border-zinc-800 dark:bg-zinc-900/60 space-y-3">
              <div className="flex items-center gap-2 text-blue-600 dark:text-blue-400">
                <PenTool className="h-5 w-5" />
                <span className="text-xs font-semibold">05. Content & SEO</span>
              </div>
              <h3 className="text-xl font-bold text-zinc-950 dark:text-zinc-50">
                Search-Ready Articles & Copy
              </h3>
              <p className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                Draft clean semantic landing copy, technical blog posts, and
                metadata optimized for Google Search visibility.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* Technical SEO Architecture Section */}
      <section className="border-t border-zinc-200 py-20 dark:border-zinc-800">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-6 overflow-hidden rounded-2xl border border-zinc-200 bg-zinc-100 dark:border-zinc-800 dark:bg-zinc-900">
              <SafeImage
                src={SEO_IMAGES.blogEngineering}
                alt="TeleChat web engineering and technical SEO architecture review"
                className="aspect-[4/3] w-full object-cover"
              />
            </div>

            <div className="lg:col-span-6 space-y-5">
              <p className="text-sm font-medium text-blue-600 dark:text-blue-400">
                Google Search & Technical SEO Ready
              </p>
              <h2 className="text-3xl font-bold tracking-tight text-zinc-950 sm:text-4xl dark:text-zinc-50 text-balance">
                Engineered for Organic Discovery and Fast Browser Performance
              </h2>
              <p className="text-base leading-relaxed text-zinc-600 dark:text-zinc-400">
                Every public page on TeleChat follows clean semantic HTML rules: a
                single H1 heading, unique 50–60 character titles, descriptive meta
                descriptions, Open Graph and Twitter social cards, dynamic
                canonicals, XML sitemaps, and Schema.org JSON-LD markup.
              </p>
              <div className="grid grid-cols-1 gap-4 border-t border-zinc-200 pt-5 sm:grid-cols-2 dark:border-zinc-800">
                <div>
                  <p className="text-sm font-semibold text-zinc-950 dark:text-zinc-50">
                    Structured Data & Crawling
                  </p>
                  <p className="mt-1 text-xs text-zinc-600 dark:text-zinc-400">
                    Organization, WebSite, SoftwareApplication, FAQPage, and
                    BlogPosting schemas paired with live /sitemap.xml and /robots.txt.
                  </p>
                </div>
                <div>
                  <p className="text-sm font-semibold text-zinc-950 dark:text-zinc-50">
                    Clean Permalinks & Speed
                  </p>
                  <p className="mt-1 text-xs text-zinc-600 dark:text-zinc-400">
                    Human-readable routes with lazy-loaded media, responsive
                    mobile-first layouts, and instant Express SSE responses.
                  </p>
                </div>
              </div>
              <div className="flex flex-wrap items-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => navigate('/blog')}
                  className="inline-flex items-center gap-2 rounded-lg bg-zinc-950 px-5 py-2.5 text-sm font-semibold text-white hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-950 dark:hover:bg-zinc-200"
                >
                  <span>Read SEO & AI Guides</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
                <a
                  href="/sitemap.xml"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg border border-zinc-300 px-5 py-2.5 text-sm font-semibold text-zinc-800 hover:bg-zinc-100 dark:border-zinc-700 dark:text-zinc-200 dark:hover:bg-zinc-900"
                >
                  Inspect XML Sitemap
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Coming in 2027 Roadmap Section */}
      <section className="border-t border-zinc-200 bg-zinc-50 py-20 dark:border-zinc-800 dark:bg-zinc-900/30">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-12 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-2xl space-y-3">
              <p className="text-sm font-medium text-blue-600 dark:text-blue-400">
                2027 Roadmap · More Coming Soon
              </p>
              <h2 className="text-3xl font-bold tracking-tight text-zinc-950 sm:text-4xl dark:text-zinc-50 text-balance">
                What We Are Shipping Next Across 2027
              </h2>
            </div>
            <button
              type="button"
              onClick={() => navigate('/features')}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-zinc-950 hover:text-blue-600 dark:text-zinc-100 dark:hover:text-blue-400 whitespace-nowrap shrink-0"
            >
              <span>View full 2026 &amp; 2027 roadmap</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {ROADMAP_2027.map((item) => (
              <article
                key={item.id}
                className="flex flex-col justify-between rounded-2xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-900/60"
              >
                <div className="space-y-2.5">
                  <div className="flex items-center gap-2 text-xs font-semibold text-zinc-500 dark:text-zinc-400">
                    <CalendarClock className="h-4 w-4 text-blue-600 dark:text-blue-400 shrink-0" />
                    <span className="tabular-nums text-blue-600 dark:text-blue-400">
                      {item.quarter}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>Coming in 2027</span>
                  </div>
                  <h3 className="text-lg font-bold text-zinc-950 dark:text-zinc-50">
                    {item.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                    {item.summary}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => navigate('/contact')}
                  className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-zinc-900 hover:text-blue-600 dark:text-zinc-100 dark:hover:text-blue-400"
                >
                  <span>Request early access</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </article>
            ))}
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
                “Having one clean web workspace where engineers debug Express
                routes, draft SEO landing pages, and inspect uploaded configs cut
                our internal tooling overhead by 35% in the first quarter.”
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
              Answers about TeleChat capabilities, SEO structure, and security.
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
