import {useEffect, useState} from 'react';
import {Check, CheckSquare, Copy, Download, FolderGit2, Square} from 'lucide-react';
import {ASO_METADATA} from '../data/seoContent';
import {usePageSeo} from '../lib/seo';

const CHECKLIST_STORAGE_KEY = 'telechat_launch_checklist';

const WEBSITE_SEO_CHECKLIST = [
  'Each page has a unique <title> (50–60 chars)',
  'Each page has a unique meta description (150–160 chars)',
  'Single H1 tag on every page with logical H2–H6 hierarchy',
  'Descriptive alt text configured on all images',
  'XML sitemap submitted to Google Search Console',
  'robots.txt verified at root domain',
  'Mobile-friendly responsive layout passes viewport checks',
  'HTTPS and clean canonical permalinks enabled',
];

const STORE_CHECKLIST = [
  'Google Play Developer account created ($25 one-time)',
  'Play Store Icon (512×512), Feature Graphic (1024×500), and screenshots ready',
  'Signed AAB generated via EAS Build and submitted to Play Console',
  'Apple Developer Program active ($99/year)',
  'App Store Icon (1024×1024) and 6.7" / 6.5" iPhone screenshots uploaded',
  'App Store Connect metadata, subtitle, and privacy policy URL submitted',
];

function CopyField({
  label,
  value,
  multiline = false,
}: {
  label: string;
  value: string;
  multiline?: boolean;
}) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(value);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <div className="space-y-1.5 border-b border-zinc-200 pb-4 last:border-b-0 last:pb-0 dark:border-zinc-800">
      <div className="flex items-center justify-between gap-4">
        <span className="text-xs font-semibold text-zinc-600 dark:text-zinc-400">
          {label}
        </span>
        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex items-center gap-1 rounded-md border border-zinc-200 px-2.5 py-1 text-xs font-medium text-zinc-700 hover:bg-zinc-100 dark:border-zinc-700 dark:text-zinc-300 dark:hover:bg-zinc-800 whitespace-nowrap shrink-0"
        >
          {copied ? (
            <>
              <Check className="h-3.5 w-3.5 text-emerald-600" />
              <span>Copied</span>
            </>
          ) : (
            <>
              <Copy className="h-3.5 w-3.5" />
              <span>Copy</span>
            </>
          )}
        </button>
      </div>
      {multiline ? (
        <pre className="whitespace-pre-wrap rounded-lg bg-zinc-50 p-3 font-sans text-xs leading-relaxed text-zinc-800 dark:bg-zinc-950 dark:text-zinc-200">
          {value}
        </pre>
      ) : (
        <p className="text-sm font-medium text-zinc-950 dark:text-zinc-100">
          {value}
        </p>
      )}
    </div>
  );
}

