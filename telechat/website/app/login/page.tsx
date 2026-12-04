import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Sign In to TeleChat',
  description: 'Sign in to access your TeleChat AI conversations and builds.',
  alternates: { canonical: '/login' },
};

export default function LoginPage() {
  return (
    <main className="mx-auto max-w-md px-4 py-20">
      <div className="rounded-2xl border border-zinc-200 bg-white p-8">
        <h1 className="text-2xl font-bold text-zinc-950">Sign in to TeleChat</h1>
        <p className="mt-2 text-sm text-zinc-600">Connects to NEXT_PUBLIC_API_URL/api/auth/login.</p>
        <div className="mt-6 text-xs text-zinc-600">
          <Link href="/reset-password" className="text-blue-600 hover:underline">
            Forgot password?
          </Link>
        </div>
      </div>
    </main>
  );
}
