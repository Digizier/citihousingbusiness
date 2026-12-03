import type { Metadata } from 'next';
import SeoGuideShell from '@/components/SeoGuideShell';

export const metadata: Metadata = {
  title: 'Glow Park Block Citi Housing Samundri Road Plot Prices',
  description:
    'Glow Park Block Citi Housing Samundri Road Faisalabad 5 Marla, 10 Marla & 1 Kanal plot prices, 40/60 plan & possession details from Property Bank (0302 8658450).',
  alternates: { canonical: '/samundri-road-glow-park-block/' },
};

export default function GlowParkBlockPage() {
  return (
    <SeoGuideShell
      config={{
        h1: 'Glow Park Block Citi Housing Samundri Road — Plot Prices & Possession (2026)',
        breadcrumbName: 'Glow Park Block',
        canonicalPath: '/samundri-road-glow-park-block/',
        lastUpdated: '3 Dec 2026',
        disambiguation:
          'Located in Citi Housing Samundri Road (officially Phase 2, Chak 234/RB Approved on FDA portal). Direct access from Property Bank Samundri Road office.',
        directAnswer:
          'Glow Park Block on Samundri Road offers 5 Marla plots at PKR 42.5–49 Lac, 10 Marla at PKR 73.5–88 Lac, and 1 Kanal around PKR 1.50–1.73 Cr (checked 3 Dec 2026). Both cash resale plots near the theme park and developer 40/60 booking structures have traded here.',
        tables: [
          {
            title: 'Glow Park Block Asking Rates & Plan Reference (3 Dec 2026)',
            headers: ['Size', 'Asking / Booking Reference', 'Payment Structure Note', 'Status'],
            rows: [
              ['5 Marla Residential', 'PKR 42.5 – 49 Lac', 'Resale cash or 40% down / 60% possession plans', 'On-Ground / Confirm Plot'],
              ['7 Marla Residential', 'PKR 56.5 – 62 Lac', 'Select inventory available', 'Confirm at Desk'],
              ['10 Marla Residential', 'PKR 73.5 – 88 Lac', '25/15/60 or 40/60 reference plans', 'Possession Ready Lanes'],
              ['1 Kanal Residential', 'PKR 1.50 – 1.73 Cr', 'Prime park-approach streets', 'Confirm Live Demand'],
            ],
          },
        ],
        sections: [
          {
            heading: 'Why Glow Park Block Attracts Samundri Road Buyers',
            body: [
              'Glow Park Block sits right beside one of Citi Housing Samundri Road’s signature family attractions — the illuminated Glow Park, landscaped walking tracks, and wide carpeted streets.',
              'Families planning house construction within 6–12 months prefer Glow Park Block for its clean street layout, underground power lines, and proximity to Samundri Road entrance.',
            ],
          },
        ],
        faqs: [
          {
            q: 'Is possession available in Glow Park Block Samundri Road?',
            a: 'Yes, possession is available in developed streets of Glow Park Block, while newer sub-cuts may depend on installment clearance. Property Bank verifies exact plot possession status before booking.',
          },
          {
            q: 'How far is Glow Park Block from Property Bank office?',
            a: 'Our office is located right on Citi Housing Samundri Road, allowing same-day physical plot visits and society ledger verification.',
          },
        ],
        mapLocation: 'Glow Park Citi Housing Samundri Road Faisalabad',
        listingFilter: { block_name: 'Glow Park' },
        relatedLinks: [
          { label: 'Sports Arena Block Guide', href: '/samundri-road-sports-arena-block/' },
          { label: 'Executive Block Samundri Rd', href: '/samundri-road-executive-block/' },
          { label: 'B Block Extension Booking', href: '/b-block-extension-new-booking/' },
          { label: 'All Block Rates Index 2026', href: '/citi-housing-faisalabad-block-rates/' },
        ],
      }}
    />
  );
}
