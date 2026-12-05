import type { Metadata } from 'next';
import PropertyListContent from '@/components/PropertyListContent';
import { getProperties, getCategories, getSubcategories, getSiteSettings, PAGE_SIZE } from '@/lib/db';
import { buildRouteMetadata } from '@/lib/constants';
import { buildBreadcrumbJsonLd, buildCollectionPageSchema } from '@/lib/seo-schema';

const PAGE_DESC =
  'Urgent direct-owner plots and ready houses in Citi Housing Samundri Road & Phase 1 Sargodha Road Faisalabad verified by Property Bank.';

export const metadata: Metadata = buildRouteMetadata({
  pageTitle: 'Flash Deals — Citi Housing Plots',
  description: PAGE_DESC,
  canonicalPath: '/flash-deals/',
});

export default async function FlashDealsPage() {
  const [initialResult, initialCategories, initialSubcategories, initialSettings] = await Promise.all([
    getProperties({ is_flash_deal: true, page: 1, limit: PAGE_SIZE }),
    getCategories(),
    getSubcategories(),
    getSiteSettings(),
  ]);

  const breadcrumbSchema = buildBreadcrumbJsonLd([
    { name: 'Home', url: '/' },
    { name: 'Flash Deals', url: '/flash-deals/' },
  ]);
  const collectionSchema = buildCollectionPageSchema({
    name: 'Flash Deals & Urgent Owner Listings — Citi Housing Faisalabad',
    description: PAGE_DESC,
    url: '/flash-deals/',
  });

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema).replace(/</g, '\\u003c') }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionSchema).replace(/</g, '\\u003c') }}
      />
      <PropertyListContent
        title="Flash Deals & Urgent Owner Listings"
        subtitle="Time-sensitive direct-owner plots and houses verified by Property Bank on Samundri Road & Sargodha Road."
        defaultFlashOnly={true}
        initialResult={initialResult}
        initialCategories={initialCategories}
        initialSubcategories={initialSubcategories}
        initialSettings={initialSettings}
        seoContent={{
          heading: 'How Flash Deals & Urgent Direct-Owner Inventory Works',
          paragraphs: [
            'Every listing featured in Flash Deals represents a direct owner mandate seeking a smooth, quick cash transfer or serious buyer token in Citi Housing Samundri Road or Phase 1 Sargodha Road.',
            'Even on urgent deals, Property Bank Real Estate (Office 11 AA Commercial, Main Commercial Market — established 2017) never compromises on due diligence: every allotment letter, cleared society installment challan, and No Demand Certificate (NDC) eligibility is verified before you hand over a token cheque.',
          ],
          faqs: [
            {
              q: 'Are Flash Deal plots still verified at the Citi Housing transfer branch?',
              a: 'Yes. Urgent seller deals undergo the exact same society ledger check, allotment verification, and NDC clearance before any biana payment.',
            },
            {
              q: 'How fast should buyers confirm an urgent Flash Deal?',
              a: 'Call or WhatsApp Asif Sadiq at 0302 8658450 immediately to verify current owner availability before visiting Office 11 AA Commercial.',
            },
          ],
        }}
      />
    </>
  );
}
