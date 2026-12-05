import type { Metadata } from 'next';
import SeoGuideShell from '@/components/SeoGuideShell';
import { getProperties } from '@/lib/db';
import { RATES_LAST_CHECKED } from '@/lib/rates-data';

export const metadata: Metadata = {
  title: 'Glow Park Block Citi Housing Samundri Road Plot Prices',
  description:
    'Glow Park Block (B Block Extension) Citi Housing Samundri Road Faisalabad 5 Marla, 10 Marla & 1 Kanal plot prices & possession details from Property Bank (0302 8658450).',
  alternates: { canonical: '/samundri-road-glow-park-block/' },
};

export default async function GlowParkBlockPage() {
  const initialRes = await getProperties({ block_name: 'Glow Park', limit: 4 });

  return (
    <SeoGuideShell
      initialListings={initialRes.data}
      config={{
        h1: 'Glow Park Block Citi Housing Samundri Road — Plot Prices & Possession (2026)',
        breadcrumbName: 'Glow Park Block',
        canonicalPath: '/samundri-road-glow-park-block/',
        lastUpdated: RATES_LAST_CHECKED,
        disambiguation:
          'Glow Park Block sits on Citi Housing Samundri Road (Chak 234/RB Approved on FDA registry) and is the exact sector also referred to as B Block Extension.',
        directAnswer:
          `Glow Park Block (= B Block Extension) on Samundri Road offers on-ground cash possession plots with 5 Marla asking PKR 42.5–55 Lac, 10 Marla PKR 73.5–95 Lac, and 1 Kanal PKR 1.60–2.10 Crore (checked ${RATES_LAST_CHECKED}), depending on park frontage and street width.`,
        tables: [
          {
            title: `Glow Park Block (= B Block Ext) Asking Rates (${RATES_LAST_CHECKED})`,
            headers: ['Size', 'Asking Range (Cash Possession)', 'Monthly Service Charge', 'Status'],
            rows: [
              ['5 Marla Residential', 'PKR 42.5 – 55 Lac', 'PKR 1,000 / mo (PKR 2,000 home)', 'On-Ground Cash Possession'],
              ['7 Marla Residential', 'PKR 56.5 – 66 Lac', 'Confirm at Desk', 'Select Cuts • Cash Possession'],
              ['10 Marla Residential', 'PKR 73.5 – 95 Lac', 'PKR 1,500 / mo (PKR 3,000 home)', 'On-Ground Cash Possession'],
              ['1 Kanal Residential', 'PKR 1.60 – 2.10 Cr', 'PKR 2,500 / mo (PKR 5,000 home)', 'Prime Park-Approach Lanes'],
            ],
          },
        ],
        sections: [
          {
            heading: 'Why Glow Park Block (= B Block Extension) Leads Samundri Road Demand',
            body: [
              'Many buyers ask whether B Block Extension and Glow Park Block are separate zones: per Property Bank’s on-ground Samundri Road verification desk, B Block Extension refers directly to Glow Park Block. It combines immediate construction possession with proximity to the illuminated Glow Park, wide carpeted streets, and underground power supply.',
              'Before closing any deal, Property Bank (Office 11 AA Commercial, Main Commercial Market — established 2017) verifies exact allotment letters and NDC status at the Citi Housing branch.',
            ],
          },
        ],
        faqs: [
          {
            q: 'Is Glow Park Block possession ready and cash payment?',
            a: 'Yes — Glow Park Block (B Block Extension) offers on-ground possession with transactions primarily settled on cash transfer.',
          },
          {
            q: 'How far is Glow Park Block from Property Bank office?',
            a: 'Property Bank at Office 11 AA Commercial, Main Commercial Market sits minutes away on Samundri Road for same-day physical visits.',
          },
        ],
        mapLocation: 'Glow Park Citi Housing Samundri Road Faisalabad',
        listingFilter: { block_name: 'Glow Park' },
        relatedLinks: [
          { label: 'B Block Extension Reference Plan', href: '/b-block-extension-new-booking/' },
          { label: 'Samundri Road Plots Hub', href: '/samundri-road-plots/' },
          { label: 'Sports Arena Block (2-Yr Plan)', href: '/samundri-road-sports-arena-block/' },
          { label: 'All Block Rates Index 2026', href: '/citi-housing-faisalabad-block-rates/' },
        ],
      }}
    />
  );
}
