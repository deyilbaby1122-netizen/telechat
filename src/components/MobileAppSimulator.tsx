import {useState} from 'react';
import {
  ChevronRight,
  Code2,
  Globe,
  Menu,
  MessageSquare,
  Plus,
  Send,
  Settings,
  Smartphone,
} from 'lucide-react';

type MobileScreenId =
  | 'splash'
  | 'onboarding'
  | 'auth'
  | 'chat'
  | 'sidebar'
  | 'settings';

const SCREEN_TABS: Array<{id: MobileScreenId; label: string}> = [
  {id: 'splash', label: '01. Splash'},
  {id: 'onboarding', label: '02. Onboarding'},
  {id: 'auth', label: '03. Auth'},
  {id: 'chat', label: '04. Chat'},
  {id: 'sidebar', label: '05. Sidebar'},
  {id: 'settings', label: '06. Settings'},
];

const ONBOARDING_SLIDES = [
  {
    title: 'Intelligent AI Conversations',
    body: 'Ask complex technical questions, draft clear writing, and reason through decisions in real time.',
  },
  {
    title: 'Website Builder in Your Pocket',
    body: 'Describe a landing page or portfolio and preview responsive HTML & Tailwind layouts instantly.',
  },
  {
    title: 'Code & File Analysis Anywhere',
    body: 'Inspect documents, debug TypeScript or Python, and sync every thread seamlessly with web.',
  },
];

