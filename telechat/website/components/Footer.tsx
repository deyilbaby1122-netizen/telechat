import Link from 'next/link';

export function Footer() {
  return (
    <footer className="border-t border-zinc-200 bg-white py-10">
      <div className="mx-auto flex max-w-7xl flex-col justify-between gap-6 px-4 text-sm text-zinc-600 sm:flex-row sm:px-6 lg:px-8">
        <div>
          <p className="font-bold text-zinc-950">TeleChat</p>
          <p className="mt-1 text-xs">Intelligent AI Assistant for Web, iOS, and Android.</p>
        </div>
        <div className="flex flex-wrap gap-6 text-xs">
          <Link href="/features">Features</Link>
          <Link href="/pricing">Pricing</Link>
          <Link href="/blog">Blog</Link>
          <Link href="/about">About</Link>
          <Link href="/contact">Contact</Link>
          <Link href="/login">Sign In</Link>
        </div>
      </div>
    </footer>
  );
}
