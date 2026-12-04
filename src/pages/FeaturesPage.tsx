import {
  ArrowRight,
  Code2,
  FileSearch,
  Globe,
  MessageSquare,
  PenTool,
} from 'lucide-react';
import {useApp} from '../context/AppContext';
import {usePageSeo} from '../lib/seo';
import {MobileAppSimulator} from '../components/MobileAppSimulator';
import type {ChatMode} from '../types/telechat';

const CAPABILITY_DEEP_DIVES: Array<{
  num: string;
  mode: ChatMode;
  icon: typeof MessageSquare;
  title: string;
  goal: string;
  mechanism: string;
  outcome: string;
  starterPrompt: string;
}> = [
  {
    num: '01',
    mode: 'chat',
    icon: MessageSquare,
    title: 'Intelligent AI Chat',
    goal: 'Resolve multi-step research, planning, and technical questions quickly.',
    mechanism:
      'Persistent multi-turn conversation threads streamed over Server-Sent Events with Markdown formatting.',
    outcome: 'Structured, verifiable answers ready to share or revisit.',
    starterPrompt:
      'Compare PostgreSQL and MongoDB for a multi-tenant AI chat application handling 100k daily active users.',
  },
  {
    num: '02',
    mode: 'website',
    icon: Globe,
    title: 'AI Website Builder',
    goal: 'Turn plain-English product briefs into responsive web pages.',
    mechanism:
      'Generates semantic HTML5 + Tailwind CSS inside a live split-pane iframe preview with source toggle and HTML export.',
    outcome: 'Working landing pages ready for review or deployment in seconds.',
    starterPrompt:
      'Create a responsive website for "Solstice Coffee Roasters" featuring a hero banner, origin table, and wholesale inquiry form.',
  },
  {
    num: '03',
    mode: 'code',
    icon: Code2,
    title: 'Code Assistant',
    goal: 'Write, debug, and document production software faster.',
    mechanism:
      'Language-tagged syntax highlighting with one-click copy and type-aware architectural guidance.',
    outcome: 'Clean TypeScript, Python, SQL, and React modules with clear edge-case handling.',
    starterPrompt:
      'Write a reusable React hook useDebouncedValue<T> in TypeScript with cleanup and unit test examples.',
  },
  {
    num: '04',
    mode: 'analysis',
    icon: FileSearch,
    title: 'File & Image Analysis',
    goal: 'Extract insights from CSVs, JSON configs, code files, and screenshots.',
    mechanism:
      'Direct file upload inside the composer supporting plain-text parsing and multimodal image inspection.',
    outcome: 'Tabular summaries, bug diagnostics, and actionable checklists grounded in your files.',
    starterPrompt:
      'Summarize key patterns, anomalies, and recommended follow-ups from the attached dataset.',
  },
  {
    num: '05',
    mode: 'content',
    icon: PenTool,
    title: 'Content & SEO Creation',
    goal: 'Publish high-ranking web copy, blog posts, and App Store listings.',
    mechanism:
      'Editorial prompting tuned for clean heading hierarchy, concise CTAs, and keyword clarity.',
    outcome: 'Ready-to-publish articles, release notes, and ASO store descriptions.',
    starterPrompt:
      'Draft an SEO-optimized product launch announcement and 155-character meta description for TeleChat 2.0.',
  },
];

export function FeaturesPage() {
  const {navigate, setPendingPrompt} = useApp();
  usePageSeo('/features');

  return (
    <main className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="max-w-3xl space-y-4">
        <p className="text-sm font-medium text-blue-600 dark:text-blue-400">
          Platform Features
        </p>
        <h1 className="text-4xl font-extrabold tracking-tight text-zinc-950 sm:text-5xl dark:text-zinc-50 text-balance">
          Five Focused AI Workflows Across Web and Mobile
        </h1>
        <p className="text-base leading-relaxed text-zinc-600 sm:text-lg dark:text-zinc-400">
          Every capability in TeleChat connects a concrete user goal to a real
          interactive mechanism—so you never get stuck copying raw text between
          disconnected tools.
        </p>
      </div>

      <div className="mt-14 space-y-6">
        {CAPABILITY_DEEP_DIVES.map((cap) => {
          const Icon = cap.icon;
          return (
            <section
              key={cap.num}
              className="grid grid-cols-1 gap-6 rounded-2xl border border-zinc-200 bg-white p-7 lg:grid-cols-12 lg:items-center dark:border-zinc-800 dark:bg-zinc-900/50"
            >
              <div className="lg:col-span-4 space-y-2">
                <div className="flex items-center gap-2 text-blue-600 dark:text-blue-400">
                  <Icon className="h-5 w-5" />
                  <span className="text-xs font-semibold tabular-nums">
                    {cap.num}. {cap.title}
                  </span>
                </div>
                <h2 className="text-xl font-bold text-zinc-950 dark:text-zinc-50">
                  {cap.goal}
                </h2>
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
                    navigate('/app');
                  }}
                  className="inline-flex items-center gap-2 rounded-lg bg-zinc-950 px-4 py-2.5 text-sm font-semibold text-white hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-950 dark:hover:bg-zinc-200 whitespace-nowrap shrink-0"
                >
                  <span>Launch {cap.title.split(' ')[0]}</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </section>
          );
        })}
      </div>

      {/* Interactive Mobile App Preview */}
      <section className="mt-20 rounded-2xl border border-zinc-200 bg-white p-8 sm:p-10 dark:border-zinc-800 dark:bg-zinc-900/50">
        <MobileAppSimulator />
      </section>
    </main>
  );
}
