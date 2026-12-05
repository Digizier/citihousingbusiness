import type { Metadata } from 'next';
import PropertyListContent from '@/components/PropertyListContent';
import { getProperties, getCategories, getSubcategories, getSiteSettings, PAGE_SIZE } from '@/lib/db';
import { buildRouteMetadata } from '@/lib/constants';
import { RATES_LAST_CHECKED, UTILITY_SUMMARY_LINE } from '@/lib/rates-data';
import { buildBreadcrumbJsonLd, buildCollectionPageSchema } from '@/lib/seo-schema';

const PAGE_DESC =
  'Explore 5 Marla, 10 Marla & 1 Kanal double-storey houses and designer villas for sale in Citi Housing Samundri Road & Sargodha Road Faisalabad.';

export const metadata: Metadata = buildRouteMetadata({
  pageTitle: 'Houses for Sale in Citi Housing',
  description: PAGE_DESC,
  canonicalPath: '/houses-for-sale-citi-housing-faisalabad/',
});

export default async function HousesForSalePage() {
  const [initialResult, initialCategories, initialSubcategories, initialSettings] = await Promise.all([
    getProperties({ purpose: 'buy', type: 'Homes', page: 1, limit: PAGE_SIZE }),
    getCategories(),
    getSubcategories(),
    getSiteSettings(),
  ]);

  const breadcrumbSchema = buildBreadcrumbJsonLd([
    { name: 'Home', url: '/' },
    { name: 'Houses for Sale', url: '/houses-for-sale-citi-housing-faisalabad/' },
  ]);
  const collectionSchema = buildCollectionPageSchema({
    name: 'Houses & Villas for Sale in Citi Housing Faisalabad',
    description: PAGE_DESC,
    url: '/houses-for-sale-citi-housing-faisalabad/',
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
        title="Houses & Villas for Sale in Citi Housing Faisalabad"
        subtitle="Ready-to-move 5 Marla, 10 Marla & 1 Kanal double-storey homes with registry and allotment ledger verification."
        defaultPurpose="buy"
        defaultType="Homes"
        initialResult={initialResult}
        initialCategories={initialCategories}
        initialSubcategories={initialSubcategories}
        initialSettings={initialSettings}
        seoContent={{
          heading: `Buying a Ready House in Citi Housing Faisalabad (${RATES_LAST_CHECKED})`,
          paragraphs: [
            'Whether you want a brand-new 5 Marla modern double-storey residence in Phase 1 Sargodha Road or a spacious 10 Marla or 1 Kanal designer bungalow in Samundri Road Blocks A–F, Glow Park (B Block Extension), or Executive Block, Property Bank Real Estate helps families verify construction quality and society paperwork before any biana is signed.',
            'Since 2017, our Samundri Road desk at Office 11 AA Commercial (Main Commercial Market) inspects active electricity meter status, cleared construction completion certificates, No Demand Certificate (NDC) clearance, and seller biometric verification directly at the society transfer branch.',
            `${UTILITY_SUMMARY_LINE} Homeowners building from scratch can also compare turnkey costs on our Construction Cost Calculator or message 0302 8658450 for off-market ready villas.`,
          ],
          tableTitle: 'Ready Home Inspection & Society Fee Checklist',
          tableHeaders: ['Home Size', 'Typical Configuration', 'Constructed House Fee', 'Transfer Check'],
          tableRows: [
            ['5 Marla House', '3–4 Bed Double Storey', 'PKR 2,000 / month', 'Confirm NDC, electricity meter & completion'],
            ['10 Marla House', '4–5 Bed Double Storey', 'PKR 3,000 / month', 'Confirm NDC, gas/meter & allotment ledger'],
            ['1 Kanal Villa', '5–6 Bed Independent Bungalow', 'PKR 5,000 / month', 'Full society dues & biometric transfer check'],
          ],
          faqs: [
            {
              q: 'Can overseas families inspect houses on video before visiting?',
              a: 'Yes, Property Bank arranges unedited live WhatsApp video walkthroughs showing exterior elevation, rooms, kitchen fittings, and surrounding street homes.',
            },
            {
              q: 'Do utility connections come active with resale houses?',
              a: 'We verify electricity meter status, society water/maintenance billing, and gas application status before closing.',
            },
          ],
        }}
      />
    </>
  );
}
