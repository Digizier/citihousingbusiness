import type { Metadata } from 'next';
import SeoGuideShell from '@/components/SeoGuideShell';
import { getProperties } from '@/lib/db';
import { RATES_LAST_CHECKED } from '@/lib/rates-data';

export const metadata: Metadata = {
  title: 'How to Buy a Plot in Citi Housing Faisalabad — 7 Steps',
  description:
    'Step-by-step 2026 buyer guide for purchasing a plot or house in Citi Housing Faisalabad safely: block selection, FDA chak check, NDC, token & biometric transfer.',
  alternates: { canonical: '/services/how-to-buy-plot-citi-housing/' },
};

export default async function HowToBuyPlotPage() {
  const initialRes = await getProperties({ purpose: 'buy', limit: 4 });

  return (
    <SeoGuideShell
      initialListings={initialRes.data}
      config={{
        h1: 'How to Buy a Plot in Citi Housing Faisalabad — 7 Verified Steps (2026)',
        breadcrumbName: 'How to Buy Guide',
        canonicalPath: '/services/how-to-buy-plot-citi-housing/',
        lastUpdated: RATES_LAST_CHECKED,
        directAnswer:
          'To buy a plot safely in Citi Housing Faisalabad: (1) select possession cash blocks vs Sports Arena 2-year installments vs AA–EE files, (2) verify the chak FDA status, (3) confirm allotment & ledger dues at the transfer branch, (4) check monthly service fees, (5) inspect the ground street, (6) execute a written biana, and (7) finalize biometric transfer with NDC.',
        tables: [
          {
            title: '7-Step Safe Buying Roadmap (Property Bank Faisalabad)',
            headers: ['Step', 'Action', 'Safety Verification Rule'],
            rows: [
              ['Step 1', 'Select Possession vs Installment vs File', 'Samundri A–F, Glow Park (= B Ext) & Exec / Phase 1 A–G = Cash Possession; Sports Arena = 2-Yr Plan; AA–EE = File'],
              ['Step 2', 'Check Block Location Rates', 'Confirm 5M (42.5–85L), 10M (73.5L–1.25Cr), or 1K (1.60–3.00Cr) based on plot frontage'],
              ['Step 3', 'Check FDA Chak Registry', 'Chak 234/RB & 4&5/JB = Approved; Phase-II Chak 4/JB = Under Process'],
              ['Step 4', 'Verify Ledger & Utility Dues', 'Confirm plot service charges (PKR 1,000/1,500/2,500 mo) & NDC clearance'],
              ['Step 5', 'Ground / Live Video Inspection', 'Verify street demarcation, corner/park orientation & neighboring build quality'],
              ['Step 6', 'Written Biana Agreement', 'Sign dated biana at Office 11 AA Commercial naming exact road, block & total deal price'],
              ['Step 7', 'Biometric Transfer & Allotment', 'Pay via bank pay-order directly against verified NDC & biometric transfer'],
            ],
          },
        ],
        sections: [
          {
            heading: 'Visit Office 11 AA Commercial or Message 24/7 on WhatsApp',
            body: [
              'Property Bank Real Estate (founded 2017 by Asif Sadiq) welcomes walk-in clients Monday–Saturday, 11:00 AM–7:00 PM (closed Sundays & 25 December) at Office 11 AA Commercial, Main Commercial Market, Citi Housing Samundri Road, alongside 24/7 WhatsApp & Phone assistance on 0302 8658450.',
            ],
          },
        ],
        faqs: [
          {
            q: 'How long does a Citi Housing plot transfer take?',
            a: 'Once NDC is applied for and dues are cleared, biometric transfer completes per the current society transfer office schedule. Property Bank confirms timelines and exact transfer fee challans in writing beforehand.',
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
