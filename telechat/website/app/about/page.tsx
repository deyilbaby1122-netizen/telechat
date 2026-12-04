import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'About TeleChat — Mission & Architecture',
  description:
    'Learn about the TeleChat platform mission, privacy-first architecture, and unified web and mobile engineering.',
  alternates: { canonical: '/about' },
};

export default function AboutPage() {
  return (
    <main className="mx-auto max-w-4xl px-4 py-16 sm:px-6">
      <h1 className="text-4xl font-extrabold tracking-tight text-zinc-950">
        About TeleChat
      </h1>
      <p className="mt-4 text-base leading-relaxed text-zinc-600">
        TeleChat builds fast, reliable AI software that turns plain prompts into
        production websites, clean source code, and actionable document analysis
        across desktop browsers, iOS, and Android.
      </p>
    </main>
  );
}
