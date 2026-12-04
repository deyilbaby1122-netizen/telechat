import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Reset Password',
  description: 'Recover access to your TeleChat account.',
  alternates: { canonical: '/reset-password' },
};

export default function ResetPasswordPage() {
  return (
    <main className="mx-auto max-w-md px-4 py-20">
      <div className="rounded-2xl border border-zinc-200 bg-white p-8">
        <h1 className="text-2xl font-bold text-zinc-950">Reset Password</h1>
        <p className="mt-2 text-sm text-zinc-600">Enter your account email to receive reset instructions.</p>
      </div>
    </main>
  );
}
