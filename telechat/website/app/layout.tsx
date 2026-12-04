import type { Metadata } from 'next';
import Script from 'next/script';
import { DM_Sans, Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';

const displayFont = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-display',
});

const bodyFont = DM_Sans({
  subsets: ['latin'],
  variable: '--font-sans',
});

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://telechat.app';
const GA_ID = process.env.NEXT_PUBLIC_GA_ID;

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'TeleChat — Your Intelligent AI Assistant',
    template: '%s | TeleChat',
  },
  description:
    'Chat with TeleChat AI, generate production code, build complete websites, and analyze documents across web, iOS, and Android.',
  keywords: [
    'telechat',
    'ai assistant',
    'ai chat',
    'chat with ai',
    'ai website builder',
    'ai code generator',
    'create website with ai',
    'ai app builder',
    'intelligent chatbot',
    'free ai assistant',
  ],
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    siteName: 'TeleChat',
    title: 'TeleChat — Your Intelligent AI Assistant',
    description:
      'Chat with TeleChat AI, generate production code, build complete websites, and analyze files.',
    url: SITE_URL,
  },
  twitter: {
    card: 'summary_large_image',
    title: 'TeleChat — Your Intelligent AI Assistant',
    description:
      'Chat with TeleChat AI, write code, build websites, and analyze documents.',
  },
  verification: {
    google: process.env.NEXT_PUBLIC_GSC_VERIFICATION || undefined,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        name: 'TeleChat',
        url: SITE_URL,
      },
      {
        '@type': 'SoftwareApplication',
        name: 'TeleChat — AI Assistant',
        applicationCategory: 'ProductivityApplication',
        operatingSystem: 'Web, iOS, Android',
        offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
      },
    ],
  };

  return (
    <html lang="en" className={`${displayFont.variable} ${bodyFont.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-screen flex flex-col font-sans antialiased">
        {GA_ID && GA_ID !== 'G-XXXXXXXXXX' && (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`}
              strategy="afterInteractive"
            />
            <Script id="ga4-init" strategy="afterInteractive">
              {`window.dataLayer = window.dataLayer || []; function gtag(){dataLayer.push(arguments);} gtag('js', new Date()); gtag('config', '${GA_ID}');`}
            </Script>
          </>
        )}
        <Navbar />
        <div className="flex-1">{children}</div>
        <Footer />
      </body>
    </html>
  );
}
