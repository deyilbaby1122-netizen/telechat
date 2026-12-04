import React from 'react';
import {Moon, Sun} from 'lucide-react';
import {useApp} from '../context/AppContext';

export function Footer() {
  const {navigate, theme, toggleTheme, user} = useApp();

  const linkClick = (e: React.MouseEvent, path: string) => {
    e.preventDefault();
    navigate(path);
  };

  return (
    <footer className="border-t border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-950">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="md:col-span-4 space-y-4">
            <a
              href="/"
              onClick={(e) => linkClick(e, '/')}
              className="inline-flex items-center gap-2.5 text-xl font-bold tracking-tight text-zinc-950 dark:text-zinc-50"
            >
              <img
                src="/src/assets/images/telechat_app_icon_1796416518389.jpg"
                alt="TeleChat app icon"
                referrerPolicy="no-referrer"
                className="h-7 w-7 rounded-lg border border-zinc-200 bg-white object-cover dark:border-zinc-800"
              />
              <span>TeleChat</span>
            </a>
            <p className="max-w-sm text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
              An intelligent AI assistant website for fast conversations,
              full-stack code generation, live website building, and document
              analysis directly in your browser.
            </p>
            <div className="pt-2">
              <button
                type="button"
                onClick={toggleTheme}
                className="inline-flex items-center gap-2 rounded-lg border border-zinc-200 px-3 py-2 text-xs font-medium text-zinc-700 transition-colors hover:bg-zinc-100 dark:border-zinc-800 dark:text-zinc-300 dark:hover:bg-zinc-900"
              >
                {theme === 'dark' ? (
                  <>
                    <Sun className="h-3.5 w-3.5" />
                    <span>Switch to Light Mode</span>
                  </>
                ) : (
                  <>
                    <Moon className="h-3.5 w-3.5" />
                    <span>Switch to Dark Mode</span>
                  </>
                )}
              </button>
            </div>
          </div>

          <div className="md:col-span-2 space-y-3">
            <h3 className="text-sm font-semibold text-zinc-950 dark:text-zinc-50">
              Platform
            </h3>
            <ul className="space-y-2.5 text-sm text-zinc-600 dark:text-zinc-400">
              <li>
                <a
                  href="/chat"
                  onClick={(e) => linkClick(e, '/chat')}
                  className="hover:text-zinc-950 dark:hover:text-zinc-100"
                >
                  Live AI Chat
                </a>
              </li>
              <li>
                <a
                  href="/features"
                  onClick={(e) => linkClick(e, '/features')}
                  className="hover:text-zinc-950 dark:hover:text-zinc-100"
                >
                  Features
                </a>
              </li>
              <li>
                <a
                  href="/pricing"
                  onClick={(e) => linkClick(e, '/pricing')}
                  className="hover:text-zinc-950 dark:hover:text-zinc-100"
                >
                  Pricing
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3 space-y-3">
            <h3 className="text-sm font-semibold text-zinc-950 dark:text-zinc-50">
              Company & SEO
            </h3>
            <ul className="space-y-2.5 text-sm text-zinc-600 dark:text-zinc-400">
              <li>
                <a
                  href="/about"
                  onClick={(e) => linkClick(e, '/about')}
                  className="hover:text-zinc-950 dark:hover:text-zinc-100"
                >
                  About TeleChat
                </a>
              </li>
              <li>
                <a
                  href="/blog"
                  onClick={(e) => linkClick(e, '/blog')}
                  className="hover:text-zinc-950 dark:hover:text-zinc-100"
                >
                  Blog & Guides
                </a>
              </li>
              <li>
                <a
                  href="/contact"
                  onClick={(e) => linkClick(e, '/contact')}
                  className="hover:text-zinc-950 dark:hover:text-zinc-100"
                >
                  Contact & Help Center
                </a>
              </li>
              <li>
                <a
                  href="/sitemap.xml"
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-zinc-950 dark:hover:text-zinc-100"
                >
                  XML Sitemap
                </a>
              </li>
              <li>
                <a
                  href="/robots.txt"
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-zinc-950 dark:hover:text-zinc-100"
                >
                  Robots.txt
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3 space-y-3">
            <h3 className="text-sm font-semibold text-zinc-950 dark:text-zinc-50">
              Account
            </h3>
            <ul className="space-y-2.5 text-sm text-zinc-600 dark:text-zinc-400">
              {user ? (
                <li>
                  <span className="font-medium text-zinc-900 dark:text-zinc-100">
                    Signed in as {user.name}
                  </span>
                </li>
              ) : (
                <>
                  <li>
                    <a
                      href="/login"
                      onClick={(e) => linkClick(e, '/login')}
                      className="hover:text-zinc-950 dark:hover:text-zinc-100"
                    >
                      Sign In
                    </a>
                  </li>
                  <li>
                    <a
                      href="/signup"
                      onClick={(e) => linkClick(e, '/signup')}
                      className="hover:text-zinc-950 dark:hover:text-zinc-100"
                    >
                      Create Free Account
                    </a>
                  </li>
                </>
              )}
              <li>
                <a
                  href="/reset-password"
                  onClick={(e) => linkClick(e, '/reset-password')}
                  className="hover:text-zinc-950 dark:hover:text-zinc-100"
                >
                  Password Recovery
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-zinc-200 pt-8 text-xs text-zinc-500 sm:flex-row sm:items-center dark:border-zinc-800 dark:text-zinc-400">
          <p>© {new Date().getFullYear()} TeleChat. All rights reserved.</p>
          <p>Semantic HTML · Clean Permalinks · Schema.org Ready</p>
        </div>
      </div>
    </footer>
  );
}
