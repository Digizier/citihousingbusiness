import type { Metadata } from 'next';
import SeoGuideShell from '@/components/SeoGuideShell';
import { getProperties } from '@/lib/db';
import { FULL_BLOCK_RATES_ROWS, FDA_REGISTRY_ROWS, RATES_LAST_CHECKED } from '@/lib/rates-data';

export const metadata: Metadata = {
  title: 'Citi Housing Phase 2 File Rates — Sargodha Road AA–EE',
  description:
    'Live Phase 2 Sargodha Road (Blocks AA, BB, CC, DD, EE) file rates, ledger checks, and FDA Chak 4/JB Under Process notice verified by Property Bank Faisalabad.',
  alternates: { canonical: '/phase-2-sargodha-road-file-rates/' },
};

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
          'Important Disambiguation: In Faisalabad, "Phase 2" refers to BOTH Samundri Road (Chak 234/RB Approved) AND Sargodha Road Blocks AA–EE (Phase-II Chak 4/JB, listed Under Process on FDA registry). This guide covers Sargodha Road Blocks AA–EE files.',
        directAnswer:
          `Phase 2 Sargodha Road (Blocks AA–EE) trades in plot files, with 5 Marla files asking PKR 20–27 Lac, 10 Marla PKR 50–65 Lac, and 1 Kanal PKR 85–95 Lac (checked ${RATES_LAST_CHECKED}). Always confirm exact file ledger balance and Chak 4/JB FDA progress before investing.`,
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
            heading: 'File vs On-Ground Possession — Key Verification Checklist',
            body: [
              'Plot files in Blocks AA–EE sit below Samundri Road and Phase 1 cash possession prices (where 5 Marla plots ask PKR 42.5–85 Lac), drawing investors looking for lower initial outlay. Because files carry development and FDA approval timeline risk, never compare an AA–EE file directly with an on-ground possession plot.',
              'Before paying any token on an AA–EE file, Property Bank (Office 11 AA Commercial — Since 2017) pulls a fresh society ledger check, confirms paid installment receipts, and verifies biometric transfer eligibility directly at the branch.',
            ],
          },
        ],
        faqs: [
          {
            q: 'Is Phase 2 Sargodha Road (AA–EE) FDA approved?',
            a: 'On the official FDA private schemes list checked Dec 2026, "Citi Housing Phase-II Chak No. 4/JB Faisalabad" is listed as Under Process, whereas Chak 234/RB (Samundri Road) and Chak 4&5/JB (Phase 1) hold Approved status.',
          },
          {
            q: 'Why is an AA–EE file PKR 20–27 Lac while Samundri Road 5 Marla is PKR 42.5–85 Lac?',
            a: 'Samundri Road possession blocks (A–F, Glow Park, Executive) provide developed roads, electricity, and immediate/ready building possession, whereas Phase 2 Sargodha Road AA–EE sectors trade as files under development.',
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
