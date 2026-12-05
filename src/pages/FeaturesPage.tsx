import {useState} from 'react';
import {
  ArrowRight,
  CalendarClock,
  Code2,
  FileSearch,
  Globe,
  MessageSquare,
  PenTool,
  SearchCheck,
} from 'lucide-react';
import {useApp} from '../context/AppContext';
import {ROADMAP_2027} from '../data/seoContent';
import {usePageSeo} from '../lib/seo';
import type {ChatMode} from '../types/telechat';

type ReleaseFilter = 'all' | '2026' | '2027';

const CAPABILITY_DEEP_DIVES: Array<{
  num: string;
  mode: ChatMode;
  icon: typeof MessageSquare;
  title: string;
  goal: string;
  mechanism: string;
  outcome: string;
  starterPrompt: string;
  actionLabel: string;
}> = [
  {
    num: '01',
    mode: 'chat',
    icon: MessageSquare,
    title: 'Intelligent AI Chat (Instant & Deep)',
    goal: 'Resolve multi-step research, planning, and technical questions quickly.',
    mechanism:
      'Persistent multi-turn conversation threads streamed over Server-Sent Events with Instant and Deep reasoning speeds.',
    outcome: 'Structured, verifiable answers ready to copy, regenerate, or revisit.',
    starterPrompt:
      'Compare PostgreSQL and MongoDB for a multi-tenant AI chat application handling 100k daily active users.',
    actionLabel: 'Launch Chat',
  },
  {
    num: '02',
    mode: 'website',
    icon: Globe,
    title: 'AI Website Builder & Live Preview',
    goal: 'Turn plain-English product briefs into responsive web pages.',
    mechanism:
      'Generates semantic HTML5 + Tailwind CSS inside a live split-pane iframe preview with one-click HTML export.',
    outcome: 'Working landing pages ready for review or deployment in seconds.',
    starterPrompt:
      'Create a responsive website for "Solstice Coffee Roasters" featuring a hero banner, origin table, and wholesale inquiry form.',
    actionLabel: 'Launch Builder',
  },
  {
    num: '03',
    mode: 'code',
    icon: Code2,
    title: 'Full-Stack Code Assistant',
    goal: 'Write, debug, and document production software faster.',
    mechanism:
      'Language-tagged syntax highlighting with one-click copy and type-aware architectural guidance.',
    outcome: 'Clean TypeScript, Python, SQL, and React modules with clear edge-case handling.',
    starterPrompt:
      'Write a reusable React hook useDebouncedValue<T> in TypeScript with cleanup and unit test examples.',
    actionLabel: 'Launch Code',
  },
  {
    num: '04',
    mode: 'analysis',
    icon: FileSearch,
    title: 'Multimodal File & Image Analysis',
    goal: 'Extract insights from CSVs, JSON configs, code files, and screenshots.',
    mechanism:
      'Direct file upload inside the composer supporting plain-text parsing and multimodal PNG, JPEG, and WebP inspection.',
    outcome: 'Tabular summaries, bug diagnostics, and actionable checklists grounded in your files.',
    starterPrompt:
      'Summarize key patterns, anomalies, and recommended follow-ups from the attached dataset.',
    actionLabel: 'Launch Analyst',
  },
  {
    num: '05',
    mode: 'content',
    icon: PenTool,
    title: 'Content & SEO Copy Studio',
    goal: 'Publish high-ranking web copy, blog articles, and meta descriptions.',
    mechanism:
      'Editorial prompting tuned for clean heading hierarchy, concise CTAs, and keyword clarity.',
    outcome: 'Ready-to-publish articles, release notes, and SEO landing page copy.',
    starterPrompt:
      'Draft an SEO-optimized product launch announcement and 155-character meta description for TeleChat 2026.',
    actionLabel: 'Launch Studio',
  },
  {
    num: '06',
    mode: 'chat',
    icon: SearchCheck,
    title: 'Technical SEO & Sitemap Engine',
    goal: 'Rank pages cleanly on Google Search with zero manual boilerplate.',
    mechanism:
      'Dynamic /sitemap.xml and /robots.txt endpoints, unique route titles, Open Graph cards, canonical tags, and Schema.org JSON-LD.',
    outcome: 'Search-engine-ready semantic pages structured for rich snippets and clean indexing.',
    starterPrompt:
      'Audit my SaaS landing page title, meta description, canonical URL, and JSON-LD Schema.org setup for Google Search.',
    actionLabel: 'Run SEO Prompt',
  },
];

