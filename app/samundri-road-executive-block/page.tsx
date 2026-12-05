import type { Metadata } from 'next';
import SeoGuideShell from '@/components/SeoGuideShell';
import { getProperties } from '@/lib/db';
import { RATES_LAST_CHECKED } from '@/lib/rates-data';

export const metadata: Metadata = {
  title: 'Executive Block Citi Housing Samundri Road Plots & Rates',
  description:
    'Executive Block & A-Executive in Citi Housing Samundri Road Faisalabad: 5 Marla, 10 Marla & 1 Kanal cash possession plot prices & verified listings.',
  alternates: { canonical: '/samundri-road-executive-block/' },
};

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
          'Executive Block sits on the prime developed belt of Citi Housing Samundri Road (Chak 234/RB Approved) with immediate cash possession.',
        directAnswer:
          `Executive Block on Samundri Road features developed wide-road lanes with on-ground cash possession: 5 Marla plots ask PKR 55–85 Lac, 10 Marla ask PKR 95 Lac–1.25 Crore, and 1 Kanal plots ask PKR 2.00–3.00 Crore depending on frontage and corner status (checked ${RATES_LAST_CHECKED}).`,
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
            heading: 'Living & Resale Value in Executive Block',
            body: [
              'Executive Block leads Samundri Road’s luxury segment thanks to finished underground electricity networks, wide boulevard approaches, and rapid villa construction near Main Commercial Market (where Property Bank is headquartered at Office 11 AA Commercial).',
            ],
          },
        ],
        faqs: [
          {
            q: 'Is Executive Block possession ready for building right away?',
            a: 'Yes — Executive Block offers immediate on-ground possession on full cash transfer.',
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
