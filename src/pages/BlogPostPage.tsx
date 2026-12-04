import {useMemo} from 'react';
import {ArrowLeft, ArrowRight} from 'lucide-react';
import {useApp} from '../context/AppContext';
import {BLOG_POSTS} from '../data/seoContent';
import {usePageSeo} from '../lib/seo';

export function BlogPostPage({slug}: {slug: string}) {
  const {navigate} = useApp();
  const post = BLOG_POSTS.find((p) => p.slug === slug);

  const blogJsonLd = useMemo(() => {
    if (!post) return undefined;
    return {
      '@context': 'https://schema.org',
      '@type': 'BlogPosting',
      headline: post.title,
      description: post.metaDescription,
      author: {
        '@type': 'Person',
        name: post.author,
      },
      datePublished: post.publishedAt,
      publisher: {
        '@type': 'Organization',
        name: 'TeleChat',
      },
    };
  }, [post]);

  usePageSeo(`/blog/${slug}`, {
    title: post?.metaTitle || 'Article Not Found | TeleChat Blog',
    description:
      post?.metaDescription ||
      'Read engineering and SEO insights from the TeleChat team.',
    canonicalPath: `/blog/${slug}`,
    jsonLd: blogJsonLd,
  });

  if (!post) {
    return (
      <main className="mx-auto max-w-3xl px-4 py-20 text-center sm:px-6">
        <h1 className="text-3xl font-bold text-zinc-950 dark:text-zinc-50">
          Article Not Found
        </h1>
        <p className="mt-3 text-sm text-zinc-600 dark:text-zinc-400">
          The requested article URL could not be located.
        </p>
        <button
          type="button"
          onClick={() => navigate('/blog')}
          className="mt-6 inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to Blog</span>
        </button>
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
      <button
        type="button"
        onClick={() => navigate('/blog')}
        className="inline-flex items-center gap-1.5 text-sm font-medium text-zinc-600 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-zinc-100"
      >
        <ArrowLeft className="h-4 w-4" />
        <span>All articles</span>
      </button>

      <article className="mt-8">
        <header className="space-y-4 border-b border-zinc-200 pb-8 dark:border-zinc-800">
          <div className="flex flex-wrap items-center gap-2 text-xs text-zinc-500 dark:text-zinc-400">
            <span className="font-semibold text-blue-600 dark:text-blue-400">
              {post.category}
            </span>
            <span aria-hidden="true">·</span>
            <span>{post.publishedAt}</span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">{post.readTime}</span>
          </div>

          <h1 className="text-3xl font-extrabold tracking-tight text-zinc-950 sm:text-4xl dark:text-zinc-50 text-balance">
            {post.title}
          </h1>

          <p className="text-base leading-relaxed text-zinc-600 dark:text-zinc-400">
            {post.excerpt}
          </p>

          <p className="text-xs text-zinc-500 dark:text-zinc-400">
            By <strong className="text-zinc-900 dark:text-zinc-100">{post.author}</strong> ·{' '}
            {post.authorRole}
          </p>
        </header>

        <div className="mt-10 space-y-10">
          {post.sections.map((section) => (
            <section key={section.heading} className="space-y-4">
              <h2 className="text-2xl font-bold tracking-tight text-zinc-950 dark:text-zinc-50">
                {section.heading}
              </h2>
              {section.paragraphs.map((para, i) => (
                <p
                  key={i}
                  className="text-base leading-relaxed text-zinc-700 dark:text-zinc-300"
                >
                  {para}
                </p>
              ))}
              {section.codeSnippet && (
                <pre className="overflow-x-auto rounded-xl border border-zinc-200 bg-zinc-950 p-4 font-mono text-xs leading-relaxed text-zinc-100 dark:border-zinc-800">
                  <code>{section.codeSnippet}</code>
                </pre>
              )}
            </section>
          ))}
        </div>

        <aside className="mt-14 flex flex-col justify-between gap-4 rounded-2xl border border-zinc-200 bg-white p-7 sm:flex-row sm:items-center dark:border-zinc-800 dark:bg-zinc-900/50">
          <div>
            <h3 className="text-lg font-bold text-zinc-950 dark:text-zinc-50">
              Try TeleChat in your browser
            </h3>
            <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
              Test AI Chat, Website Builder, and Code Assistant live.
            </p>
          </div>
          <button
            type="button"
            onClick={() => navigate('/chat')}
            className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-700 whitespace-nowrap shrink-0"
          >
            <span>Open Workspace</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </aside>
      </article>
    </main>
  );
}