export function FeaturesPage() {
  const {navigate, setPendingPrompt} = useApp();
  const [filter, setFilter] = useState<ReleaseFilter>('all');

  usePageSeo('/features');

  const show2026 = filter === 'all' || filter === '2026';
  const show2027 = filter === 'all' || filter === '2027';

  return (
    <main className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
        <div className="max-w-3xl space-y-4">
          <p className="text-sm font-medium text-blue-600 dark:text-blue-400">
            2026 Production Release · 2027 Roadmap
          </p>
          <h1 className="text-4xl font-extrabold tracking-tight text-zinc-950 sm:text-5xl dark:text-zinc-50 text-balance">
            All 2026 Features Live Now — More Coming in 2027
          </h1>
          <p className="text-base leading-relaxed text-zinc-600 sm:text-lg dark:text-zinc-400">
            Every 2026 capability in TeleChat runs live in your browser today,
            backed by fast streaming AI and technical SEO. Explore what is
            shipping next throughout 2027.
          </p>
        </div>

        {/* Interactive Release Filter Control */}
        <div
          role="group"
          aria-label="Filter features by release year"
          className="inline-flex items-center rounded-lg border border-zinc-200 bg-zinc-100 p-1 dark:border-zinc-800 dark:bg-zinc-900 shrink-0 self-start lg:self-auto"
        >
          {(
            [
              {id: 'all', label: 'All Releases'},
              {id: '2026', label: 'Live in 2026'},
              {id: '2027', label: 'Coming in 2027'},
            ] as Array<{id: ReleaseFilter; label: string}>
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setFilter(tab.id)}
              className={`rounded-md px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                filter === tab.id
                  ? 'bg-white text-zinc-950 shadow-xs dark:bg-zinc-800 dark:text-zinc-50'
                  : 'text-zinc-600 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-zinc-100'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* 2026 Production Features */}
      {show2026 && (
        <section aria-labelledby="features-2026-heading" className="mt-14">
          <div className="mb-6 flex flex-wrap items-baseline justify-between gap-2 border-b border-zinc-200 pb-4 dark:border-zinc-800">
            <h2
              id="features-2026-heading"
              className="text-2xl font-bold tracking-tight text-zinc-950 dark:text-zinc-50"
            >
              Available Now · 2026 Features
            </h2>
            <p className="text-xs font-medium text-zinc-500 tabular-nums dark:text-zinc-400">
              6 Production Workflows · Ready Today
            </p>
          </div>

          <div className="space-y-6">
            {CAPABILITY_DEEP_DIVES.map((cap) => {
              const Icon = cap.icon;
              return (
                <article
                  key={cap.num}
                  className="grid grid-cols-1 gap-6 rounded-2xl border border-zinc-200 bg-white p-7 lg:grid-cols-12 lg:items-center dark:border-zinc-800 dark:bg-zinc-900/50"
                >
                  <div className="lg:col-span-4 space-y-2">
                    <div className="flex items-center gap-2 text-xs font-semibold text-blue-600 dark:text-blue-400">
                      <Icon className="h-4 w-4 shrink-0" />
                      <span className="tabular-nums">
                        {cap.num}. {cap.title}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="text-emerald-700 dark:text-emerald-400">
                        Live 2026
                      </span>
                    </div>
                    <h3 className="text-xl font-bold text-zinc-950 dark:text-zinc-50">
                      {cap.goal}
                    </h3>
                  </div>

                  <div className="lg:col-span-5 grid grid-cols-1 gap-4 sm:grid-cols-2 border-t pt-4 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-6 border-zinc-200 dark:border-zinc-800">
                    <div>
                      <p className="text-xs font-semibold text-zinc-500 dark:text-zinc-400">
                        Interface Mechanism
                      </p>
                      <p className="mt-1 text-sm text-zinc-700 dark:text-zinc-300">
                        {cap.mechanism}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-zinc-500 dark:text-zinc-400">
                        Measurable Outcome
                      </p>
                      <p className="mt-1 text-sm text-zinc-700 dark:text-zinc-300">
                        {cap.outcome}
                      </p>
                    </div>
                  </div>

                  <div className="lg:col-span-3 flex lg:justify-end">
                    <button
                      type="button"
                      onClick={() => {
                        setPendingPrompt({
                          text: cap.starterPrompt,
                          mode: cap.mode,
                        });
                        navigate('/chat');
                      }}
                      className="inline-flex items-center gap-2 rounded-lg bg-zinc-950 px-4 py-2.5 text-sm font-semibold text-white hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-950 dark:hover:bg-zinc-200 whitespace-nowrap shrink-0"
                    >
                      <span>{cap.actionLabel}</span>
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </section>
      )}

      {/* 2027 Coming Soon Roadmap */}
      {show2027 && (
        <section aria-labelledby="roadmap-2027-heading" className="mt-20">
          <div className="mb-8 flex flex-col justify-between gap-4 border-b border-zinc-200 pb-4 sm:flex-row sm:items-end dark:border-zinc-800">
            <div className="space-y-1.5">
              <h2
                id="roadmap-2027-heading"
                className="text-2xl font-bold tracking-tight text-zinc-950 sm:text-3xl dark:text-zinc-50"
              >
                Coming in 2027 · Upcoming Releases
              </h2>
              <p className="text-sm text-zinc-600 dark:text-zinc-400">
                Expanding TeleChat in 2027 with browser voice mode, multi-page
                exports, live citations, and shared team workspaces.
              </p>
            </div>
            <button
              type="button"
              onClick={() => navigate('/contact')}
              className="inline-flex items-center gap-2 rounded-lg border border-zinc-300 px-4 py-2 text-xs font-semibold text-zinc-900 hover:bg-zinc-100 dark:border-zinc-700 dark:text-zinc-100 dark:hover:bg-zinc-900 whitespace-nowrap shrink-0 self-start sm:self-auto"
            >
              <span>Request 2027 Early Access</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {ROADMAP_2027.map((item) => (
              <article
                key={item.id}
                className="flex flex-col justify-between rounded-2xl border border-zinc-200 bg-white p-7 dark:border-zinc-800 dark:bg-zinc-900/50"
              >
                <div className="space-y-3">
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
                  <p className="text-sm font-medium text-zinc-800 dark:text-zinc-200">
                    {item.summary}
                  </p>
                  <p className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                    {item.detail}
                  </p>
                </div>

                <div className="mt-6 border-t border-zinc-100 pt-4 dark:border-zinc-800">
                  <button
                    type="button"
                    onClick={() => navigate('/contact')}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-zinc-900 hover:text-blue-600 dark:text-zinc-100 dark:hover:text-blue-400"
                  >
                    <span>Join early access waitlist</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </section>
      )}
    </main>
  );
}
