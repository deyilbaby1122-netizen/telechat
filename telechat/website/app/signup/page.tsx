import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Create Free TeleChat Account',
  description: 'Sign up for TeleChat to chat with AI, build websites, and sync across mobile.',
  alternates: { canonical: '/signup' },
};

export default function SignUpPage() {
  return (
    <main className="mx-auto max-w-md px-4 py-20">
      <div className="rounded-2xl border border-zinc-200 bg-white p-8">
        <h1 className="text-2xl font-bold text-zinc-950">Create Free Account</h1>
        <p className="mt-2 text-sm text-zinc-600">Connects to NEXT_PUBLIC_API_URL/api/auth/register.</p>
        <div className="mt-6 text-xs text-zinc-600">
          <Link href="/login" className="text-blue-600 hover:underline">
            Already have an account? Sign In
          </Link>
        </div>
      </div>
    </main>
  );
}
