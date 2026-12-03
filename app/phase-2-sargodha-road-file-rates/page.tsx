import type { Metadata } from 'next';
import SeoGuideShell from '@/components/SeoGuideShell';

export const metadata: Metadata = {
  title: 'Citi Housing Phase 2 File Rates — Sargodha Road AA–EE',
  description:
    'Live Phase 2 Sargodha Road (Blocks AA, BB, CC, DD, EE) file rates, development update, and FDA Chak 4/JB status verified by Property Bank Faisalabad.',
  alternates: { canonical: '/phase-2-sargodha-road-file-rates/' },
};

export default function Phase2SargodhaFilesPage() {
  return (
    <SeoGuideShell
      config={{
        h1: 'Citi Housing Phase 2 File Rates — Sargodha Road, Blocks AA–EE (2026)',
        breadcrumbName: 'Phase 2 Sargodha Files',
        canonicalPath: '/phase-2-sargodha-road-file-rates/',
        lastUpdated: '3 Dec 2026',
        disambiguation:
          'Important Disambiguation: In Faisalabad, "Phase 2" refers to BOTH Samundri Road (officially Phase 2, Chak 234/RB Approved) AND Sargodha Road Blocks AA–EE (Phase-II Chak 4/JB, listed Under Process on FDA registry). This page covers Sargodha Road Blocks AA–EE.',
        directAnswer:
          'Phase 2 Sargodha Road (Blocks AA–EE) trades primarily in plot files, with 5 Marla files asking PKR 20–27 Lac, 10 Marla PKR 50–65 Lac, and 1 Kanal PKR 85–95 Lac (checked 3 Dec 2026). Always verify exact file ledger status and Chak 4/JB FDA progress before investing.',
        tables: [
          {
            title: 'Phase 2 Sargodha Road (AA–EE) File Asking Ranges (3 Dec 2026)',
            headers: ['Block / Category', '5 Marla File', '10 Marla File', '1 Kanal / Status'],
            rows: [
              ['Blocks AA, BB, CC (Front Sectors)', 'PKR 24–27 Lac', 'PKR 55–65 Lac', '1K: PKR 85–95 Lac'],
              ['Blocks DD & EE', 'PKR 20–24 Lac', 'PKR 50–56 Lac', 'Developing / File Ledger'],
              ['FDA Status (Chak 4/JB Phase-II)', 'Under Process', '0 Plots on Portal', 'Ask developer NOC copy in writing'],
            ],
          },
        ],
        sections: [
          {
            heading: 'File vs On-Ground Plot — What Buyers Must Check',
            body: [
              'Buying a file in Blocks AA–EE offers a lower entry price than Samundri Road or Phase 1 Sargodha Road, making it popular with long-term investors. However, files carry development-timeline risk.',
              'Before paying any token for an AA–EE file, Property Bank checks the official society ledger, pending development installments, and transfer clearance directly at the society transfer branch.',
            ],
          },
        ],
        faqs: [
          {
            q: 'Is Phase 2 Sargodha Road (AA–EE) FDA approved?',
            a: 'On the live FDA Faisalabad private schemes list, "Citi Housing Phase-II Chak No. 4/JB Faisalabad" appears as Under Process with 0 listed plots, while Chak 234/RB (Samundri Road) and Chak 4&5/JB (Phase 1) are listed Approved. Confirm approval status before investing.',
          },
          {
            q: 'Why is a 5 Marla file in Phase 2 Sargodha Road cheaper than Samundri Road?',
            a: 'Samundri Road blocks (A–E, Glow Park) have on-ground roads, active utilities, and immediate/near-term possession, whereas Blocks AA–EE are developing file sectors.',
          },
        ],
        mapLocation: 'Citi Housing Phase 2 Sargodha Road Faisalabad',
        listingFilter: { society_phase: 'Phase 2 (Sargodha' },
        relatedLinks: [
          { label: 'Phase 1 Sargodha Road (A–G)', href: '/phase-1-sargodha-road-plots-for-sale/' },
          { label: 'Samundri Road — Glow Park Block', href: '/samundri-road-glow-park-block/' },
          { label: 'File Check & FDA Status Guide', href: '/services/file-check-transfer/' },
          { label: 'All Block Rates Index 2026', href: '/citi-housing-faisalabad-block-rates/' },
        ],
      }}
    />
  );
}
