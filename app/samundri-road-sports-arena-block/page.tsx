import type { Metadata } from 'next';
import SeoGuideShell from '@/components/SeoGuideShell';

export const metadata: Metadata = {
  title: 'Sports Arena Block Citi Housing Samundri Road Plot Price',
  description:
    'Sports Arena Block Citi Housing Samundri Road Faisalabad 5 Marla, 7 Marla & 10 Marla plot prices, installment schedule & live plots by Property Bank (0302 8658450).',
  alternates: { canonical: '/samundri-road-sports-arena-block/' },
};

export default function SportsArenaBlockPage() {
  return (
    <SeoGuideShell
      config={{
        h1: 'Sports Arena Block Citi Housing Samundri Road — 5, 7 & 10 Marla Plot Prices (2026)',
        breadcrumbName: 'Sports Arena Block',
        canonicalPath: '/samundri-road-sports-arena-block/',
        lastUpdated: '3 Dec 2026',
        disambiguation:
          'Sports Arena Block is part of Citi Housing Samundri Road (Phase 2, Chak 234/RB Approved). Confirm whether a plot is cash resale or installment plan before paying.',
        directAnswer:
          'In Sports Arena Block Citi Housing Samundri Road, 5 Marla plots ask PKR 42.5–48 Lac, 7 Marla plots ask PKR 56.5–59 Lac, and 10 Marla plots ask PKR 73.5–85 Lac (checked 3 Dec 2026). Both lump-sum resale and structured installment plans have circulated in the market — verify current developer terms on WhatsApp 0302 8658450.',
        tables: [
          {
            title: 'Sports Arena Block Plot Sizes & Reference Rates (3 Dec 2026)',
            headers: ['Plot Size', 'Market Asking Range', 'Installment Plan Reference (Verify Live)', 'Current Note'],
            rows: [
              ['5 Marla Plot', 'PKR 42.5 – 48 Lac', 'Booking ~6L / Monthly ~75k (Total ~39L ref)', 'Confirm remaining installments & transfer fee'],
              ['7 Marla Plot', 'PKR 56.5 – 59 Lac', 'Booking ~7L / Monthly ~1L (Total ~52L ref)', 'High demand mid-size family plot'],
              ['10 Marla Plot', 'PKR 73.5 – 85 Lac', 'Booking ~10L / Monthly ~1.25L (Total ~63L ref)', 'Corner & main road options carry premium'],
            ],
          },
        ],
        sections: [
          {
            heading: 'Why Sports Arena Block Is a Top Pick for 2026 Investors',
            body: [
              'Sports Arena Block sits adjacent to Citi Housing Samundri Road’s dedicated cricket and sports complex area, drawing strong end-user interest for 5 Marla and 7 Marla plots.',
              'Because both old installment files and cash-paid plots circulate under the Sports Arena label, buyers must confirm the exact total paid amount, remaining society installments, and surcharge status at the society office.',
            ],
          },
        ],
        faqs: [
          {
            q: 'What is the 5 Marla plot price in Sports Arena Block Samundri Road?',
            a: 'Market asking prices typically sit between PKR 42.5 Lac and PKR 48 Lac depending on street location and paid installments. Call 0302 8658450 for exact plot-wise rates.',
          },
          {
            q: 'Are 7 Marla plots available in Sports Arena Block?',
            a: 'Yes, 7 Marla is one of the signature sizes in Sports Arena Block with asking prices around PKR 56.5–59 Lac.',
          },
        ],
        mapLocation: 'Citi Housing Samundri Road Faisalabad',
        listingFilter: { block_name: 'Sports Arena' },
        relatedLinks: [
          { label: 'Glow Park Block Guide', href: '/samundri-road-glow-park-block/' },
          { label: 'Executive Block Samundri Rd', href: '/samundri-road-executive-block/' },
          { label: 'B Block Extension Booking', href: '/b-block-extension-new-booking/' },
          { label: 'How to Buy a Plot (7 Steps)', href: '/services/how-to-buy-plot-citi-housing/' },
        ],
      }}
    />
  );
}
