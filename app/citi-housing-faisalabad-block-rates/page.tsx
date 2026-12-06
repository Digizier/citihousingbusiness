import type { Metadata } from 'next';
import SeoGuideShell from '@/components/SeoGuideShell';
import { getProperties } from '@/lib/db';
import { buildRouteMetadata } from '@/lib/constants';
import {
  FULL_BLOCK_RATES_ROWS,
  RENTAL_RATES_ROWS,
  MONTHLY_SERVICE_CHARGES_ROWS,
  RATES_LAST_CHECKED,
} from '@/lib/rates-data';

const PAGE_DESC =
  'Complete 2026 block-by-block plot rates, rental benchmarks, and monthly utility fees across Citi Housing Samundri Rd & Sargodha Rd Faisalabad.';

export const metadata: Metadata = buildRouteMetadata({
  pageTitle: 'Citi Housing Block Rates 2026',
  description: PAGE_DESC,
  canonicalPath: '/citi-housing-faisalabad-block-rates/',
});

export default async function BlockRatesPage() {
  const initialRes = await getProperties({ purpose: 'buy', limit: 4 });

  return (
    <SeoGuideShell
      initialListings={initialRes.data}
      config={{
        h1: 'Citi Housing Faisalabad Block-Wise Plot Rates & Price Index (2026)',
        breadcrumbName: 'Block Rates 2026',
        canonicalPath: '/citi-housing-faisalabad-block-rates/',
        lastUpdated: RATES_LAST_CHECKED,
        disambiguation:
          'Verified Structure: Samundri Road includes Blocks A, B, C, D, E, F, Glow Park Block (= B Block Extension) & Executive Block (all On-Ground Cash Possession), plus Sports Arena Block (Under Development — 2-Yr Installment). Phase 1 Sargodha Road covers Blocks A–G; Phase 2 Sargodha Road covers AA–EE files.',
        directAnswer: `As of ${RATES_LAST_CHECKED}, Citi Housing Faisalabad plot asking prices range from PKR 42.5–85 Lac for 5 Marla, PKR 73.5 Lac–1.25 Crore for 10 Marla, and PKR 1.60–3.00 Crore for 1 Kanal depending on block and street location, while Phase 2 Sargodha Road (AA–EE) files range from PKR 20–27 Lac for 5 Marla. Confirm live owner demand 24/7 on WhatsApp 0302 8658450.`,
        tables: [
          {
            title: `Residential & Commercial Asking Rates by Road & Block (Checked ${RATES_LAST_CHECKED})`,
            subtitle: 'Rates depend on location — confirm exact owner demand and society dues with Property Bank before token.',
            headers: ['Road / Block', '5 Marla Asking', '10 Marla Asking', '1 Kanal / Payment Note'],
            rows: FULL_BLOCK_RATES_ROWS,
          },
          {
            title: `House & Apartment Rental Ranges (Checked ${RATES_LAST_CHECKED})`,
            headers: ['Size & Location', 'Monthly Rent Range', 'Notes'],
            rows: RENTAL_RATES_ROWS,
          },
          {
            title: 'Official Monthly Society Utility / Maintenance Charges',
            headers: ['Plot Size', 'Plot Maintenance / Month', 'Constructed House Fee (Double)'],
            rows: MONTHLY_SERVICE_CHARGES_ROWS,
          },
        ],
        sections: [
          {
            heading: 'Why Block, Street Width & Corner Frontage Shift Plot Rates',
            body: [
              'Across both Samundri Road and Phase 1 Sargodha Road, no two plots share the exact same asking price even inside the same block. Corner plots, park-facing rows, main boulevard belts, and 50-foot streets naturally command premiums toward the upper end of the PKR 42.5–85 Lac (5 Marla), PKR 73.5 Lac–1.25 Crore (10 Marla), and PKR 1.60–3.00 Crore (1 Kanal) price spectrum, whereas inner 30–40 foot lanes offer more accessible entry pricing.',
              'Similarly, commercial plots inside Main Commercial Market and Gold Mark Commercial span from PKR 60–95 Lac for select 4 Marla units up to PKR 1.80–2.50 Crore for flagship 5 Marla Main Boulevard locations with heavy retail footfall.',
            ],
          },
          {
            heading: 'Cash Possession Plots vs Installments vs Phase 2 AA–EE Files',
            body: [
              'When comparing price bands, separate ready-to-build cash blocks (Samundri Road A–F, Glow Park, Executive, and Phase 1 Sargodha Road A–G) from under-development Sports Arena Block (2-year installment plan) and Phase 2 Sargodha Road (Blocks AA–EE files at PKR 20–27 Lac for 5 Marla).',
              'Files carry development timelines and require verification of Chak 4/JB FDA progress, whereas cash-possession blocks deliver immediate building rights and established underground utilities. Never judge a plot solely on headline asking price without checking remaining installment dues.',
            ],
          },
          {
            heading: 'How Property Bank Verifies Live Asking Demand Before Token',
            body: [
              'Led by Asif Sadiq since 2017 at Office 11 AA Commercial (Main Commercial Market, Samundri Road), Property Bank cross-checks every rate with live seller mandates, recent closed transfer prices, and society office ledger printouts.',
              'Before paying any token or biana, confirm today’s live owner demand, society transfer fee schedule, and NDC clearance directly via our 24/7 line at +92 302 8658450 (Open 24 hours, Sunday–Saturday) at Citi Housing, Samundri Rd, A Faisalabad, 38000.',
            ],
          },
        ],
        faqs: [
          {
            q: 'Which Samundri Road blocks have possession vs installments?',
            a: 'Blocks A, B, C, D, E, F, Glow Park Block (also called B Block Extension), and Executive Block offer on-ground cash possession, whereas Sports Arena Block is under development on a 2-year installment plan.',
          },
          {
            q: 'What are the monthly society service charges on plots and homes?',
            a: 'Monthly maintenance charges are PKR 1,000 for 5 Marla plots, PKR 1,500 for 10 Marla plots, and PKR 2,500 for 1 Kanal plots. Charges double once a house is constructed (PKR 2,000 / 3,000 / 5,000 per month).',
          },
          {
            q: 'Which block has the lowest file entry rate?',
            a: 'Phase 2 Sargodha Road (Blocks AA–EE, especially DD and EE) offers plot files starting around PKR 20–27 Lac for 5 Marla, subject to Chak 4/JB FDA progress and ledger verification.',
          },
          {
            q: 'How often are Citi Housing Faisalabad plot rates updated here?',
            a: `Rates on citihousingbusiness.com are reviewed directly by Asif Sadiq (last checked ${RATES_LAST_CHECKED}); always confirm live seller demand on WhatsApp 0302 8658450 before finalizing a deal.`,
          },
        ],
        listingFilter: { purpose: 'buy' },
        relatedLinks: [
          { label: 'Samundri Road Plots Hub', href: '/samundri-road-plots/' },
          { label: 'Glow Park Block (B Block Ext)', href: '/samundri-road-glow-park-block/' },
          { label: 'Sports Arena Block (2-Yr Plan)', href: '/samundri-road-sports-arena-block/' },
          { label: 'Executive Block Samundri Rd', href: '/samundri-road-executive-block/' },
          { label: 'Phase 1 Sargodha Road (A–G)', href: '/phase-1-sargodha-road-plots-for-sale/' },
          { label: 'Phase 2 Sargodha Road (AA–EE)', href: '/phase-2-sargodha-road-file-rates/' },
        ],
      }}
    />
  );
}
