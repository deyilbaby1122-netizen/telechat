import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'TeleChat — Your Intelligent AI Assistant',
  description:
    'Chat with TeleChat AI, generate production code, build complete websites, and analyze files across web, iOS, and Android.',
  alternates: { canonical: '/' },
};

export default function HomePage() {
  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: [
      {
        '@type': 'Question',
        name: 'What can I build with TeleChat?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'TeleChat combines AI Chat, Website Builder, Code Assistant, File Analysis, and Content Creation in one cross-platform workspace.',
        },
      },
    ],
  };

  return (
    <main className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <section className="max-w-3xl space-y-6">
        <p className="text-sm font-medium text-blue-600">Web · iOS · Android</p>
        <h1 className="text-4xl font-extrabold tracking-tight text-zinc-950 sm:text-5xl">
          TeleChat — Your Intelligent AI Assistant
        </h1>
        <p className="text-lg text-zinc-600">
          Chat with AI, write and debug production code, create responsive websites
          with AI, and analyze documents from any device.
        </p>
        <div className="flex flex-wrap gap-3">
          <Link
            href="/signup"
            className="rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-700"
          >
            Start Free
          </Link>
          <Link
            href="/features"
            className="rounded-lg border border-zinc-300 px-5 py-2.5 text-sm font-semibold text-zinc-900 hover:bg-zinc-100"
          >
            Explore Features
          </Link>
        </div>
      </section>
    </main>
  );
}
