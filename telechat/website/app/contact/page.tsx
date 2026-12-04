import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Contact & Help Center',
  description:
    'Get support for TeleChat web, iOS, and Android apps or contact our engineering and billing team.',
  alternates: { canonical: '/contact' },
};

export default function ContactPage() {
  return (
    <main className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
      <h1 className="text-4xl font-extrabold tracking-tight text-zinc-950">
        Contact & Help Center
      </h1>
      <p className="mt-4 text-sm text-zinc-600">
        Reach our support team at support@telechat.app or browse product documentation.
      </p>
    </main>
  );
}
