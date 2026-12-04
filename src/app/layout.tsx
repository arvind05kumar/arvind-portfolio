import type { Metadata } from 'next';
import localFont from 'next/font/local';
import { Analytics } from '@vercel/analytics/react';
import { PORTFOLIO_CONTENT } from '@/data/content';
import { MotionProvider } from '@/components/ui/MotionPrimitives';
import { ToastProvider } from '@/components/ui/ToastProvider';
import './globals.css';

const inter = localFont({
  src: '../fonts/Inter-latin.woff2',
  weight: '400 700',
  variable: '--font-inter',
  display: 'swap',
});

const spaceGrotesk = localFont({
  src: '../fonts/SpaceGrotesk-latin.woff2',
  weight: '400 700',
  variable: '--font-space-grotesk',
  display: 'swap',
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://arvind-kumar.vercel.app';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: `${PORTFOLIO_CONTENT.meta.name} | ${PORTFOLIO_CONTENT.meta.title}`,
  description: PORTFOLIO_CONTENT.about.paragraphs[0],
  keywords: [
    'Arvind Kumar',
    'Creative Technologist',
    'Full Stack Developer',
    'IIT Patna',
    'GenAI Developer',
    'Next.js Portfolio',
    'Data Scientist',
  ],
  authors: [{ name: PORTFOLIO_CONTENT.meta.name, url: siteUrl }],
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: siteUrl,
    title: `${PORTFOLIO_CONTENT.meta.name} — ${PORTFOLIO_CONTENT.meta.title}`,
    description: PORTFOLIO_CONTENT.meta.tagline,
    siteName: `${PORTFOLIO_CONTENT.meta.name} Portfolio`,
  },
  twitter: {
    card: 'summary_large_image',
    title: `${PORTFOLIO_CONTENT.meta.name} — ${PORTFOLIO_CONTENT.meta.title}`,
    description: PORTFOLIO_CONTENT.meta.tagline,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const personJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: PORTFOLIO_CONTENT.meta.name,
    jobTitle: PORTFOLIO_CONTENT.meta.title,
    description: PORTFOLIO_CONTENT.meta.tagline,
    email: `mailto:${PORTFOLIO_CONTENT.meta.email}`,
    url: siteUrl,
    affiliation: {
      '@type': 'CollegeOrUniversity',
      name: 'Indian Institute of Technology, Patna',
    },
    sameAs: PORTFOLIO_CONTENT.socials
      .filter((s) => s.name !== 'Email')
      .map((s) => s.url),
  };

  return (
    <html lang="en" className={`${inter.variable} ${spaceGrotesk.variable}`}>
      <body className="bg-white text-gray-900 antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:rounded-full focus:border-2 focus:border-gray-900 focus:bg-white focus:px-4 focus:py-2 focus:text-sm focus:font-bold focus:text-gray-900 focus:shadow-brutal-sm"
        >
          Skip to main content
        </a>

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />

        <MotionProvider>
          <ToastProvider>{children}</ToastProvider>
        </MotionProvider>

        <Analytics />
      </body>
    </html>
  );
}
