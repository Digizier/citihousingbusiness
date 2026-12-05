import type { Metadata } from 'next';
import PropertyListContent from '@/components/PropertyListContent';
import { getProperties, getCategories, getSubcategories, getSiteSettings, PAGE_SIZE } from '@/lib/db';
import { buildBreadcrumbJsonLd, buildCollectionPageSchema } from '@/lib/seo-schema';

const PAGE_TITLE = 'All Citi Housing Properties';
const FULL_TITLE = 'All Citi Housing Properties | Property Bank Real Estate';
const PAGE_DESC =
  'Browse all verified plots, houses, commercial shops, apartments, and rentals in Citi Housing Faisalabad by Property Bank. Call 0302 8658450.';

export const metadata: Metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESC,
  alternates: { canonical: '/properties/' },
  openGraph: {
    type: 'website',
    url: '/properties/',
    title: FULL_TITLE,
    description: PAGE_DESC,
    images: [{ url: '/images/banner-gate-v2.webp', width: 1280, height: 480, alt: FULL_TITLE }],
  },
  twitter: {
    card: 'summary_large_image',
    title: FULL_TITLE,
    description: PAGE_DESC,
    images: ['/images/banner-gate-v2.webp'],
  },
};

export default async function AllPropertiesPage() {
  const [initialResult, initialCategories, initialSubcategories, initialSettings] = await Promise.all([
    getProperties({ page: 1, limit: PAGE_SIZE }),
    getCategories(),
    getSubcategories(),
    getSiteSettings(),
  ]);

  const breadcrumbSchema = buildBreadcrumbJsonLd([
    { name: 'Home', url: '/' },
    { name: 'All Properties', url: '/properties/' },
  ]);
  const collectionSchema = buildCollectionPageSchema({
    name: 'All Citi Housing Faisalabad Properties',
    description: PAGE_DESC,
    url: '/properties/',
  });

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbSchema).replace(/</g, '\\u003c'),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(collectionSchema).replace(/</g, '\\u003c'),
        }}
      />
      <PropertyListContent
        title="All Citi Housing Faisalabad Properties"
        subtitle="Complete catalog of verified plots, houses, commercial shops, apartments, and rentals."
        initialResult={initialResult}
        initialCategories={initialCategories}
        initialSubcategories={initialSubcategories}
        initialSettings={initialSettings}
      />
    </>
  );
}
