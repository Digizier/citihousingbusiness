import type { Metadata } from 'next';
import PropertyListContent from '@/components/PropertyListContent';
import { getProperties, getCategories, getSubcategories, getSiteSettings, PAGE_SIZE } from '@/lib/db';

export const metadata: Metadata = {
  title: 'Flash Deals — Urgent Plots & Houses in Citi Housing',
  description:
    'Direct owner urgent sale plots and ready-to-move houses in Citi Housing Faisalabad. Updated live by Property Bank Real Estate (0302 8658450).',
  alternates: { canonical: '/flash-deals/' },
};

export default async function FlashDealsPage() {
  const [initialResult, initialCategories, initialSubcategories, initialSettings] = await Promise.all([
    getProperties({ is_flash_deal: true, page: 1, limit: PAGE_SIZE }),
    getCategories(),
    getSubcategories(),
    getSiteSettings(),
  ]);

  return (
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
          'Even on urgent deals, Property Bank (Office 11 AA Commercial, Main Commercial Market — established 2017) never compromises on due diligence: every allotment letter, cleared society installment challan, and No Demand Certificate (NDC) eligibility is verified before you hand over a token cheque.',
        ],
      }}
    />
  );
}
