import type { Metadata } from 'next';
import SeoGuideShell from '@/components/SeoGuideShell';

export const metadata: Metadata = {
  title: 'Citi Housing Phase 1 Plots for Sale — Sargodha Road A–G',
  description:
    'Phase 1 Sargodha Road Citi Housing Faisalabad (Blocks A–G) plot prices, houses for sale, possession status, and M-4 location guide by Property Bank.',
  alternates: { canonical: '/phase-1-sargodha-road-plots-for-sale/' },
};

export default function Phase1SargodhaPage() {
  return (
    <SeoGuideShell
      config={{
        h1: 'Citi Housing Phase 1 Plots for Sale — Sargodha Road, Blocks A–G (2026)',
        breadcrumbName: 'Phase 1 Sargodha Road',
        canonicalPath: '/phase-1-sargodha-road-plots-for-sale/',
        lastUpdated: '3 Dec 2026',
        disambiguation:
          'Phase 1 is located on Sargodha Road near the M-4 Motorway Interchange (FDA registry Chak 4&5/JB — Approved, 2,182 plots). Transactions are cash resale.',
        directAnswer:
          'Citi Housing Phase 1 on Sargodha Road (Blocks A–G) is fully developed and inhabited, with 5 Marla plots asking PKR 35–60 Lac, 10 Marla PKR 65 Lac–1.25 Cr, and 1 Kanal PKR 1.50–2.50 Cr depending on block and park frontage. Society developer bookings are sold out; plots trade on resale.',
        tables: [
          {
            title: 'Phase 1 Sargodha Road Block-Wise Asking Ranges (3 Dec 2026)',
            headers: ['Block', '5 Marla', '10 Marla', '1 Kanal / Status'],
            rows: [
              ['Block A & B (Prime Developed)', 'PKR 52–60 Lac', 'PKR 95L–1.25 Cr', '1K: PKR 2.20–2.50 Cr (Possession Ready)'],
              ['Block C & D', 'PKR 45–56 Lac', 'PKR 80–98 Lac', '1K: PKR 1.75–2.10 Cr (Inhabited)'],
              ['Blocks E, F, G & Extensions', 'PKR 35–44 Lac', 'PKR 62–78 Lac', 'Possession / Active Construction'],
              ['Phase 1 Main Commercial', '4M: Confirm Desk', '5M: PKR 1.90–2.40 Cr', 'High-footfall retail belt'],
            ],
          },
        ],
        sections: [
          {
            heading: 'Why Buyers Choose Phase 1 Sargodha Road',
            body: [
              'Launched in 2015, Phase 1 offers immediate possession, active Sui Gas connections in established lanes, underground electricity, and direct connectivity to the M-4 Motorway Faisalabad Interchange.',
              'Families looking for immediate construction or ready double-storey houses prefer Blocks A, B, and C, while budget-conscious end-users target Blocks E, F, and G Extension.',
            ],
          },
        ],
        faqs: [
          {
            q: 'Are installment plots available in Phase 1 Sargodha Road?',
            a: 'No. Phase 1 is sold out from the developer, so all residential plots and houses trade on cash resale. Property Bank verifies the seller allotment and dues at the society office prior to transfer.',
          },
          {
            q: 'Is Phase 1 Sargodha Road FDA approved?',
            a: 'Yes, on the Faisalabad Development Authority (FDA) private schemes registry, CITI Housing Scheme Chak 4&5/JB (Sargodha Road, 2,182 plots) is listed as Approved.',
          },
        ],
        mapLocation: 'Citi Housing Phase 1 Sargodha Road Faisalabad',
        listingFilter: { society_phase: 'Phase 1' },
        relatedLinks: [
          { label: 'All Block Rates Index 2026', href: '/citi-housing-faisalabad-block-rates/' },
          { label: 'Phase 2 Sargodha Road File Rates', href: '/phase-2-sargodha-road-file-rates/' },
          { label: 'Samundri Road — Glow Park Block', href: '/samundri-road-glow-park-block/' },
          { label: 'Houses for Sale in Citi Housing', href: '/houses-for-sale-citi-housing-faisalabad/' },
          { label: 'File Check & Transfer Service', href: '/services/file-check-transfer/' },
        ],
      }}
    />
  );
}
