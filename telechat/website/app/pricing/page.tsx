import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Pricing — Free, Plus & Pro AI Plans',
  description:
    'Compare TeleChat Free, Plus, and Pro subscription plans for individuals, builders, and engineering teams.',
  alternates: { canonical: '/pricing' },
};

const PLANS = [
  { name: 'Free', price: '$0', desc: '50 daily messages, starter website builds, 2 MB file uploads.' },
  { name: 'Plus', price: '$20/mo', desc: 'Unlimited chat, HTML exports, 25 MB file analysis, priority speed.' },
  { name: 'Pro', price: '$49/mo', desc: 'Team workspaces, 100 MB file analysis, custom SEO meta exports.' },
];

export default function PricingPage() {
  return (
    <main className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <h1 className="text-4xl font-extrabold tracking-tight text-zinc-950">
        Simple, Transparent Pricing
      </h1>
      <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
        {PLANS.map((p) => (
          <section key={p.name} className="rounded-2xl border border-zinc-200 bg-white p-8">
            <h2 className="text-2xl font-bold text-zinc-950">{p.name}</h2>
            <p className="mt-2 text-3xl font-extrabold text-zinc-950">{p.price}</p>
            <p className="mt-4 text-sm text-zinc-600">{p.desc}</p>
          </section>
        ))}
      </div>
    </main>
  );
}
