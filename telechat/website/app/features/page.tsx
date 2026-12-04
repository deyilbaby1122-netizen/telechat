import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Features — AI Chat, Website Builder & Code',
  description:
    'Explore TeleChat AI Chat, Website Builder, Code Assistant, File Analysis, and Content Generation tools.',
  alternates: { canonical: '/features' },
};

const FEATURES = [
  { title: 'AI Chat', desc: 'Fast multi-turn conversations on technical, creative, and business topics.' },
  { title: 'Website Builder', desc: 'Generate responsive HTML5 and Tailwind CSS layouts from plain text prompts.' },
  { title: 'Code Assistant', desc: 'Write, debug, refactor, and explain TypeScript, Python, and SQL code.' },
  { title: 'File Analysis', desc: 'Analyze CSVs, JSON payloads, documents, and screenshots accurately.' },
  { title: 'Image & Content Creation', desc: 'Draft SEO articles, product copy, emails, and visual concepts.' },
];

export default function FeaturesPage() {
  return (
    <main className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <h1 className="text-4xl font-extrabold tracking-tight text-zinc-950">
        TeleChat Platform Features
      </h1>
      <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {FEATURES.map((f) => (
          <section key={f.title} className="rounded-2xl border border-zinc-200 bg-white p-6">
            <h2 className="text-xl font-bold text-zinc-950">{f.title}</h2>
            <p className="mt-2 text-sm text-zinc-600">{f.desc}</p>
          </section>
        ))}
      </div>
    </main>
  );
}
