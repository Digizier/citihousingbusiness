import type { Metadata } from 'next';
import './globals.css';
import LayoutShell from '@/components/LayoutShell';
import { BUSINESS_IDENTITY } from '@/lib/constants';
import { buildRealEstateAgentJsonLd, buildWebsiteJsonLd } from '@/lib/seo-schema';

export const metadata: Metadata = {
  metadataBase: new URL(BUSINESS_IDENTITY.siteUrl),
  title: {
    default: 'Property Bank Real Estate — Plots & Houses in Citi Housing Faisalabad',
    template: '%s | Property Bank Real Estate',
  },
  description:
    'Independent Property Consultancy – Specializing in Citi Housing Samundri Road, Faisalabad. Verified 5 Marla, 10 Marla & 1 Kanal plots, houses, file checks & rates. Call 0302 8658450.',
  icons: {
    icon: [
      { url: '/favicon.png', sizes: '64x64', type: 'image/png' },
      { url: '/logo.png', sizes: '256x256', type: 'image/png' },
    ],
    apple: '/logo.png',
  },
  openGraph: {
    type: 'website',
    locale: 'en_PK',
    url: BUSINESS_IDENTITY.siteUrl,
    siteName: 'Property Bank Real Estate',
    title: 'Property Bank Real Estate — Citi Housing Samundri Road, Faisalabad',
    description:
      'Independent Property Consultancy – Specializing in Citi Housing Samundri Road & Sargodha Road Faisalabad. Live plot listings, file verification & dated rates.',
    images: [{ url: '/images/banner-1.webp', width: 1440, height: 540, alt: 'Property Bank Real Estate Citi Housing Faisalabad' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Property Bank Real Estate — Citi Housing Faisalabad',
    description:
      'Independent Property Consultancy – Specializing in Citi Housing Samundri Road, Faisalabad. Call or WhatsApp 0302 8658450.',
    images: ['/images/banner-1.webp'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-image-preview': 'large' },
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const agentSchema = buildRealEstateAgentJsonLd();
  const siteSchema = buildWebsiteJsonLd();

  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@600;700&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap"
        />
      </head>
      <body className="font-sans bg-stoneCream-50 text-emeraldDeep-950 antialiased selection:bg-brassGold-200 selection:text-emeraldDeep-950">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(agentSchema).replace(/</g, '\\u003c'),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(siteSchema).replace(/</g, '\\u003c'),
          }}
        />
        <LayoutShell>{children}</LayoutShell>
      </body>
    </html>
  );
}
