import type { Metadata } from 'next';
import SeoGuideShell from '@/components/SeoGuideShell';
import { getProperties } from '@/lib/db';
import { buildRouteMetadata } from '@/lib/constants';
import { FULL_BLOCK_RATES_ROWS, RATES_LAST_CHECKED, UTILITY_SUMMARY_LINE } from '@/lib/rates-data';

const PAGE_DESC =
  'Citi Housing Phase 1 Sargodha Road (Blocks A–G) plot prices, settled houses, M-4 interchange access & Chak 4&5/JB FDA status verified Dec 2026.';

export const metadata: Metadata = buildRouteMetadata({
  pageTitle: 'Phase 1 Sargodha Rd Plots 2026',
  description: PAGE_DESC,
  canonicalPath: '/phase-1-sargodha-road-plots-for-sale/',
});

export default async function Phase1SargodhaPage() {
  const initialRes = await getProperties({ society_phase: 'Phase 1', limit: 4 });

  return (
    <SeoGuideShell
      initialListings={initialRes.data}
      config={{
        h1: 'Citi Housing Phase 1 Plots for Sale — Sargodha Road, Blocks A–G (2026)',
        breadcrumbName: 'Phase 1 Sargodha Road',
        canonicalPath: '/phase-1-sargodha-road-plots-for-sale/',
        lastUpdated: RATES_LAST_CHECKED,
        disambiguation:
          'Phase 1 sits on Main Sargodha Road near the M-4 Motorway Interchange (listed on fda.gov.pk as CITI Housing Scheme Chak 4&5/JB — Approved, 2,182 plots). All resale transactions are cash-based.',
        directAnswer: `Citi Housing Phase 1 on Sargodha Road (Blocks A–G) is a settled, populated sector where 5 Marla plots ask PKR 42.5–85 Lac, 10 Marla PKR 73.5 Lac–1.25 Crore, and 1 Kanal PKR 1.60–3.00 Crore depending on block and plot position (checked ${RATES_LAST_CHECKED}). Society bookings are closed; inventory trades via verified cash resale.`,
        tables: [
          {
            title: `Phase 1 Sargodha Road Block-Wise Asking Ranges (${RATES_LAST_CHECKED})`,
            headers: ['Block', '5 Marla', '10 Marla', '1 Kanal / Status'],
            rows: [
              ...FULL_BLOCK_RATES_ROWS.slice(4, 7),
              ['Phase 1 Commercial Belt', '4M: Confirm Desk', '5M: PKR 1.80–2.50 Cr', 'High-footfall retail corridor'],
            ],
          },
        ],
        sections: [
          {
            heading: 'Why Families & End-Users Pick Phase 1 Sargodha Road',
            body: [
              'As Citi Housing Faisalabad’s original Sargodha Road phase, Blocks A through G feature mature residential occupancy, immediate construction possession, operational underground electricity, family parks, mosques, commercial plazas, and Citi Grammar School inside a gated perimeter.',
              'Its position along Sargodha Road near the M-4 Motorway Interchange gives commuters fast links to Lahore, Islamabad, and central Faisalabad, sustaining steady demand from both local homeowners and overseas families.',
            ],
          },
          {
            heading: 'Comparing Blocks A–B vs C–D vs E–G Pricing Tiers',
            body: [
              'Inside Phase 1, pricing spreads noticeably across blocks: Blocks A and B sit closest to the main Sargodha Road entrance, commercial zones, and flagship parks, commanding PKR 55–85 Lac for 5 Marla, PKR 95 Lac–1.25 Crore for 10 Marla, and PKR 2.20–3.00 Crore for prime 1 Kanal plots.',
              'Blocks C and D provide strong mid-tier residential streets with 5 Marla asking PKR 48–65 Lac and 10 Marla PKR 80–98 Lac, while Blocks E, F, and G offer lower-entry possession plots starting from PKR 42.5–50 Lac for 5 Marla and PKR 73.5–88 Lac for 10 Marla.',
            ],
          },
          {
            heading: 'Cash Resale Transfer, Utility Billing & Verification Protocol',
            body: [
              `Developer installment bookings in Phase 1 are long closed, so every plot and built home trades via cash resale transfer. ${UTILITY_SUMMARY_LINE} Always confirm cleared society utility bills before signing a biana.`,
              'Property Bank Real Estate (founded 2017, headquartered at Office 11 AA Commercial on Samundri Road and actively serving Sargodha Road buyers) verifies seller CNIC records, original allotment papers, and society No Demand Certificate (NDC) clearance directly at the transfer branch prior to payment.',
            ],
          },
        ],
        faqs: [
          {
            q: 'Are installment plots available in Phase 1 Sargodha Road?',
            a: 'No. Phase 1 Sargodha Road plots and constructed homes trade strictly on cash resale transfers. Contact Property Bank 24/7 at 0302 8658450 for verified resale listings.',
          },
          {
            q: 'Is Phase 1 Sargodha Road FDA approved?',
            a: 'Yes, on the official fda.gov.pk registry, CITI Housing Scheme Chak 4&5/JB (Sargodha Road, 2,385.75 Kanal / 2,182 plots) holds Approved status.',
          },
          {
            q: 'Which blocks are most affordable in Phase 1 Sargodha Road?',
            a: 'Blocks E, F, and G typically offer the lowest entry rates in Phase 1 (5 Marla PKR 42.5–50 Lac; 10 Marla PKR 73.5–88 Lac) with full possession ready.',
          },
          {
            q: 'How is Phase 1 Sargodha Road different from Phase 2 AA–EE?',
            a: 'Phase 1 (Blocks A–G) is fully developed, FDA-approved (Chak 4&5/JB), and settled on cash possession, whereas Phase 2 (Blocks AA–EE) trades as developing plot files under Chak 4/JB.',
          },
        ],
        mapLocation: 'Citi Housing Phase 1 Sargodha Road Faisalabad',
        listingFilter: { society_phase: 'Phase 1' },
        relatedLinks: [
          { label: 'All Block Rates Index 2026', href: '/citi-housing-faisalabad-block-rates/' },
          { label: 'Phase 2 Sargodha Road File Rates', href: '/phase-2-sargodha-road-file-rates/' },
          { label: 'Samundri Road Plots Hub', href: '/samundri-road-plots/' },
          { label: 'Houses for Sale in Citi Housing', href: '/houses-for-sale-citi-housing-faisalabad/' },
        ],
      }}
    />
  );
}
