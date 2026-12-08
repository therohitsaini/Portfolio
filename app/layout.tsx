import type { Metadata, Viewport } from 'next';
import { Hanken_Grotesk, Instrument_Serif } from 'next/font/google';
import { Providers } from '@/components/layout/Providers';
import { profile, socials } from '@/data/profile';
import { skillCategories } from '@/data/skills';
import { siteUrl } from '@/lib/site';
import './globals.css';

const display = Instrument_Serif({
  subsets: ['latin'],
  weight: '400',
  style: ['normal', 'italic'],
  variable: '--font-display',
  display: 'swap',
});
const sans = Hanken_Grotesk({ subsets: ['latin'], variable: '--font-sans', display: 'swap' });

const title = `${profile.name} — ${profile.title} | ${profile.specialty}`;
const description =
  'Rohit Suman is a full stack developer (MERN) specializing in Shopify apps, e-commerce integrations and multi-tenant SaaS products. Based in Kota, Rajasthan, India.';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: title, template: `%s — ${profile.name}` },
  description,
  applicationName: `${profile.name} — Portfolio`,
  authors: [{ name: profile.name, url: siteUrl }],
  creator: profile.name,
  keywords: [
    'Rohit Suman',
    'Full Stack Developer',
    'MERN Stack Developer',
    'Shopify Developer',
    'Shopify App Developer',
    'E-commerce Developer',
    'SaaS Developer',
    'React',
    'Next.js',
    'Node.js',
    'Kota',
    'India',
  ],
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    url: '/',
    siteName: `${profile.name} — Portfolio`,
    title,
    description,
    locale: 'en_IN',
  },
  twitter: { card: 'summary_large_image', title, description },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: '#F4F0E8',
  colorScheme: 'light',
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: profile.name,
  jobTitle: `${profile.title} | ${profile.specialty}`,
  email: `mailto:${profile.email}`,
  url: siteUrl,
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Kota',
    addressRegion: 'Rajasthan',
    addressCountry: 'IN',
  },
  sameAs: socials.filter((s) => s.href.startsWith('http')).map((s) => s.href),
  knowsAbout: skillCategories.flatMap((c) => c.skills),
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${display.variable} ${sans.variable}`}>
      <body>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:bg-charcoal focus:px-5 focus:py-3 focus:text-sm focus:font-medium focus:text-ivory"
        >
          Skip to content
        </a>
        <Providers>{children}</Providers>
        <div className="grain" aria-hidden="true" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </body>
    </html>
  );
}