export function MobileAppSimulator() {
  const [screen, setScreen] = useState<MobileScreenId>('chat');
  const [slideIdx, setSlideIdx] = useState(0);
  const [phoneDark, setPhoneDark] = useState(true);

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
      {/* Left controls & description */}
      <div className="lg:col-span-6 space-y-6">
        <div className="space-y-3">
          <p className="text-sm font-medium text-blue-600 dark:text-blue-400">
            React Native & Expo · iOS + Android
          </p>
          <h3 className="text-2xl font-bold tracking-tight text-zinc-950 sm:text-3xl dark:text-zinc-50 text-balance">
            One Native Codebase Across Six Focused Mobile Screens
          </h3>
          <p className="text-base leading-relaxed text-zinc-600 dark:text-zinc-400">
            Inspect the TeleChat mobile experience built with Expo Router. Every
            screen—from Splash and 3-slide Onboarding to Chat, Drawer Sidebar,
            and Settings—is included in the downloadable Launch Kit.
          </p>
        </div>

        <div
          role="tablist"
          aria-label="Mobile app screens"
          className="grid grid-cols-2 gap-2 sm:grid-cols-3"
        >
          {SCREEN_TABS.map((tab) => {
            const active = screen === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setScreen(tab.id)}
                className={`rounded-lg border px-3 py-2.5 text-left text-xs font-semibold transition-colors whitespace-nowrap ${
                  active
                    ? 'border-blue-600 bg-blue-600 text-white'
                    : 'border-zinc-200 bg-white text-zinc-700 hover:bg-zinc-100 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:bg-zinc-800'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        <div className="flex items-center justify-between border-t border-zinc-200 pt-4 text-xs text-zinc-500 dark:border-zinc-800 dark:text-zinc-400">
          <span>Interactive Preview Theme</span>
          <button
            type="button"
            onClick={() => setPhoneDark((d) => !d)}
            className="rounded-md border border-zinc-200 px-3 py-1.5 font-medium text-zinc-800 hover:bg-zinc-100 dark:border-zinc-800 dark:text-zinc-200 dark:hover:bg-zinc-900"
          >
            {phoneDark ? 'Device: Dark Mode' : 'Device: Light Mode'}
          </button>
        </div>
      </div>

      {/* Right device frame */}
      <div className="lg:col-span-6 flex justify-center">
        <div
          className={`w-[320px] rounded-[2.5rem] border-[6px] border-zinc-900 p-3 shadow-xl dark:border-zinc-700 ${
            phoneDark ? 'bg-zinc-950 text-zinc-100' : 'bg-white text-zinc-950'
          }`}
        >
          {/* Status bar */}
          <div className="mb-2 flex items-center justify-between px-4 pt-1 text-[11px] font-semibold tabular-nums opacity-75">
            <span>9:41</span>
            <div className="h-4 w-20 rounded-full bg-zinc-800/80 dark:bg-zinc-800" />
            <span>5G</span>
          </div>

          {/* Screen Viewport */}
          <div
            className={`h-[520px] overflow-hidden rounded-[1.75rem] border ${
              phoneDark
                ? 'border-zinc-800 bg-zinc-950'
                : 'border-zinc-200 bg-zinc-50'
            }`}
          >
            {screen === 'splash' && (
              <div className="flex h-full flex-col items-center justify-center p-6 text-center">
                <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-600 text-white">
                  <MessageSquare className="h-8 w-8" />
                </div>
                <p className="text-2xl font-bold tracking-tight">TeleChat</p>
                <p className="mt-2 text-xs opacity-65">
                  Your Intelligent AI Assistant
                </p>
              </div>
            )}

            {screen === 'onboarding' && (
              <div className="flex h-full flex-col justify-between p-6">
                <div className="flex justify-end">
                  <button
                    type="button"
                    onClick={() => setScreen('auth')}
                    className="text-xs font-medium opacity-70 hover:opacity-100"
                  >
                    Skip
                  </button>
                </div>

                <div className="space-y-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-600/15 text-blue-500">
                    {slideIdx === 0 && <MessageSquare className="h-6 w-6" />}
                    {slideIdx === 1 && <Globe className="h-6 w-6" />}
                    {slideIdx === 2 && <Code2 className="h-6 w-6" />}
                  </div>
                  <h4 className="text-xl font-bold leading-snug">
                    {ONBOARDING_SLIDES[slideIdx].title}
                  </h4>
                  <p className="text-sm leading-relaxed opacity-75">
                    {ONBOARDING_SLIDES[slideIdx].body}
                  </p>
                </div>

                <div className="space-y-4">
                  <div className="flex items-center gap-2">
                    {ONBOARDING_SLIDES.map((_, idx) => (
                      <button
                        key={idx}
                        type="button"
                        aria-label={`Slide ${idx + 1}`}
                        onClick={() => setSlideIdx(idx)}
                        className={`h-1.5 rounded-full transition-all ${
                          slideIdx === idx
                            ? 'w-6 bg-blue-600'
                            : 'w-2 bg-zinc-500/40'
                        }`}
                      />
                    ))}
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      slideIdx < 2
                        ? setSlideIdx((i) => i + 1)
                        : setScreen('auth')
                    }
                    className="w-full rounded-xl bg-blue-600 py-3 text-sm font-semibold text-white"
                  >
                    {slideIdx < 2 ? 'Next' : 'Get Started'}
                  </button>
                </div>
              </div>
            )}

            {screen === 'auth' && (
              <div className="flex h-full flex-col justify-center space-y-5 p-6">
                <div>
                  <h4 className="text-xl font-bold">Sign in to TeleChat</h4>
                  <p className="mt-1 text-xs opacity-70">
                    Sync conversations across iOS, Android, and Web.
                  </p>
                </div>
                <div className="space-y-3">
                  <div
                    className={`rounded-xl border px-3.5 py-2.5 text-xs ${
                      phoneDark
                        ? 'border-zinc-800 bg-zinc-900'
                        : 'border-zinc-200 bg-white'
                    }`}
                  >
                    alex@studio.dev
                  </div>
                  <div
                    className={`rounded-xl border px-3.5 py-2.5 text-xs ${
                      phoneDark
                        ? 'border-zinc-800 bg-zinc-900'
                        : 'border-zinc-200 bg-white'
                    }`}
                  >
                    ••••••••••••
                  </div>
                  <button
                    type="button"
                    onClick={() => setScreen('chat')}
                    className="w-full rounded-xl bg-blue-600 py-2.5 text-sm font-semibold text-white"
                  >
                    Continue
                  </button>
                </div>
                <p className="text-center text-xs opacity-65">
                  New here? Create an account
                </p>
              </div>
            )}

            {screen === 'chat' && (
              <div className="flex h-full flex-col">
                <div
                  className={`flex items-center justify-between border-b px-4 py-3 ${
                    phoneDark ? 'border-zinc-800' : 'border-zinc-200'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setScreen('sidebar')}
                    aria-label="Open mobile sidebar"
                  >
                    <Menu className="h-5 w-5" />
                  </button>
                  <span className="text-sm font-bold">TeleChat</span>
                  <button
                    type="button"
                    onClick={() => setScreen('settings')}
                    aria-label="Open mobile settings"
                  >
                    <Settings className="h-4 w-4 opacity-75" />
                  </button>
                </div>

                <div className="flex-1 space-y-3 overflow-y-auto p-4 text-xs">
                  <div className="ml-auto max-w-[82%] rounded-2xl bg-blue-600 px-3.5 py-2.5 text-white">
                    Build a responsive pricing section in Tailwind CSS.
                  </div>
                  <div
                    className={`max-w-[90%] rounded-2xl border p-3 leading-relaxed ${
                      phoneDark
                        ? 'border-zinc-800 bg-zinc-900'
                        : 'border-zinc-200 bg-white'
                    }`}
                  >
                    <p className="font-semibold mb-1">Generated Layout</p>
                    <p className="opacity-80">
                      Here is a 3-column pricing grid with monthly/annual toggle
                      and accessible contrast.
                    </p>
                    <div
                      className={`mt-2 rounded-lg p-2 font-mono text-[10px] ${
                        phoneDark ? 'bg-zinc-950' : 'bg-zinc-100'
                      }`}
                    >
                      {'<section className="grid md:grid-cols-3 gap-6">'}
                    </div>
                  </div>
                </div>

                <div
                  className={`border-t p-3 ${
                    phoneDark ? 'border-zinc-800' : 'border-zinc-200'
                  }`}
                >
                  <div
                    className={`flex items-center justify-between rounded-xl border px-3 py-2 text-xs ${
                      phoneDark
                        ? 'border-zinc-800 bg-zinc-900'
                        : 'border-zinc-200 bg-white'
                    }`}
                  >
                    <span className="opacity-60">Message TeleChat...</span>
                    <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-blue-600 text-white">
                      <Send className="h-3 w-3" />
                    </span>
                  </div>
                </div>
              </div>
            )}

            {screen === 'sidebar' && (
              <div className="flex h-full flex-col p-4">
                <div className="mb-4 flex items-center justify-between">
                  <span className="text-sm font-bold">Conversations</span>
                  <button
                    type="button"
                    onClick={() => setScreen('chat')}
                    className="inline-flex items-center gap-1 rounded-lg bg-blue-600 px-2.5 py-1.5 text-xs font-semibold text-white"
                  >
                    <Plus className="h-3.5 w-3.5" />
                    <span>New</span>
                  </button>
                </div>

                <div className="flex-1 space-y-2 text-xs">
                  {[
                    'SaaS Landing Page Draft',
                    'Express JWT Middleware',
                    'Q4 Revenue CSV Audit',
                    'App Store ASO Keywords',
                  ].map((item, i) => (
                    <button
                      key={item}
                      type="button"
                      onClick={() => setScreen('chat')}
                      className={`flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-left ${
                        i === 0
                          ? phoneDark
                            ? 'bg-zinc-900 font-semibold'
                            : 'bg-zinc-200/70 font-semibold'
                          : 'opacity-75 hover:opacity-100'
                      }`}
                    >
                      <span className="truncate">{item}</span>
                      <ChevronRight className="h-3.5 w-3.5 shrink-0 opacity-50" />
                    </button>
                  ))}
                </div>

                <div
                  className={`space-y-2 border-t pt-3 text-xs ${
                    phoneDark ? 'border-zinc-800' : 'border-zinc-200'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setScreen('chat')}
                    className="flex w-full items-center gap-2 rounded-lg px-2 py-2 hover:bg-blue-600/10"
                  >
                    <Globe className="h-4 w-4 text-blue-500" />
                    <span>Open Website Builder</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setScreen('settings')}
                    className="flex w-full items-center gap-2 rounded-lg px-2 py-2 hover:bg-blue-600/10"
                  >
                    <Settings className="h-4 w-4 opacity-70" />
                    <span>Settings & Plan</span>
                  </button>
                </div>
              </div>
            )}

            {screen === 'settings' && (
              <div className="flex h-full flex-col p-4">
                <div className="mb-4 flex items-center justify-between">
                  <button
                    type="button"
                    onClick={() => setScreen('chat')}
                    className="text-xs font-semibold text-blue-500"
                  >
                    Done
                  </button>
                  <span className="text-sm font-bold">Settings</span>
                  <Smartphone className="h-4 w-4 opacity-50" />
                </div>

                <div className="space-y-3 text-xs">
                  {[
                    {k: 'Account', v: 'alex@studio.dev'},
                    {k: 'Appearance', v: phoneDark ? 'Dark' : 'Light'},
                    {k: 'Language', v: 'English (US)'},
                    {k: 'Subscription', v: 'TeleChat Plus'},
                    {k: 'Help Center', v: 'Docs & Support'},
                  ].map((row) => (
                    <div
                      key={row.k}
                      className={`flex items-center justify-between rounded-xl border px-3.5 py-3 ${
                        phoneDark
                          ? 'border-zinc-800 bg-zinc-900'
                          : 'border-zinc-200 bg-white'
                      }`}
                    >
                      <span className="font-medium">{row.k}</span>
                      <span className="opacity-65">{row.v}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
