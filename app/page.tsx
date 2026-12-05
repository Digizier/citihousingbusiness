import type { Metadata } from 'next';
import { getHomeInitialData } from '@/lib/db';
import { BUSINESS_IDENTITY } from '@/lib/constants';
import { buildCollectionPageSchema } from '@/lib/seo-schema';
import HomeClient from '@/components/HomeClient';

const HOME_TITLE = 'Property Bank Real Estate — Citi Housing Faisalabad';
const HOME_DESCRIPTION =
  'Verified 5 Marla, 10 Marla & 1 Kanal plots, houses, and block rates in Citi Housing Faisalabad. Independent consultancy since 2017. Call 0302 8658450.';

export const metadata: Metadata = {
  title: { absolute: HOME_TITLE },
  description: HOME_DESCRIPTION,
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    locale: 'en_PK',
    url: `${BUSINESS_IDENTITY.siteUrl}/`,
    siteName: BUSINESS_IDENTITY.brandName,
    title: HOME_TITLE,
    description: HOME_DESCRIPTION,
    images: [
      {
        url: '/images/banner-gate-v2.webp',
        width: 1280,
        height: 480,
        alt: 'Property Bank Real Estate Citi Housing Faisalabad',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: HOME_TITLE,
    description: HOME_DESCRIPTION,
    images: ['/images/banner-gate-v2.webp'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-image-preview': 'large' },
  },
};

export default async function HomePage() {
  const initialData = await getHomeInitialData();
  const collectionSchema = buildCollectionPageSchema({
    name: HOME_TITLE,
    description: HOME_DESCRIPTION,
    url: '/',
  });

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(collectionSchema).replace(/</g, '\\u003c'),
        }}
      />
      <HomeClient
        initialBanners={initialData.banners}
        initialCategories={initialData.categories}
        initialLatest={initialData.latestProperties}
        initialFlashDeals={initialData.flashDeals}
        initialWeekPick={initialData.weekPick}
        initialSettings={initialData.settings}
      />
    </>
  );
}
