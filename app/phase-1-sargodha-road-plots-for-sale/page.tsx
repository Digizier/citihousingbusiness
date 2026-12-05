import type { Metadata } from 'next';
import SeoGuideShell from '@/components/SeoGuideShell';
import { getProperties } from '@/lib/db';
import { FULL_BLOCK_RATES_ROWS, MONTHLY_SERVICE_CHARGES_ROWS, RATES_LAST_CHECKED } from '@/lib/rates-data';

export const metadata: Metadata = {
  title: 'Citi Housing Phase 1 Plots for Sale — Sargodha Road A–G',
  description:
    'Phase 1 Sargodha Road Citi Housing Faisalabad (Blocks A–G) plot prices, houses for sale, possession status, and Sargodha Road location guide by Property Bank.',
  alternates: { canonical: '/phase-1-sargodha-road-plots-for-sale/' },
};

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
          'Phase 1 sits on Main Sargodha Road, Faisalabad (listed on fda.gov.pk as CITI Housing Scheme Chak 4&5/JB — Approved, 2,182 plots). All resale transactions are cash-based.',
        directAnswer:
          `Citi Housing Phase 1 on Sargodha Road (Blocks A–G) is a settled, populated sector where 5 Marla plots ask PKR 42.5–85 Lac, 10 Marla PKR 73.5 Lac–1.25 Crore, and 1 Kanal PKR 1.60–3.00 Crore depending on block and plot position (checked ${RATES_LAST_CHECKED}). Society bookings are closed; inventory trades via verified cash resale.`,
        tables: [
          {
            title: `Phase 1 Sargodha Road Block-Wise Asking Ranges (${RATES_LAST_CHECKED})`,
            headers: ['Block', '5 Marla', '10 Marla', '1 Kanal / Status'],
            rows: [
              ...FULL_BLOCK_RATES_ROWS.slice(4, 7),
              ['Phase 1 Commercial Belt', '4M: Confirm Desk', '5M: PKR 1.80–2.50 Cr', 'High-footfall retail corridor'],
            ],
          },
          {
            title: 'Society Utility Maintenance Charges (Phase 1)',
            headers: ['Plot Size', 'Vacant Plot / Month', 'Constructed House (Double)'],
            rows: MONTHLY_SERVICE_CHARGES_ROWS,
          },
        ],
        sections: [
          {
            heading: 'Why Families & End-Users Pick Phase 1 Sargodha Road',
            body: [
              'As Citi Housing Faisalabad’s original Sargodha Road phase, Blocks A through G feature immediate possession, occupied streets, active underground power utilities, family parks, commercial plazas, and educational access inside the gated boundary.',
              'Property Bank Real Estate (founded 2017, Office 11 AA Commercial on Samundri Road — serving both Samundri Road and Sargodha Road buyers) performs complete seller CNIC checks, allotment confirmation, and society No Demand Certificate (NDC) clearance prior to deposit.',
            ],
          },
        ],
        faqs: [
          {
            q: 'Are installment plots available in Phase 1 Sargodha Road?',
            a: 'No. Phase 1 Sargodha Road plots and constructed homes trade on cash resale transfers. Contact Property Bank 24/7 at 0302 8658450 for verified resale listings.',
          },
          {
            q: 'Is Phase 1 Sargodha Road FDA approved?',
            a: 'Yes, on the Faisalabad Development Authority (FDA) registry, CITI Housing Scheme Chak 4&5/JB (Sargodha Road, 2,182 plots) holds Approved status.',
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
