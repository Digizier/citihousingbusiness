import type { Metadata } from 'next';
import SeoGuideShell from '@/components/SeoGuideShell';
import { getProperties } from '@/lib/db';
import { FULL_BLOCK_RATES_ROWS, MONTHLY_SERVICE_CHARGES_ROWS, RATES_LAST_CHECKED } from '@/lib/rates-data';

export const metadata: Metadata = {
  title: 'Citi Housing Samundri Road Plots & Block Rates 2026',
  description:
    'Explore Citi Housing Samundri Road Blocks A–F, Glow Park (B Block Ext), Executive & Sports Arena 2-year installment plots. Checked 5 Dec 2026 — Call 0302 8658450.',
  alternates: { canonical: '/samundri-road-plots/' },
};

export default async function SamundriRoadHubPage() {
  const initialRes = await getProperties({ society_phase: 'Samundri', limit: 4 });

  return (
    <SeoGuideShell
      initialListings={initialRes.data}
      config={{
        h1: 'Citi Housing Samundri Road Plots — Blocks A–F, Glow Park, Sports Arena & Executive (2026)',
        breadcrumbName: 'Samundri Road Hub',
        canonicalPath: '/samundri-road-plots/',
        lastUpdated: RATES_LAST_CHECKED,
        disambiguation:
          'Citi Housing Samundri Road (listed on the fda.gov.pk registry as CITI Housing Scheme Chak 234/RB — Approved, 2,157 plots) houses Property Bank’s office at 11 AA Commercial, Main Commercial Market.',
        directAnswer:
          `On Citi Housing Samundri Road (checked ${RATES_LAST_CHECKED}), Blocks A, B, C, D, E, F, Executive Block, and Glow Park Block (= B Block Extension) offer on-ground cash possession (5M PKR 42.5–85 Lac, 10M PKR 73.5L–1.25 Cr, 1K PKR 1.60–3.00 Cr depending on block), while Sports Arena Block is under development on a 2-year installment plan.`,
        tables: [
          {
            title: `Samundri Road Sector-Wise Plot Rates (${RATES_LAST_CHECKED})`,
            headers: ['Samundri Road Block', '5 Marla Asking', '10 Marla Asking', '1 Kanal / Status'],
            rows: FULL_BLOCK_RATES_ROWS.slice(0, 4),
          },
          {
            title: 'Society Monthly Maintenance Charges (Samundri Road)',
            headers: ['Size', 'Vacant Plot / Month', 'Constructed House (Double)'],
            rows: MONTHLY_SERVICE_CHARGES_ROWS,
          },
        ],
        sections: [
          {
            heading: 'Possession Blocks vs Sports Arena Installment Block',
            body: [
              'Buyers planning immediate residential construction on Samundri Road should focus on Blocks A, B, C, D, E, F, Executive Block, and Glow Park Block — note that Glow Park Block is the exact sector locals also call B Block Extension. All of these trade primarily on cash transfer with developed underground utilities.',
              'Buyers seeking staggered payments can review Sports Arena Block, which is currently under development with a 2-year installment structure. Property Bank (Office 11 AA Commercial, Main Commercial Market — Since 2017) verifies exact paid challans and remaining balance at the transfer branch before token.',
            ],
          },
        ],
        faqs: [
          {
            q: 'Which Samundri Road blocks offer immediate possession?',
            a: 'Blocks A, B, C, D, E, F, Glow Park Block (B Block Extension), and Executive Block all offer on-ground possession on cash payment.',
          },
          {
            q: 'Is Sports Arena Block cash or installment?',
            a: 'Sports Arena Block is under development and structured with a 2-year installment plan (resale transfers also trade depending on paid milestones).',
          },
          {
            q: 'Where is Property Bank’s office on Samundri Road?',
            a: 'Property Bank Real Estate (Asif Sadiq) sits at Office 11 AA Commercial, Main Commercial Market, Citi Housing Samundri Road (Mon–Sat 11 AM–7 PM; 24/7 WhatsApp 0302 8658450).',
          },
        ],
        mapLocation: 'Office 11 AA Commercial Main Commercial Market Citi Housing Samundri Road Faisalabad',
        listingFilter: { society_phase: 'Samundri' },
        relatedLinks: [
          { label: 'Glow Park Block (B Block Ext)', href: '/samundri-road-glow-park-block/' },
          { label: 'Sports Arena Block (2-Yr Plan)', href: '/samundri-road-sports-arena-block/' },
          { label: 'Executive Block Guide', href: '/samundri-road-executive-block/' },
          { label: 'All 2026 Block Rates', href: '/citi-housing-faisalabad-block-rates/' },
        ],
      }}
    />
  );
}