export function LaunchKitPage() {
  usePageSeo('/launch-kit');
  const [activeStore, setActiveStore] = useState<'play' | 'apple' | 'seo'>('play');
  const [checked, setChecked] = useState<Record<string, boolean>>(() => {
    try {
      const saved = localStorage.getItem(CHECKLIST_STORAGE_KEY);
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });

  useEffect(() => {
    localStorage.setItem(CHECKLIST_STORAGE_KEY, JSON.stringify(checked));
  }, [checked]);

  const toggleItem = (item: string) => {
    setChecked((prev) => ({...prev, [item]: !prev[item]}));
  };

  const allItems = [...WEBSITE_SEO_CHECKLIST, ...STORE_CHECKLIST];
  const completedCount = allItems.filter((item) => checked[item]).length;

  return (
    <main className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="flex flex-col justify-between gap-6 border-b border-zinc-200 pb-10 lg:flex-row lg:items-end dark:border-zinc-800">
        <div className="max-w-3xl space-y-4">
          <p className="text-sm font-medium text-blue-600 dark:text-blue-400">
            Complete Launch Bundle · Web + Backend + iOS + Android
          </p>
          <h1 className="text-4xl font-extrabold tracking-tight text-zinc-950 sm:text-5xl dark:text-zinc-50 text-balance">
            TeleChat Store Listings, SEO Setup & Source Code Bundle
          </h1>
          <p className="text-base text-zinc-600 dark:text-zinc-400">
            Download the complete multi-platform project archive (`telechat/website`
            Next.js 14+, `telechat/backend` Express + MongoDB, `telechat/mobile-app`
            React Native Expo, and `telechat/docs`) or copy App Store and Google
            Play ASO listings directly below.
          </p>
        </div>

        <a
          href="/api/launch-kit/download"
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-blue-700 whitespace-nowrap shrink-0 self-start lg:self-auto"
        >
          <Download className="h-4 w-4" />
          <span>Download Complete Kit (.zip)</span>
        </a>
      </div>

      {/* Directory Map */}
      <section className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          {
            folder: 'telechat/website',
            desc: 'Next.js 14+ App Router with per-page metadata, sitemap.xml, robots.txt & Schema.org',
          },
          {
            folder: 'telechat/backend',
            desc: 'Node.js + Express + MongoDB User/Conversation models + OpenAI chat API routes',
          },
          {
            folder: 'telechat/mobile-app',
            desc: 'React Native + Expo Router with Splash, Onboarding, Auth, Chat, Sidebar & Settings',
          },
          {
            folder: 'telechat/docs',
            desc: 'SEO-ASO-GUIDE.md, PLAYSTORE-SETUP.md, APPSTORE-SETUP.md & DEPLOYMENT.md',
          },
        ].map((item) => (
          <div
            key={item.folder}
            className="rounded-xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-900/50"
          >
            <div className="flex items-center gap-2 text-blue-600 dark:text-blue-400">
              <FolderGit2 className="h-4 w-4 shrink-0" />
              <span className="font-mono text-xs font-semibold">{item.folder}</span>
            </div>
            <p className="mt-2 text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
              {item.desc}
            </p>
          </div>
        ))}
      </section>

      {/* Store ASO & Analytics Tabs */}
      <section className="mt-14">
        <div
          role="tablist"
          aria-label="Store and SEO configuration tabs"
          className="inline-flex flex-wrap gap-1.5 rounded-xl border border-zinc-200 bg-zinc-100 p-1.5 dark:border-zinc-800 dark:bg-zinc-900"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeStore === 'play'}
            onClick={() => setActiveStore('play')}
            className={`rounded-lg px-4 py-2 text-xs font-semibold transition-colors whitespace-nowrap ${
              activeStore === 'play'
                ? 'bg-white text-zinc-950 shadow-xs dark:bg-zinc-800 dark:text-zinc-50'
                : 'text-zinc-600 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-zinc-100'
            }`}
          >
            Google Play Store ASO
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeStore === 'apple'}
            onClick={() => setActiveStore('apple')}
            className={`rounded-lg px-4 py-2 text-xs font-semibold transition-colors whitespace-nowrap ${
              activeStore === 'apple'
                ? 'bg-white text-zinc-950 shadow-xs dark:bg-zinc-800 dark:text-zinc-50'
                : 'text-zinc-600 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-zinc-100'
            }`}
          >
            Apple App Store ASO
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeStore === 'seo'}
            onClick={() => setActiveStore('seo')}
            className={`rounded-lg px-4 py-2 text-xs font-semibold transition-colors whitespace-nowrap ${
              activeStore === 'seo'
                ? 'bg-white text-zinc-950 shadow-xs dark:bg-zinc-800 dark:text-zinc-50'
                : 'text-zinc-600 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-zinc-100'
            }`}
          >
            GA4 & Search Console
          </button>
        </div>

        <div className="mt-6 rounded-2xl border border-zinc-200 bg-white p-7 dark:border-zinc-800 dark:bg-zinc-900/50">
          {activeStore === 'play' && (
            <div className="space-y-5">
              <h2 className="text-xl font-bold text-zinc-950 dark:text-zinc-50">
                Google Play Console — Ready-to-Copy Listing
              </h2>
              <CopyField label="App Title (max 30 chars)" value={ASO_METADATA.googlePlay.title} />
              <CopyField
                label="Short Description (max 80 chars)"
                value={ASO_METADATA.googlePlay.shortDescription}
              />
              <CopyField
                label="Full Description"
                value={ASO_METADATA.googlePlay.fullDescription}
                multiline
              />
              <CopyField
                label="Tags / Keywords"
                value={ASO_METADATA.googlePlay.keywords}
              />
              <CopyField
                label="Category & Required Graphics"
                value={`${ASO_METADATA.googlePlay.category} — ${ASO_METADATA.googlePlay.graphics.join(' | ')}`}
              />
            </div>
          )}

          {activeStore === 'apple' && (
            <div className="space-y-5">
              <h2 className="text-xl font-bold text-zinc-950 dark:text-zinc-50">
                Apple App Store Connect — Ready-to-Copy Listing
              </h2>
              <CopyField label="App Name (max 30 chars)" value={ASO_METADATA.appleAppStore.name} />
              <CopyField
                label="Subtitle (max 30 chars)"
                value={ASO_METADATA.appleAppStore.subtitle}
              />
              <CopyField
                label="Keywords Field (max 100 chars, comma-separated, no spaces)"
                value={ASO_METADATA.appleAppStore.keywords}
              />
              <CopyField
                label="Promotional & Full Description"
                value={ASO_METADATA.appleAppStore.description}
                multiline
              />
              <CopyField
                label="Primary Category & Required Assets"
                value={`${ASO_METADATA.appleAppStore.category} — ${ASO_METADATA.appleAppStore.graphics.join(' | ')}`}
              />
            </div>
          )}

          {activeStore === 'seo' && (
            <div className="space-y-6">
              <h2 className="text-xl font-bold text-zinc-950 dark:text-zinc-50">
                Google Analytics 4 & Google Search Console Setup
              </h2>
              <CopyField
                label="1. Google Analytics 4 Snippet (add to Next.js app/layout.tsx or index.html)"
                multiline
                value={`<script async src="https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'G-XXXXXXXXXX');
</script>`}
              />
              <CopyField
                label="2. Google Search Console Meta Verification Tag"
                value={`<meta name="google-site-verification" content="YOUR_SEARCH_CONSOLE_TOKEN" />`}
              />
              <CopyField
                label="3. Submit Sitemap URL inside Google Search Console"
                value="https://telechat.app/sitemap.xml"
              />
            </div>
          )}
        </div>
      </section>

      {/* Interactive Launch Checklist */}
      <section className="mt-14 rounded-2xl border border-zinc-200 bg-white p-7 dark:border-zinc-800 dark:bg-zinc-900/50">
        <div className="mb-6 flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
          <div>
            <h2 className="text-xl font-bold text-zinc-950 dark:text-zinc-50">
              Pre-Launch SEO & App Publishing Checklist
            </h2>
            <p className="mt-1 text-xs text-zinc-600 dark:text-zinc-400">
              Track your website SEO verification and Play Store / App Store
              submission readiness.
            </p>
          </div>
          <span className="text-sm font-semibold text-blue-600 tabular-nums dark:text-blue-400">
            {completedCount} / {allItems.length} completed
          </span>
        </div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
          <div>
            <h3 className="mb-3 text-sm font-bold text-zinc-950 dark:text-zinc-100">
              Website SEO Checklist
            </h3>
            <ul className="space-y-2.5">
              {WEBSITE_SEO_CHECKLIST.map((item) => {
                const isChecked = !!checked[item];
                return (
                  <li key={item}>
                    <button
                      type="button"
                      onClick={() => toggleItem(item)}
                      className="flex w-full items-start gap-2.5 text-left text-sm text-zinc-700 hover:text-zinc-950 dark:text-zinc-300 dark:hover:text-zinc-50"
                    >
                      {isChecked ? (
                        <CheckSquare className="mt-0.5 h-4 w-4 shrink-0 text-blue-600" />
                      ) : (
                        <Square className="mt-0.5 h-4 w-4 shrink-0 text-zinc-400" />
                      )}
                      <span className={isChecked ? 'line-through opacity-65' : ''}>
                        {item}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>

          <div>
            <h3 className="mb-3 text-sm font-bold text-zinc-950 dark:text-zinc-100">
              Google Play & Apple App Store Checklist
            </h3>
            <ul className="space-y-2.5">
              {STORE_CHECKLIST.map((item) => {
                const isChecked = !!checked[item];
                return (
                  <li key={item}>
                    <button
                      type="button"
                      onClick={() => toggleItem(item)}
                      className="flex w-full items-start gap-2.5 text-left text-sm text-zinc-700 hover:text-zinc-950 dark:text-zinc-300 dark:hover:text-zinc-50"
                    >
                      {isChecked ? (
                        <CheckSquare className="mt-0.5 h-4 w-4 shrink-0 text-blue-600" />
                      ) : (
                        <Square className="mt-0.5 h-4 w-4 shrink-0 text-zinc-400" />
                      )}
                      <span className={isChecked ? 'line-through opacity-65' : ''}>
                        {item}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </section>
    </main>
  );
}
