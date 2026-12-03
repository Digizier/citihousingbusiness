import type { Metadata } from 'next';
import SeoGuideShell from '@/components/SeoGuideShell';

export const metadata: Metadata = {
  title: 'How to Buy a Plot in Citi Housing Faisalabad — 7 Steps',
  description:
    'Step-by-step 2026 buyer guide for purchasing a plot or house in Citi Housing Faisalabad safely: road selection, FDA chak check, NDC, token & biometric transfer.',
  alternates: { canonical: '/services/how-to-buy-plot-citi-housing/' },
};

export default function HowToBuyPlotPage() {
  return (
    <SeoGuideShell
      config={{
        h1: 'How to Buy a Plot in Citi Housing Faisalabad — 7 Verified Steps (2026)',
        breadcrumbName: 'How to Buy Guide',
        canonicalPath: '/services/how-to-buy-plot-citi-housing/',
        lastUpdated: '3 Dec 2026',
        directAnswer:
          'To buy a plot safely in Citi Housing Faisalabad: (1) choose Sargodha Road or Samundri Road based on budget, (2) verify whether it is cash resale or installment plan, (3) check the chak FDA status, (4) verify allotment & dues at the society office, (5) inspect the ground plot, (6) execute a written biana/token, and (7) complete biometric transfer with NDC.',
        tables: [
          {
            title: '7-Step Safe Buying Roadmap',
            headers: ['Step', 'Action', 'Safety Rule'],
            rows: [
              ['Step 1', 'Select Road & Block', 'Phase 1 Sargodha (settled) vs Samundri Rd (Glow/Sports/Executive) vs AA–EE (files)'],
              ['Step 2', 'Confirm File vs Possession', 'Verify on-ground possession vs under-development file'],
              ['Step 3', 'Check FDA Chak Status', 'Confirm Chak 234/RB or 4&5/JB vs Phase-II 4/JB Under Process'],
              ['Step 4', 'Verify Society Ledger & NDC', 'Check zero arrears before paying token'],
              ['Step 5', 'Physical / Video Inspection', 'Confirm street width, park/corner, and nearby utilities'],
              ['Step 6', 'Token / Biana Agreement', 'Sign dated biana specifying plot no., total price, and transfer date'],
              ['Step 7', 'Biometric Transfer & Allotment', 'Pay via bank pay-order at society transfer branch'],
            ],
          },
        ],
        sections: [
          {
            heading: 'Avoid Common Buyer Mistakes in Citi Housing',
            body: [
              'Many buyers confuse Phase 2 Samundri Road plots with Phase 2 Sargodha Road (AA–EE) files because both are sometimes loosely called "Phase 2". Always write the exact road and block name in your biana agreement.',
              'Contact Property Bank (Asif Sadiq) at 0302 8658450 for transparent assistance from plot shortlisting to final biometric transfer.',
            ],
          },
        ],
        faqs: [
          {
            q: 'How long does a Citi Housing plot transfer take?',
            a: 'Once the seller applies for NDC and dues are clear, biometric transfer at the society office typically completes within a few working days depending on society office processing schedules. Confirm current timeline and transfer fees in writing.',
          },
        ],
        listingFilter: { purpose: 'buy' },
        relatedLinks: [
          { label: 'File Check & FDA Status', href: '/services/file-check-transfer/' },
          { label: 'All Block Rates Index 2026', href: '/citi-housing-faisalabad-block-rates/' },
          { label: 'Overseas Pakistani Desk', href: '/services/overseas-desk/' },
          { label: 'Interactive Plot Finder', href: '/plotfinder/' },
        ],
      }}
    />
  );
}
