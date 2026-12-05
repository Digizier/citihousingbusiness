import type { Metadata } from 'next';
import SeoGuideShell from '@/components/SeoGuideShell';
import { getProperties } from '@/lib/db';
import { buildRouteMetadata } from '@/lib/constants';
import { RATES_LAST_CHECKED, UTILITY_SUMMARY_LINE } from '@/lib/rates-data';

const PAGE_DESC =
  'Glow Park Block (B Block Extension) in Citi Housing Samundri Road Faisalabad: 5M, 7M, 10M & 1K cash possession plot prices checked 5 Dec 2026.';

export const metadata: Metadata = buildRouteMetadata({
  pageTitle: 'Glow Park Block Samundri Road',
  description: PAGE_DESC,
  canonicalPath: '/samundri-road-glow-park-block/',
});

export default async function GlowParkBlockPage() {
  const initialRes = await getProperties({ block_name: 'Glow Park', limit: 4 });

  return (
    <SeoGuideShell
      initialListings={initialRes.data}
      config={{
        h1: 'Glow Park Block (B Block Extension) Citi Housing Samundri Road — Prices & Possession (2026)',
        breadcrumbName: 'Glow Park Block',
        canonicalPath: '/samundri-road-glow-park-block/',
        lastUpdated: RATES_LAST_CHECKED,
        disambiguation:
          'Glow Park Block sits on Citi Housing Samundri Road (Chak 234/RB Approved on fda.gov.pk) and is the exact developed sector commonly referred to by locals as B Block Extension.',
        directAnswer: `Glow Park Block (= B Block Extension) on Samundri Road offers on-ground cash possession plots with 5 Marla asking PKR 42.5–55 Lac, 7 Marla PKR 56.5–66 Lac, 10 Marla PKR 73.5–95 Lac, and 1 Kanal PKR 1.60–2.10 Crore (checked ${RATES_LAST_CHECKED}), depending on park frontage and street width.`,
        tables: [
          {
            title: `Glow Park Block (= B Block Ext) Asking Rates (${RATES_LAST_CHECKED})`,
            subtitle: 'Asking ranges vary by park distance, corner status & street width — confirm live owner demand on 0302 8658450.',
            headers: ['Size', 'Asking Range (Cash Possession)', 'Monthly Service Charge', 'Status'],
            rows: [
              ['5 Marla Residential', 'PKR 42.5 – 55 Lac', 'PKR 1,000 / mo (PKR 2,000 home)', 'On-Ground Cash Possession'],
              ['7 Marla Residential', 'PKR 56.5 – 66 Lac', 'Confirm at Transfer Desk', 'Select Cuts • Cash Possession'],
              ['10 Marla Residential', 'PKR 73.5 – 95 Lac', 'PKR 1,500 / mo (PKR 3,000 home)', 'On-Ground Cash Possession'],
              ['1 Kanal Residential', 'PKR 1.60 – 2.10 Cr', 'PKR 2,500 / mo (PKR 5,000 home)', 'Prime Park-Approach Lanes'],
            ],
          },
        ],
        sections: [
          {
            heading: 'Clarifying "B Block Extension" vs "Glow Park Block"',
            body: [
              'Many buyers and out-of-city investors search separately for "B Block Extension" and "Glow Park Block" after hearing both names from relatives or dealers. Per Property Bank Real Estate’s on-ground verification desk at Office 11 AA Commercial (established 2017), B Block Extension on Citi Housing Samundri Road refers directly to Glow Park Block itself — sitting adjacent to Block B along the landscaped Glow Park recreational belt.',
              'Unlike developing plot files on Sargodha Road (Phase 2 AA–EE) or installment belts still under earthwork, Glow Park Block is physically developed with carpeted lanes, underground electrical distribution, street lighting, sewerage lines, and completed residential homes actively occupied by families.',
            ],
          },
          {
            heading: 'What Drives 5 Marla, 10 Marla & 1 Kanal Pricing Inside Glow Park',
            body: [
              'Within the PKR 42.5–55 Lac band for 5 Marla plots and PKR 73.5–95 Lac for 10 Marla plots, exact seller demand depends heavily on walking proximity to Glow Park, corner orientation, boulevard width, and whether neighboring plots already have constructed double-storey homes. Park-facing plots and wide main-road approaches sit near the top of each bracket, while inner residential streets offer more competitive entry value for end-users planning immediate construction.',
              'Transactions in Glow Park Block operate predominantly on lump-sum cash resale transfer. Any special installment or extended payment cut quoted in the market must be verified directly on the official society office ledger before token money changes hands.',
            ],
          },
          {
            heading: 'Ledger, NDC & Utility Verification Before Paying Token',
            body: [
              `${UTILITY_SUMMARY_LINE} Before signing a biana agreement, Property Bank accompanies buyers from Office 11 AA Commercial (Main Commercial Market, minutes away from Glow Park) directly to the Citi Housing transfer counter to pull an official ledger sheet confirming paid development dues, cleared monthly maintenance bills, seller CNIC match, and No Demand Certificate (NDC) eligibility.`,
              'For overseas buyers in the UK, UAE, Saudi Arabia, or North America, Asif Sadiq also captures continuous unedited WhatsApp walkthrough videos showing the exact plot demarcation pegs, neighboring built houses, and street approach on 0302 8658450.',
            ],
          },
        ],
        faqs: [
          {
            q: 'Are B Block Extension and Glow Park Block the same sector?',
            a: 'Yes. On Citi Housing Samundri Road, B Block Extension is simply the local alternate name for Glow Park Block, adjacent to Block B.',
          },
          {
            q: 'Is Glow Park Block possession ready and cash payment?',
            a: 'Yes — Glow Park Block (B Block Extension) offers on-ground possession for immediate house construction, with resale deals settled primarily via cash transfer.',
          },
          {
            q: 'How does Glow Park compare with Sports Arena Block on Samundri Road?',
            a: 'Glow Park provides developed cash-possession plots ready to build today, whereas Sports Arena Block is under development and features a 2-year installment plan.',
          },
          {
            q: 'What are the monthly society service charges in Glow Park Block?',
            a: 'Vacant plots pay PKR 1,000/month (5 Marla), PKR 1,500/month (10 Marla), and PKR 2,500/month (1 Kanal). Once a house is constructed, monthly charges double.',
          },
        ],
        mapLocation: 'Glow Park Citi Housing Samundri Road Faisalabad',
        listingFilter: { block_name: 'Glow Park' },
        relatedLinks: [
          { label: 'Samundri Road Plots Hub', href: '/samundri-road-plots/' },
          { label: 'Sports Arena Block (2-Yr Plan)', href: '/samundri-road-sports-arena-block/' },
          { label: 'Executive Block Samundri Rd', href: '/samundri-road-executive-block/' },
          { label: 'All 2026 Block Rates Index', href: '/citi-housing-faisalabad-block-rates/' },
        ],
      }}
    />
  );
}
