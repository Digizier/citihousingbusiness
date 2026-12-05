import type { Metadata } from 'next';
import SeoGuideShell from '@/components/SeoGuideShell';
import { getProperties } from '@/lib/db';
import { buildRouteMetadata } from '@/lib/constants';
import { FULL_BLOCK_RATES_ROWS, RATES_LAST_CHECKED, UTILITY_SUMMARY_LINE } from '@/lib/rates-data';

const PAGE_DESC =
  'Compare Citi Housing Samundri Road sectors: Blocks A–F, Glow Park (B Ext), Executive & Sports Arena 2-year plan. Chak 234/RB Approved hub 2026.';

export const metadata: Metadata = buildRouteMetadata({
  pageTitle: 'Samundri Road Plots Hub (2026)',
  description: PAGE_DESC,
  canonicalPath: '/samundri-road-plots/',
});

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
          'Citi Housing Samundri Road (listed on the fda.gov.pk registry as CITI Housing Scheme Chak 234/RB — Approved, 2,157 plots) houses Property Bank’s office at Office 11 AA Commercial, Main Commercial Market.',
        directAnswer: `On Citi Housing Samundri Road (checked ${RATES_LAST_CHECKED}), Blocks A, B, C, D, E, F, Executive Block, and Glow Park Block (= B Block Extension) offer on-ground cash possession (5M PKR 42.5–85 Lac, 10M PKR 73.5L–1.25 Cr, 1K PKR 1.60–3.00 Cr depending on block), while Sports Arena Block is under development on a 2-year installment plan.`,
        tables: [
          {
            title: `Samundri Road Sector-Wise Plot Rates (${RATES_LAST_CHECKED})`,
            headers: ['Samundri Road Block', '5 Marla Asking', '10 Marla Asking', '1 Kanal / Status'],
            rows: FULL_BLOCK_RATES_ROWS.slice(0, 4),
          },
        ],
        sections: [
          {
            heading: 'Possession Cash Blocks vs Sports Arena Installment Block',
            body: [
              'Citi Housing Samundri Road is divided into distinct residential and commercial zones serving different budgets and timelines. Families planning immediate home construction focus on Blocks A, B, C, D, E, F, Executive Block, and Glow Park Block — note that Glow Park Block is the exact sector locals also refer to as B Block Extension. All of these settled zones trade primarily on cash transfer with carpeted streets, underground electricity, parks, mosques, and operational utilities.',
              'Buyers seeking staggered payments rather than full lump-sum cash evaluate Sports Arena Block, which is currently under development with a 2-year installment structure and offers 5 Marla, 7 Marla, 10 Marla, and 1 Kanal options.',
            ],
          },
          {
            heading: 'Samundri Road Commercial Hub & Daily Connectivity',
            body: [
              'Daily commercial life on Samundri Road centers around Main Commercial Market and AA Commercial — right where Property Bank Real Estate (founded 2017 by Asif Sadiq) operates from Office 11 AA Commercial. Residents enjoy gated security, Citi Grammar School, medical clinics, banking access, and illuminated family parks without leaving the society boundary.',
              `${UTILITY_SUMMARY_LINE} Because commercial and residential values shift sharply between boulevard rows and inner lanes, physical street inspection before biana is essential.`,
            ],
          },
          {
            heading: 'On-Site Verification from Office 11 AA Commercial',
            body: [
              'Because our office sits right inside Main Commercial Market on Samundri Road, buyers can walk in Monday through Saturday (11:00 AM – 7:00 PM; closed Sundays & 25 Dec) or message 24/7 on WhatsApp 0302 8658450 for same-day physical visits across Blocks A–F, Glow Park, Executive, and Sports Arena.',
              'Before any token payment, we inspect paid installment challans, verify zero overdue maintenance charges, obtain an official NDC ledger printout at the society transfer branch, and prepare clear written biana terms.',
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
            q: 'Is Citi Housing Samundri Road FDA approved?',
            a: 'Yes — on the official fda.gov.pk private housing schemes registry, CITI Housing Scheme Chak No. 234/RB (Samundri Road, 1,790 Kanal / 2,157 plots) holds Approved status.',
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
