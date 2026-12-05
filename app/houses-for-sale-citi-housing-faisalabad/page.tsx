import type { Metadata } from 'next';
import PropertyListContent from '@/components/PropertyListContent';
import { getProperties, getCategories, getSubcategories, getSiteSettings, PAGE_SIZE } from '@/lib/db';
import { MONTHLY_SERVICE_CHARGES_ROWS, RATES_LAST_CHECKED } from '@/lib/rates-data';

export const metadata: Metadata = {
  title: 'Houses for Sale in Citi Housing Faisalabad — 5M, 10M & 1K',
  description:
    'Curated 5 Marla, 10 Marla & 1 Kanal designer houses and villas for sale in Citi Housing Samundri Road and Sargodha Road Faisalabad. Call 0302 8658450.',
  alternates: { canonical: '/houses-for-sale-citi-housing-faisalabad/' },
};

export default async function HousesForSalePage() {
  const [initialResult, initialCategories, initialSubcategories, initialSettings] = await Promise.all([
    getProperties({ purpose: 'buy', type: 'Homes', page: 1, limit: PAGE_SIZE }),
    getCategories(),
    getSubcategories(),
    getSiteSettings(),
  ]);

  return (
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
          'Homeowners should note that Citi Housing monthly society service charges double once a home is built compared to vacant plots: PKR 2,000/month for 5 Marla houses, PKR 3,000/month for 10 Marla houses, and PKR 5,000/month for 1 Kanal houses. You can also estimate building costs for your own plot using our Construction Cost Calculator.',
        ],
        tableTitle: 'Monthly Society Maintenance Charges on Constructed Homes',
        tableHeaders: ['Home Size', 'Plot Fee', 'Constructed House Fee (Double)', 'Transfer Check'],
        tableRows: MONTHLY_SERVICE_CHARGES_ROWS.map((r) => [r[0], r[1], r[2], 'Confirm NDC & utility clearance']),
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
  );
}
