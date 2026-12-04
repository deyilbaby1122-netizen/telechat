import {ArrowRight, Globe, Lock, Zap} from 'lucide-react';
import {useApp} from '../context/AppContext';
import {SEO_IMAGES} from '../data/seoContent';
import {usePageSeo} from '../lib/seo';
import {SafeImage} from '../components/SafeImage';

export function AboutPage() {
  const {navigate} = useApp();
  usePageSeo('/about');

  return (
    <main className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-6 space-y-5">
          <p className="text-sm font-medium text-blue-600 dark:text-blue-400">
            About TeleChat
          </p>
          <h1 className="text-4xl font-extrabold tracking-tight text-zinc-950 sm:text-5xl dark:text-zinc-50 text-balance">
            Built to Turn Natural Language into Working Software
          </h1>
          <p className="text-base leading-relaxed text-zinc-600 dark:text-zinc-400">
            TeleChat was founded on a straightforward engineering thesis: an AI
            assistant is only as useful as the environment around it. Instead of
            trapping users inside a plain text box, TeleChat pairs fast streaming
            reasoning with live website rendering, code highlighting, file
            inspection, and search-optimized web architecture.
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            <button
              type="button"
              onClick={() => navigate('/chat')}
              className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-700"
            >
              <span>Open TeleChat Workspace</span>
              <ArrowRight className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => navigate('/features')}
              className="inline-flex items-center gap-2 rounded-lg border border-zinc-300 px-5 py-2.5 text-sm font-semibold text-zinc-900 hover:bg-zinc-100 dark:border-zinc-700 dark:text-zinc-100 dark:hover:bg-zinc-900"
            >
              <span>Explore Features</span>
            </button>
          </div>
        </div>

        <div className="lg:col-span-6 overflow-hidden rounded-2xl border border-zinc-200 dark:border-zinc-800">
          <SafeImage
            src={SEO_IMAGES.blogEngineering}
            alt="TeleChat engineering team working on software architecture"
            className="aspect-[4/3] w-full object-cover"
          />
        </div>
      </div>

      <div className="mt-20 grid grid-cols-1 gap-6 md:grid-cols-3">
        <section className="rounded-2xl border border-zinc-200 bg-white p-7 dark:border-zinc-800 dark:bg-zinc-900/50 space-y-3">
          <Zap className="h-5 w-5 text-blue-600 dark:text-blue-400" />
          <h2 className="text-lg font-bold text-zinc-950 dark:text-zinc-50">
            01. Server-First Streaming
          </h2>
          <p className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
            All model orchestration runs server-side over typed Express endpoints
            using Server-Sent Events, keeping credentials off client bundles while
            delivering sub-second token streaming.
          </p>
        </section>

        <section className="rounded-2xl border border-zinc-200 bg-white p-7 dark:border-zinc-800 dark:bg-zinc-900/50 space-y-3">
          <Globe className="h-5 w-5 text-blue-600 dark:text-blue-400" />
          <h2 className="text-lg font-bold text-zinc-950 dark:text-zinc-50">
            02. Clean Web & SEO Architecture
          </h2>
          <p className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
            Every route uses semantic HTML5, unique title tags and meta
            descriptions, clean permalinks, XML sitemaps, and Schema.org JSON-LD
            structured data for reliable search indexing.
          </p>
        </section>

        <section className="rounded-2xl border border-zinc-200 bg-white p-7 dark:border-zinc-800 dark:bg-zinc-900/50 space-y-3">
          <Lock className="h-5 w-5 text-blue-600 dark:text-blue-400" />
          <h2 className="text-lg font-bold text-zinc-950 dark:text-zinc-50">
            03. Security & Privacy
          </h2>
          <p className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
            Passwords are salted and hashed with bcrypt, session tokens are signed
            with JWT, and uploaded files are processed strictly for the active
            request.
          </p>
        </section>
      </div>
    </main>
  );
}
