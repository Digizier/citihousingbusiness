import type { Metadata } from 'next';
import PropertyListContent from '@/components/PropertyListContent';
import { getProperties, getCategories, getSubcategories, getSiteSettings, PAGE_SIZE } from '@/lib/db';
import { FULL_BLOCK_RATES_ROWS, MONTHLY_SERVICE_CHARGES_ROWS, RATES_LAST_CHECKED } from '@/lib/rates-data';

export const metadata: Metadata = {
  title: 'Plots for Sale in Citi Housing Faisalabad — 5M, 10M & 1K',
  description:
    'Browse 5 Marla, 7 Marla, 10 Marla & 1 Kanal plots and files for sale in Citi Housing Samundri Road & Sargodha Road Faisalabad. Filter by block and budget.',
  alternates: { canonical: '/plots-for-sale-citi-housing-faisalabad/' },
};

export default async function PlotsForSalePage() {
  const [initialResult, initialCategories, initialSubcategories, initialSettings] = await Promise.all([
    getProperties({ purpose: 'buy', type: 'Plots', page: 1, limit: PAGE_SIZE }),
    getCategories(),
    getSubcategories(),
    getSiteSettings(),
  ]);

  return (
    <PropertyListContent
      title="Plots for Sale in Citi Housing Faisalabad"
      subtitle="Verified residential plots & booking files across Samundri Road (A–F, Glow Park, Sports Arena, Executive), Phase 1 (A–G) & Phase 2 (AA–EE)."
      defaultPurpose="buy"
      defaultType="Plots"
      initialResult={initialResult}
      initialCategories={initialCategories}
      initialSubcategories={initialSubcategories}
      initialSettings={initialSettings}
      seoContent={{
        heading: `Residential Plots Guide & Live Asking Ranges (Checked ${RATES_LAST_CHECKED})`,
        paragraphs: [
          'Property Bank Real Estate (led by Asif Sadiq since 2017 at Office 11 AA Commercial, Main Commercial Market, Citi Housing Samundri Road) handles verified residential plots and plot files across every active sector of Citi Housing Faisalabad. Across Samundri Road and Phase 1 Sargodha Road, 5 Marla plot prices typically sit between PKR 42.5 Lac and 85 Lac depending on block and location, 10 Marla plots range from PKR 73.5 Lac to 1.25 Crore, and 1 Kanal plots range from PKR 1.60 Crore to 3.00 Crore.',
          'For possession-ready buyers on Samundri Road, Blocks A, B, C, D, E, F, Executive Block, and Glow Park Block (also commonly referred to as B Block Extension) trade on cash transfer with immediate site access. Buyers seeking an installment plan can evaluate Sports Arena Block (currently under development with a 2-year installment timeline), while long-term budget investors explore Phase 2 Sargodha Road (Blocks AA–EE files from PKR 20–27 Lac for 5 Marla) after reviewing Chak 4/JB FDA progress.',
          'Before paying any token or biana, confirm society ledger clearance, cleared utility/development dues, and monthly utility charges (PKR 1,000/mo for 5 Marla plots, PKR 1,500/mo for 10 Marla plots, and PKR 2,500/mo for 1 Kanal plots; doubled once a home is constructed). Message our 24/7 WhatsApp desk on 0302 8658450.',
        ],
        tableTitle: `Citi Housing Plot Rates & Monthly Charges (${RATES_LAST_CHECKED})`,
        tableHeaders: ['Block / Sector', '5 Marla', '10 Marla', '1 Kanal / Notes'],
        tableRows: [...FULL_BLOCK_RATES_ROWS.slice(0, 8), ...MONTHLY_SERVICE_CHARGES_ROWS.map((m) => [`Service Fee — ${m[0]}`, m[1], m[2], 'Monthly society billing'])],
        faqs: [
          {
            q: 'Which Samundri Road blocks offer immediate cash possession?',
            a: 'Blocks A, B, C, D, E, F, Executive Block, and Glow Park Block (B Block Extension) offer on-ground possession on cash payment.',
          },
          {
            q: 'Which block offers 2-year installments on Samundri Road?',
            a: 'Sports Arena Block is under development and features 2-year installment options alongside cash transfer files.',
          },
          {
            q: 'What is the monthly utility maintenance fee on plots?',
            a: 'Plot service charges are PKR 1,000/month (5 Marla), PKR 1,500/month (10 Marla), and PKR 2,500/month (1 Kanal), doubling once a house is built.',
          },
          {
            q: 'Is Glow Park Block the same as B Block Extension?',
            a: 'Yes — on Citi Housing Samundri Road, B Block Extension refers directly to Glow Park Block.',
          },
        ],
      }}
    />
  );
}
