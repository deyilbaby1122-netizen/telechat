import Link from 'next/link';

export function Navbar() {
  return (
    <header className="border-b border-zinc-200 bg-white">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        <Link href="/" className="text-xl font-bold tracking-tight text-zinc-950 whitespace-nowrap">
          TeleChat
        </Link>
        <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-zinc-600">
          <Link href="/features" className="hover:text-zinc-950 whitespace-nowrap">Features</Link>
          <Link href="/pricing" className="hover:text-zinc-950 whitespace-nowrap">Pricing</Link>
          <Link href="/blog" className="hover:text-zinc-950 whitespace-nowrap">Blog</Link>
          <Link href="/about" className="hover:text-zinc-950 whitespace-nowrap">About</Link>
          <Link href="/contact" className="hover:text-zinc-950 whitespace-nowrap">Contact</Link>
        </nav>
        <Link
          href="/signup"
          className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700 whitespace-nowrap"
        >
          Start Free
        </Link>
      </div>
    </header>
  );
}
