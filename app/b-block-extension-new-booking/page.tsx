import type { Metadata } from 'next';
import SeoGuideShell from '@/components/SeoGuideShell';
import { getProperties } from '@/lib/db';
import { RATES_LAST_CHECKED } from '@/lib/rates-data';

export const metadata: Metadata = {
  title: 'B Block Extension (Glow Park) Citi Housing Samundri Road 2026',
  description:
    'B Block Extension is Glow Park Block in Citi Housing Samundri Road Faisalabad: 5 Marla prices (42.5–55 Lac), cash possession & reference plans by Property Bank.',
  alternates: { canonical: '/b-block-extension-new-booking/' },
};

export default async function BBlockExtensionPage() {
  const initialRes = await getProperties({ block_name: 'Glow Park', limit: 4 });

  return (
    <SeoGuideShell
      initialListings={initialRes.data}
      config={{
        h1: 'Citi Housing B Block Extension (Glow Park) Samundri Road — Price & Plan Guide (2026)',
        breadcrumbName: 'B Block Extension (Glow Park)',
        canonicalPath: '/b-block-extension-new-booking/',
        lastUpdated: RATES_LAST_CHECKED,
        disambiguation:
          'Client Clarification (Verified by Asif Sadiq): "B Block Extension" on Citi Housing Samundri Road refers directly to Glow Park Block (Chak 234/RB Approved, on-ground possession).',
        directAnswer:
          `B Block Extension (Glow Park Block) on Citi Housing Samundri Road offers on-ground 5 Marla possession plots starting around PKR 42.5–55 Lac depending on street and park access (checked ${RATES_LAST_CHECKED}). Market resale operates on cash, while any 1.5-year installment schedule (25% / 15% / 60% ref PKR 42,50,000) is subject to society office confirmation before booking.`,
        tables: [
          {
            title: 'B Block Extension / Glow Park Reference Terms (Subject to Society Confirmation)',
            subtitle: 'Installment plan subject to society confirmation — confirm live unit availability & terms on WhatsApp 0302 8658450 before booking.',
            headers: ['Size', 'Reference Total', 'Advance (25%)', '2 Months (15%)', 'Balance (60% / 18 Mo)'],
            rows: [
              ['5 Marla Plot', 'PKR 42,50,000', 'PKR 10,62,500', 'PKR 6,37,500', 'PKR 25,50,000 (18 months)'],
            ],
          },
        ],
        sections: [
          {
            heading: 'B Block Extension & Glow Park Block — Explained Clearly',
            body: [
              'Many buyers search separately for "B Block Extension" and "Glow Park Block". In practice on Samundri Road, B Block Extension IS Glow Park Block, positioned right beside Block B with developed roads and active residential possession.',
              'Whether transferring a cash resale plot or confirming any remaining installment cut, Property Bank (Office 11 AA Commercial, Main Commercial Market — Est. 2017) obtains a printed ledger and NDC check at the society branch first.',
            ],
          },
        ],
        faqs: [
          {
            q: 'Are B Block Extension and Glow Park Block the same?',
            a: 'Yes. On Citi Housing Samundri Road, B Block Extension is another name for Glow Park Block.',
          },
          {
            q: 'Is possession ready in Glow Park / B Block Extension?',
            a: 'Yes, on-ground possession is available in developed Glow Park streets on cash payment. Verify any installment-based unit terms directly at 0302 8658450.',
          },
        ],
        mapLocation: 'Glow Park Citi Housing Samundri Road Faisalabad',
        listingFilter: { block_name: 'Glow Park' },
        relatedLinks: [
          { label: 'Glow Park Block Full Guide', href: '/samundri-road-glow-park-block/' },
          { label: 'Samundri Road Plots Hub', href: '/samundri-road-plots/' },
          { label: 'Sports Arena Block (2-Yr Plan)', href: '/samundri-road-sports-arena-block/' },
          { label: 'All Block Rates Index 2026', href: '/citi-housing-faisalabad-block-rates/' },
        ],
      }}
    />
  );
}
