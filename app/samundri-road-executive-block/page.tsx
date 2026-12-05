import type { Metadata } from 'next';
import SeoGuideShell from '@/components/SeoGuideShell';
import { getProperties } from '@/lib/db';
import { buildRouteMetadata } from '@/lib/constants';
import { RATES_LAST_CHECKED, UTILITY_SUMMARY_LINE } from '@/lib/rates-data';

const PAGE_DESC =
  'Executive Block Citi Housing Samundri Road Faisalabad: 5M, 10M & 1K cash possession plot prices, wide boulevards & villa demand — 0302 8658450.';

export const metadata: Metadata = buildRouteMetadata({
  pageTitle: 'Executive Block Samundri Road',
  description: PAGE_DESC,
  canonicalPath: '/samundri-road-executive-block/',
});

export default async function ExecutiveBlockPage() {
  const initialRes = await getProperties({ block_name: 'Executive', limit: 4 });

  return (
    <SeoGuideShell
      initialListings={initialRes.data}
      config={{
        h1: 'Executive Block Citi Housing Samundri Road — Plots, Rates & Possession (2026)',
        breadcrumbName: 'Executive Block',
        canonicalPath: '/samundri-road-executive-block/',
        lastUpdated: RATES_LAST_CHECKED,
        disambiguation:
          'Executive Block (including A-Executive belt) sits on the prime developed belt of Citi Housing Samundri Road (Chak 234/RB Approved) with immediate cash possession.',
        directAnswer: `Executive Block on Samundri Road features developed wide-road lanes with on-ground cash possession: 5 Marla plots ask PKR 55–85 Lac, 10 Marla ask PKR 95 Lac–1.25 Crore, and 1 Kanal plots ask PKR 2.00–3.00 Crore depending on frontage, corner orientation, and boulevard proximity (checked ${RATES_LAST_CHECKED}).`,
        tables: [
          {
            title: `Executive Block Samundri Road Asking Prices (${RATES_LAST_CHECKED})`,
            headers: ['Size', 'Asking Range', 'Monthly Maintenance (Plot / Home)', 'Status'],
            rows: [
              ['5 Marla Residential', 'PKR 55 – 85 Lac', 'PKR 1,000 / PKR 2,000 mo', 'Cash • Immediate Possession'],
              ['10 Marla Residential', 'PKR 95 Lac – 1.25 Cr', 'PKR 1,500 / PKR 3,000 mo', 'Cash • Immediate Possession'],
              ['1 Kanal Residential', 'PKR 2.00 – 3.00 Cr', 'PKR 2,500 / PKR 5,000 mo', 'Cash • Prime Boulevard Lanes'],
            ],
          },
        ],
        sections: [
          {
            heading: 'Why Executive Block Commands Samundri Road’s Premier Residential Rates',
            body: [
              'Executive Block and A-Executive lead Citi Housing Samundri Road’s upscale residential segment. Buyers upgrading from older city colonies or purchasing custom villa plots prioritize Executive Block for its wide carpeted streets, underground electricity lines, manicured green belts, and rapid construction of modern designer houses.',
              'Situated within quick reach of Main Commercial Market — where Property Bank Real Estate operates from Office 11 AA Commercial (established 2017) — Executive Block gives families convenient access to mosques, grocery retail, medical clinics, and main gate security while preserving peaceful residential streets.',
            ],
          },
          {
            heading: 'Location Spread: 5 Marla (55–85L), 10 Marla (95L–1.25 Cr) & 1 Kanal (2.00–3.00 Cr)',
            body: [
              'Notice the wide asking band inside Executive Block: a standard inner-street 5 Marla plot typically trades near the lower end around PKR 55–65 Lac, whereas corner plots, park-facing orientations, and main-boulevard approaches climb toward PKR 75–85 Lac. Similarly, 10 Marla plots span PKR 95 Lac to PKR 1.25 Crore and 1 Kanal plots span PKR 2.00 to 3.00 Crore depending on exact street number and neighboring built density.',
              'All Executive Block resale deals close on cash transfer with immediate on-ground possession, allowing buyers to submit house architectural drawings right after biometric transfer.',
            ],
          },
          {
            heading: 'Due Diligence, Utility Billing & Construction Planning',
            body: [
              `${UTILITY_SUMMARY_LINE} Prior to token payment, our Samundri Road office inspects physical demarcation pegs on site, pulls a verified ledger sheet at the society transfer branch, confirms zero pending utility arrears, and guides buyers through NDC and pay-order settlement.`,
              'Planning to build a custom home in Executive Block? Compare turnkey build budgets with our Construction Cost Calculator or message Asif Sadiq 24/7 on WhatsApp 0302 8658450 for live street availability.',
            ],
          },
        ],
        faqs: [
          {
            q: 'Is Executive Block possession ready for building right away?',
            a: 'Yes — Executive Block offers immediate on-ground possession on full cash transfer, with many designer homes already inhabited.',
          },
          {
            q: 'Why do 5 Marla Executive Block plots cost more than Glow Park or Sports Arena?',
            a: 'Executive Block commands a location and prestige premium (PKR 55–85 Lac for 5M) due to wider streets, prime commercial proximity, and high density of luxury villas.',
          },
          {
            q: 'What are the monthly society fees in Executive Block?',
            a: 'Vacant plots carry PKR 1,000 (5M), PKR 1,500 (10M), and PKR 2,500 (1K) per month; constructed homes carry double (PKR 2,000 / 3,000 / 5,000 per month).',
          },
          {
            q: 'How can overseas buyers verify an Executive Block plot before sending token money?',
            a: 'Property Bank provides unedited WhatsApp street walkthrough videos, society ledger scans, and biometric/PoA transfer support from Office 11 AA Commercial.',
          },
        ],
        mapLocation: 'Citi Housing Samundri Road Faisalabad',
        listingFilter: { block_name: 'Executive' },
        relatedLinks: [
          { label: 'Samundri Road Plots Hub', href: '/samundri-road-plots/' },
          { label: 'Glow Park Block Guide', href: '/samundri-road-glow-park-block/' },
          { label: 'Houses for Sale in Citi Housing', href: '/houses-for-sale-citi-housing-faisalabad/' },
          { label: 'Construction Cost Calculator', href: '/tools/construction-cost-calculator/' },
        ],
      }}
    />
  );
}
