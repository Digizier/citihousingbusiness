import type { Metadata } from 'next';
import SeoGuideShell from '@/components/SeoGuideShell';
import { getProperties } from '@/lib/db';
import { buildRouteMetadata } from '@/lib/constants';
import { FULL_BLOCK_RATES_ROWS, FDA_REGISTRY_ROWS, RATES_LAST_CHECKED } from '@/lib/rates-data';

const PAGE_DESC =
  'Citi Housing Phase 2 Sargodha Road (Blocks AA–EE) file rates, ledger checks, and Chak 4/JB Under Process FDA status explained by Property Bank.';

export const metadata: Metadata = buildRouteMetadata({
  pageTitle: 'Phase 2 Sargodha Rd File Rates',
  description: PAGE_DESC,
  canonicalPath: '/phase-2-sargodha-road-file-rates/',
});

export default async function Phase2SargodhaFilesPage() {
  const initialRes = await getProperties({ society_phase: 'Phase 2 (Sargodha', limit: 4 });

  return (
    <SeoGuideShell
      initialListings={initialRes.data}
      config={{
        h1: 'Citi Housing Phase 2 File Rates — Sargodha Road, Blocks AA–EE (2026)',
        breadcrumbName: 'Phase 2 Sargodha Files',
        canonicalPath: '/phase-2-sargodha-road-file-rates/',
        lastUpdated: RATES_LAST_CHECKED,
        disambiguation:
          'Important Disambiguation: In Faisalabad, "Phase 2" refers to BOTH Samundri Road (Chak 234/RB Approved) AND Sargodha Road Blocks AA–EE (Phase-II Chak 4/JB, listed Under Process on fda.gov.pk). This guide covers Sargodha Road Blocks AA–EE files.',
        directAnswer: `Phase 2 Sargodha Road (Blocks AA–EE) trades in plot files, with 5 Marla files asking PKR 20–27 Lac, 10 Marla PKR 50–65 Lac, and 1 Kanal PKR 85–95 Lac (checked ${RATES_LAST_CHECKED}). Always confirm exact file ledger balance and Chak 4/JB FDA progress before investing.`,
        tables: [
          {
            title: `Phase 2 Sargodha Road (AA–EE) File Asking Ranges (${RATES_LAST_CHECKED})`,
            headers: ['Block / Category', '5 Marla File', '10 Marla File', '1 Kanal / Status'],
            rows: [
              ...FULL_BLOCK_RATES_ROWS.slice(7, 9),
              [FDA_REGISTRY_ROWS[2][0], FDA_REGISTRY_ROWS[2][3], FDA_REGISTRY_ROWS[2][2], 'Confirm written NOC documentation'],
            ],
          },
        ],
        sections: [
          {
            heading: 'Why Investors Compare Samundri Road vs Sargodha Road Phase 2 Files',
            body: [
              'One of the biggest mistakes out-of-city buyers make in Citi Housing Faisalabad is confusing "Phase 2 Samundri Road" (a fully developed, FDA-approved Chak 234/RB residential society with ready homes) with "Phase 2 Sargodha Road" (Blocks AA, BB, CC, DD, and EE plot files).',
              'Blocks AA–EE sit below Samundri Road and Phase 1 cash possession prices (where 5 Marla plots ask PKR 42.5–85 Lac), drawing investors looking for lower initial capital outlay in the PKR 20–27 Lac range for 5 Marla files. Because these are developing files rather than handed-over plots, buyers must price in development and regulatory timelines rather than comparing AA–EE directly with possession streets.',
            ],
          },
          {
            heading: 'FDA Chak 4/JB "Under Process" Disclosure & Risk Check',
            body: [
              'Transparency protects buyer capital: on the live Faisalabad Development Authority (fda.gov.pk) private housing schemes registry checked in Dec 2026, "Citi Housing Phase-II Chak No. 4/JB Faisalabad" appears as Under Process (0 Approved Plots / No Map Attached), whereas Chak 234/RB (Samundri Road) and Chak 4&5/JB (Phase 1) hold Approved status.',
              'Therefore, buyers evaluating AA, BB, CC, DD, or EE files should keep holding horizons realistic, inspect written society development announcements directly, and verify whether their specific block falls within approved or pending expansion boundaries.',
            ],
          },
          {
            heading: 'Society Ledger & Biometric File Verification Before Token',
            body: [
              'File transfers require stricter paperwork scrutiny than ready possession plots because installment surcharges, merge adjustments, or unverified market slips can create disputes after token payment.',
              'Before paying any biana on a Phase 2 Sargodha Road file, Property Bank Real Estate (Office 11 AA Commercial — Since 2017) accompanies buyers to the society transfer counter to pull a printed ledger statement, verify cleared installment receipts, confirm biometric transfer eligibility, and document exact net payable dues in writing. Confirm today’s live AA–EE file rate on WhatsApp 0302 8658450.',
            ],
          },
        ],
        faqs: [
          {
            q: 'Is Phase 2 Sargodha Road (AA–EE) FDA approved?',
            a: 'On the official fda.gov.pk private schemes list checked Dec 2026, "Citi Housing Phase-II Chak No. 4/JB Faisalabad" is listed as Under Process, whereas Chak 234/RB (Samundri Road) and Chak 4&5/JB (Phase 1) hold Approved status.',
          },
          {
            q: 'Why is an AA–EE file PKR 20–27 Lac while Samundri Road 5 Marla is PKR 42.5–85 Lac?',
            a: 'Samundri Road possession blocks (A–F, Glow Park, Executive) provide developed roads, underground utilities, and immediate house construction possession, whereas Phase 2 Sargodha Road AA–EE sectors trade as files under development.',
          },
          {
            q: 'Which blocks in Phase 2 Sargodha Road trade most actively?',
            a: 'Blocks AA, BB, and CC typically ask PKR 24–27 Lac for 5 Marla files, while Blocks DD and EE trade around PKR 20–24 Lac depending on ledger status.',
          },
          {
            q: 'Can I build a house immediately on a Phase 2 AA–EE file?',
            a: 'No — AA–EE files are not possession-ready residential plots. If you need immediate building rights, review Phase 1 Sargodha Road or Samundri Road Blocks A–F, Glow Park, and Executive.',
          },
        ],
        mapLocation: 'Citi Housing Phase 2 Sargodha Road Faisalabad',
        listingFilter: { society_phase: 'Phase 2 (Sargodha' },
        relatedLinks: [
          { label: 'Phase 1 Sargodha Road (A–G)', href: '/phase-1-sargodha-road-plots-for-sale/' },
          { label: 'Samundri Road Plots Hub', href: '/samundri-road-plots/' },
          { label: 'File Check & FDA Status Guide', href: '/services/file-check-transfer/' },
          { label: 'All Block Rates Index 2026', href: '/citi-housing-faisalabad-block-rates/' },
        ],
      }}
    />
  );
}
