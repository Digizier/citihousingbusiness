import type { Metadata } from 'next';
import SeoGuideShell from '@/components/SeoGuideShell';
import { getProperties } from '@/lib/db';
import { buildRouteMetadata } from '@/lib/constants';
import { RATES_LAST_CHECKED, UTILITY_SUMMARY_LINE } from '@/lib/rates-data';

const PAGE_DESC =
  'Sports Arena Block Citi Housing Samundri Road Faisalabad: 5M, 7M, 10M & 1K plot rates, 2-year installment plan & ledger check by Property Bank.';

export const metadata: Metadata = buildRouteMetadata({
  pageTitle: 'Sports Arena Block Plot Prices',
  description: PAGE_DESC,
  canonicalPath: '/samundri-road-sports-arena-block/',
});

export default async function SportsArenaBlockPage() {
  const initialRes = await getProperties({ block_name: 'Sports Arena', limit: 4 });

  return (
    <SeoGuideShell
      initialListings={initialRes.data}
      config={{
        h1: 'Sports Arena Block Citi Housing Samundri Road — 5, 7 & 10 Marla & 1 Kanal Prices (2026)',
        breadcrumbName: 'Sports Arena Block',
        canonicalPath: '/samundri-road-sports-arena-block/',
        lastUpdated: RATES_LAST_CHECKED,
        disambiguation:
          'Sports Arena Block sits inside Citi Housing Samundri Road (Chak 234/RB Approved on fda.gov.pk) and is UNDER DEVELOPMENT with a 2-year installment timeline.',
        directAnswer: `In Sports Arena Block Citi Housing Samundri Road (checked ${RATES_LAST_CHECKED}), 5 Marla plots ask PKR 42.5–52 Lac, 7 Marla ask PKR 56.5–64 Lac, 10 Marla ask PKR 73.5–92 Lac, and 1 Kanal options ask PKR 1.60–2.00 Crore depending on location and paid installments. Development is underway on a 2-year installment plan — verify paid challans on WhatsApp 0302 8658450.`,
        tables: [
          {
            title: `Sports Arena Block Sizes & Reference Rates (${RATES_LAST_CHECKED})`,
            subtitle: 'Under-development sector — installment schedules & transfer balances must be verified on society ledger before token.',
            headers: ['Plot Size', 'Location-Dependent Asking Range', 'Payment Timeline', 'Current Status'],
            rows: [
              ['5 Marla Plot', 'PKR 42.5 – 52 Lac', '2-Year Installment / Paid Transfer', 'Under Development'],
              ['7 Marla Plot', 'PKR 56.5 – 64 Lac', '2-Year Installment / Paid Transfer', 'Under Development'],
              ['10 Marla Plot', 'PKR 73.5 – 92 Lac', '2-Year Installment / Paid Transfer', 'Under Development'],
              ['1 Kanal Plot', 'PKR 1.60 – 2.00 Cr', 'Confirm Society Schedule at Desk', 'Under Development'],
            ],
          },
        ],
        sections: [
          {
            heading: 'Why Sports Arena Block Attracts Installment Buyers on Samundri Road',
            body: [
              'Unlike settled Samundri Road sectors (Blocks A–F, Glow Park / B Block Extension, and Executive Block) where deals close strictly on lump-sum cash transfer, Sports Arena Block is structured around an active 2-year installment plan while earthwork, road leveling, and infrastructure progress around the sports complex.',
              'This makes Sports Arena Block one of the few options inside FDA-approved Chak 234/RB where buyers can enter Samundri Road without committing 100% cash on day one. In addition to 5 Marla, 10 Marla, and 1 Kanal cuts, Sports Arena notably features 7 Marla residential plots (asking PKR 56.5–64 Lac), catering to families wanting wider frontage than 5 Marla without stepping up to 10 Marla prices.',
            ],
          },
          {
            heading: 'Checking Paid Challans, Own/Profit & Remaining Society Installments',
            body: [
              'Because Sports Arena units trade both on installment schedules and paid-milestone resale transfers, two plots of the same size can carry very different cash requirements at transfer time depending on how many quarterly or monthly installments the current allottee has already deposited.',
              'Before paying any token or biana, Property Bank Real Estate (Office 11 AA Commercial, Main Commercial Market — established 2017) visits the Citi Housing transfer counter with the seller’s allotment papers to verify exact paid challans, confirm whether any surcharge or late fee exists, calculate net cash-plus-balance payable, and lock clear written terms.',
            ],
          },
          {
            heading: 'Possession Timeline & Society Utility Fees After Handover',
            body: [
              `Sports Arena Block is currently under development rather than ready for immediate house construction. Buyers needing immediate construction access on Samundri Road should compare Glow Park Block or Blocks A–F, whereas investors comfortable waiting out the 2-year development curve often target Sports Arena’s entry pricing. ${UTILITY_SUMMARY_LINE}`,
              'Reach Asif Sadiq 24/7 on WhatsApp 0302 8658450 for current street-level progress videos, map orientation, and live paid-up vs remaining installment availability.',
            ],
          },
        ],
        faqs: [
          {
            q: 'Is Sports Arena Block ready for immediate house construction?',
            a: 'No — Sports Arena Block is currently under development with a 2-year installment plan. For immediate cash possession on Samundri Road, consider Blocks A–F, Glow Park, or Executive Block.',
          },
          {
            q: 'Are 7 Marla and 1 Kanal options available in Sports Arena Block?',
            a: 'Yes, Sports Arena includes 5 Marla (42.5–52 Lac), 7 Marla (56.5–64 Lac), 10 Marla (73.5–92 Lac), and 1 Kanal (1.60–2.00 Cr) categories depending on live inventory.',
          },
          {
            q: 'Does Sports Arena Block fall under FDA-approved Chak 234/RB?',
            a: 'Yes, Sports Arena is part of Citi Housing Samundri Road (Chak 234/RB), which holds Approved status on the fda.gov.pk private housing schemes registry.',
          },
          {
            q: 'What should I verify before buying a Sports Arena resale file?',
            a: 'Always obtain an official society ledger printout confirming paid installments, zero surcharge arrears, transfer fee amount, and the remaining 2-year payment schedule.',
          },
        ],
        mapLocation: 'Citi Housing Samundri Road Faisalabad',
        listingFilter: { block_name: 'Sports Arena' },
        relatedLinks: [
          { label: 'Samundri Road Plots Hub', href: '/samundri-road-plots/' },
          { label: 'Glow Park Block (Cash Possession)', href: '/samundri-road-glow-park-block/' },
          { label: 'Executive Block Samundri Rd', href: '/samundri-road-executive-block/' },
          { label: 'How to Buy Safely (7 Steps)', href: '/services/how-to-buy-plot-citi-housing/' },
        ],
      }}
    />
  );
}
