import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Blog — AI, Productivity & Coding Guides',
  description:
    'Read SEO-optimized engineering articles on building websites with AI, coding workflows, and mobile deployment.',
  alternates: { canonical: '/blog' },
};

const ARTICLES = [
  {
    slug: 'how-telechat-builds-websites-in-seconds',
    title: 'How TeleChat Generates Production-Ready Websites from Plain Prompts',
    date: 'November 18, 2026',
  },
  {
    slug: 'seo-architecture-for-ai-saas-platforms',
    title: 'Technical SEO Architecture for AI SaaS Platforms in 2026',
    date: 'November 12, 2026',
  },
];

export default function BlogPage() {
  return (
    <main className="mx-auto max-w-5xl px-4 py-16 sm:px-6">
      <h1 className="text-4xl font-extrabold tracking-tight text-zinc-950">
        TeleChat Blog
      </h1>
      <div className="mt-10 space-y-6">
        {ARTICLES.map((post) => (
          <article key={post.slug} className="rounded-2xl border border-zinc-200 bg-white p-6">
            <p className="text-xs text-zinc-500">{post.date}</p>
            <h2 className="mt-2 text-xl font-bold text-zinc-950">
              <Link href={`/blog/${post.slug}`} className="hover:text-blue-600">
                {post.title}
              </Link>
            </h2>
          </article>
        ))}
      </div>
    </main>
  );
}
