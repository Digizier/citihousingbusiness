import type { Metadata } from 'next';
import SeoGuideShell from '@/components/SeoGuideShell';

export const metadata: Metadata = {
  title: 'Citi Housing Faisalabad Block Rates 2026 — Asking Ranges',
  description:
    'Block-by-block asking plot prices & per-marla rates in Citi Housing Samundri Road, Phase 1 Sargodha Rd & Phase 2 AA–EE (Checked 3 Dec 2026). Call 0302 8658450.',
  alternates: { canonical: '/citi-housing-faisalabad-block-rates/' },
};

export default function BlockRatesPage() {
  return (
    <SeoGuideShell
      config={{
        h1: 'Citi Housing Faisalabad Block-Wise Plot Rates & Price Index (2026)',
        breadcrumbName: 'Block Rates 2026',
        canonicalPath: '/citi-housing-faisalabad-block-rates/',
        lastUpdated: '3 Dec 2026',
        disambiguation:
          'Road & Phase Clarity: Samundri Road covers Blocks A–E, Glow Park, Sports Arena, Executive & B Block Extension (Chak 234/RB). Phase 1 Sargodha Road covers Blocks A–G (Chak 4&5/JB). Phase 2 Sargodha Road covers Blocks AA–EE.',
        directAnswer:
          'As of 3 December 2026, 5 Marla residential asking prices in Citi Housing Faisalabad range from PKR 42.5–60 Lac on Samundri Road, PKR 35–60 Lac in Phase 1 Sargodha Road, and PKR 20–27 Lac for Phase 2 Sargodha Road files. Confirm exact plot demand and dues on WhatsApp 0302 8658450 before paying.',
        tables: [
          {
            title: 'Residential & Commercial Asking Rates by Road & Block (Checked 3 Dec 2026)',
            subtitle: 'Asking ranges compiled from active market listings — confirm live owner rate with Property Bank before token.',
            headers: ['Road / Block', '5 Marla Asking', '10 Marla Asking', '1 Kanal / Notes'],
            rows: [
              ['Samundri Rd — Glow Park Block', 'PKR 42.5–49 Lac', 'PKR 73.5–88 Lac', '1K: PKR 1.50–1.73 Cr (40/60 plan options)'],
              ['Samundri Rd — Sports Arena Block', 'PKR 42.5–48 Lac', 'PKR 73.5–85 Lac', '7M: PKR 56.5–59 Lac (developing)'],
              ['Samundri Rd — Executive / Block A', 'PKR 50–60 Lac', 'PKR 1.00–1.15 Cr', '1K: PKR 1.55–2.50 Cr (developed)'],
              ['Samundri Rd — Block B, C, D, E', 'PKR 42.5–55 Lac', 'PKR 75–97 Lac', 'Possession available in select streets'],
              ['Samundri Rd — B Block Extension', 'PKR 42.5 Lac', 'Confirm at Desk', '1.5-Year Plan (25% / 15% / 60%)'],
              ['Phase 1 Sargodha Rd — Blocks A, B, C', 'PKR 52–60 Lac', 'PKR 95L–1.25 Cr', '1K: PKR 2.20–2.50 Cr (Resale)'],
              ['Phase 1 Sargodha Rd — Blocks D, E, F, G', 'PKR 35–52 Lac', 'PKR 65–95 Lac', 'E–F–G Ext from PKR 35–40 Lac'],
              ['Phase 2 Sargodha Rd — Files AA–EE', 'PKR 20–27 Lac', 'PKR 50–65 Lac', '1K File: PKR 85–95 Lac (Verify Chak 4/JB)'],
              ['Commercial — Samundri & Gold Mark', '4M: PKR 60–90 Lac', '5M Resale: ~1.10 Cr', '5M Main Blvd: PKR 1.80–2.50 Cr'],
            ],
          },
          {
            title: 'House Rent Asking Ranges in Citi Housing Faisalabad (Checked 3 Dec 2026)',
            headers: ['Size & Location', 'Monthly Rent Range', 'Notes'],
            rows: [
              ['5 Marla House — Samundri Road', 'PKR 80,000 – 95,000 / mo', 'Family double-storey homes'],
              ['10 Marla House — Samundri Road', 'PKR 1.40 – 1.55 Lac / mo', 'Modern built units'],
              ['5 Marla House — Sargodha Road Phase 1', 'PKR 60,000 – 85,000 / mo', 'Depending on finish & furniture'],
              ['10 Marla House — Sargodha Road Phase 1', 'PKR 1.10 – 1.35 Lac / mo', 'Near M-4 interchange'],
              ['1 Kanal House — Phase 1 Sargodha Rd', 'PKR 1.80 – 2.25 Lac / mo', 'Full independent house'],
            ],
          },
        ],
        sections: [
          {
            heading: 'Why Block & Street Position Changes Price by 10–25%',
            body: [
              'Within the same block of Citi Housing Faisalabad, two 5 Marla plots can differ by PKR 5 to 12 Lac based on corner location, park-facing frontage, street width (40 ft vs 50 ft), back-open status, and whether full possession and utility charges are cleared.',
              'Property Bank checks each plot ledger directly at the Citi Housing office before any client pays token money, ensuring cleared development charges and transparent transfer fees.',
            ],
          },
        ],
        faqs: [
          {
            q: 'Which block in Citi Housing Faisalabad has the lowest entry price?',
            a: 'For immediate cash files, Phase 2 Sargodha Road (Blocks DD and EE) starts around PKR 20–25 Lac for 5 Marla. For on-ground developed blocks, Phase 1 E–F–G Extension starts around PKR 35–40 Lac and Samundri Road Block D/E around PKR 42.5–48 Lac.',
          },
          {
            q: 'Are prices fixed across all dealers?',
            a: 'No. All resale plots are priced by individual owners, while new developer bookings (such as B Block Extension or Glow Park installments) follow schedule terms. Always confirm live owner demand and society dues via 0302 8658450.',
          },
        ],
        listingFilter: { purpose: 'buy' },
        relatedLinks: [
          { label: 'Samundri Road — Glow Park Block', href: '/samundri-road-glow-park-block/' },
          { label: 'Samundri Road — Sports Arena Block', href: '/samundri-road-sports-arena-block/' },
          { label: 'Samundri Road — Executive Block', href: '/samundri-road-executive-block/' },
          { label: 'Phase 1 Sargodha Road (A–G)', href: '/phase-1-sargodha-road-plots-for-sale/' },
          { label: 'Phase 2 Sargodha Road (AA–EE)', href: '/phase-2-sargodha-road-file-rates/' },
          { label: 'File Check & FDA Status', href: '/services/file-check-transfer/' },
        ],
      }}
    />
  );
}
