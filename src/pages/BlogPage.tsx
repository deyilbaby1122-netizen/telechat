import {useMemo, useState} from 'react';
import {ArrowRight} from 'lucide-react';
import {useApp} from '../context/AppContext';
import {BLOG_POSTS, SEO_IMAGES} from '../data/seoContent';
import {usePageSeo} from '../lib/seo';
import {SafeImage} from '../components/SafeImage';

export function BlogPage() {
  const {navigate} = useApp();
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  usePageSeo('/blog');

  const categories = useMemo(
    () => ['All', ...Array.from(new Set(BLOG_POSTS.map((p) => p.category)))],
    [],
  );

  const filteredPosts = useMemo(
    () =>
      selectedCategory === 'All'
        ? BLOG_POSTS
        : BLOG_POSTS.filter((p) => p.category === selectedCategory),
    [selectedCategory],
  );

  return (
    <main className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-7 space-y-4">
          <p className="text-sm font-medium text-blue-600 dark:text-blue-400">
            TeleChat Engineering & SEO Journal
          </p>
          <h1 className="text-4xl font-extrabold tracking-tight text-zinc-950 sm:text-5xl dark:text-zinc-50 text-balance">
            Guides on AI Chat, Website Building, SEO, and Mobile Apps
          </h1>
          <p className="max-w-2xl text-base text-zinc-600 dark:text-zinc-400">
            Practical playbooks written by the TeleChat product and systems team.
          </p>
        </div>

        <div className="lg:col-span-5 overflow-hidden rounded-2xl border border-zinc-200 dark:border-zinc-800">
          <SafeImage
            src={SEO_IMAGES.blogEngineering}
            alt="Software architect reviewing notes and code for TeleChat blog"
            className="aspect-[16/9] w-full object-cover"
          />
        </div>
      </div>

      {/* Category Filter Tabs */}
      <div
        role="tablist"
        aria-label="Filter articles by category"
        className="mt-12 flex flex-wrap items-center gap-1.5 border-b border-zinc-200 pb-4 dark:border-zinc-800"
      >
        {categories.map((cat) => {
          const active = selectedCategory === cat;
          return (
            <button
              key={cat}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setSelectedCategory(cat)}
              className={`rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                active
                  ? 'bg-zinc-950 text-white dark:bg-zinc-100 dark:text-zinc-950'
                  : 'text-zinc-600 hover:bg-zinc-100 dark:text-zinc-400 dark:hover:bg-zinc-900'
              }`}
            >
              {cat}
            </button>
          );
        })}
      </div>

      {/* Articles List */}
      <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
        {filteredPosts.map((post) => (
          <article
            key={post.slug}
            className="flex flex-col justify-between rounded-2xl border border-zinc-200 bg-white p-7 transition-colors hover:border-zinc-300 dark:border-zinc-800 dark:bg-zinc-900/50 dark:hover:border-zinc-700"
          >
            <div>
              {/* Clean unboxed metadata with typographic separators */}
              <div className="flex flex-wrap items-center gap-2 text-xs text-zinc-500 dark:text-zinc-400">
                <span className="font-medium text-blue-600 dark:text-blue-400">
                  {post.category}
                </span>
                <span aria-hidden="true">·</span>
                <span>{post.publishedAt}</span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">{post.readTime}</span>
              </div>

              <h2 className="mt-3 text-xl font-bold leading-snug text-zinc-950 dark:text-zinc-50">
                <a
                  href={`/blog/${post.slug}`}
                  onClick={(e) => {
                    e.preventDefault();
                    navigate(`/blog/${post.slug}`);
                  }}
                  className="hover:text-blue-600 dark:hover:text-blue-400"
                >
                  {post.title}
                </a>
              </h2>

              <p className="mt-3 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                {post.excerpt}
              </p>
            </div>

            <div className="mt-6 flex items-center justify-between border-t border-zinc-100 pt-4 text-xs dark:border-zinc-800">
              <span className="text-zinc-600 dark:text-zinc-400">
                {post.author} · {post.authorRole}
              </span>
              <a
                href={`/blog/${post.slug}`}
                onClick={(e) => {
                  e.preventDefault();
                  navigate(`/blog/${post.slug}`);
                }}
                className="inline-flex items-center gap-1 font-semibold text-zinc-950 hover:text-blue-600 dark:text-zinc-100 dark:hover:text-blue-400 whitespace-nowrap shrink-0"
              >
                <span>Read article</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </article>
        ))}
      </div>
    </main>
  );
}
