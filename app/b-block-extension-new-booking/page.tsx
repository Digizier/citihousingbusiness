import type { Metadata } from 'next';
import SeoGuideShell from '@/components/SeoGuideShell';

export const metadata: Metadata = {
  title: 'B Block Extension Citi Housing Samundri Road Booking 2026',
  description:
    'B Block Extension Citi Housing Samundri Road Faisalabad 5 Marla booking price, 1.5-year payment plan (25% / 15% / 60%) & possession details by Property Bank.',
  alternates: { canonical: '/b-block-extension-new-booking/' },
};

export default function BBlockExtensionPage() {
  return (
    <SeoGuideShell
      config={{
        h1: 'Citi Housing B Block Extension Samundri Road — Booking Price & 1.5-Year Plan (2026)',
        breadcrumbName: 'B Block Extension',
        canonicalPath: '/b-block-extension-new-booking/',
        lastUpdated: '3 Dec 2026',
        disambiguation:
          'B Block Extension is located on the Samundri Road side (Chak 234/RB Approved) adjacent to Block B.',
        directAnswer:
          'B Block Extension in Citi Housing Samundri Road offers 5 Marla plots around PKR 42.5 Lac on a 1.5-year installment structure (typically 25% advance, 15% after 2 months, and 60% over 18 months with possession options). Confirm current unit availability on WhatsApp 0302 8658450.',
        tables: [
          {
            title: 'B Block Extension 1.5-Year Payment Plan Reference (Verify Live Availability)',
            headers: ['Size', 'Total Reference Price', 'Advance (25%)', '2 Months (15%)', 'Balance (60% / 18 Mo)'],
            rows: [
              ['5 Marla Plot', 'PKR 42,50,000', 'PKR 10,62,500', 'PKR 6,37,500', 'PKR 25,50,000 (18 months)'],
            ],
          },
        ],
        sections: [
          {
            heading: 'What Is B Block Extension & Who Should Buy It?',
            body: [
              'B Block Extension connects directly with established Block B on Samundri Road, giving buyers who want structured 18-month installments a developed neighborhood instead of waiting years for remote file blocks.',
              'Before booking any new or transferred plot in B Block Extension, verify plot number allocation and possession clearance through Property Bank.',
            ],
          },
        ],
        faqs: [
          {
            q: 'Is possession available in B Block Extension Citi Housing Samundri Road?',
            a: 'Select 5 Marla cuts in B Block Extension offer possession upon required down-payment/clearance milestones. Confirm exact plot status with Property Bank at 0302 8658450.',
          },
        ],
        mapLocation: 'Citi Housing Samundri Road Faisalabad',
        listingFilter: { society_phase: 'Samundri' },
        relatedLinks: [
          { label: 'Samundri Road — Glow Park Block', href: '/samundri-road-glow-park-block/' },
          { label: 'Samundri Road — Sports Arena Block', href: '/samundri-road-sports-arena-block/' },
          { label: 'All Block Rates Index 2026', href: '/citi-housing-faisalabad-block-rates/' },
          { label: 'How to Buy a Plot (7 Steps)', href: '/services/how-to-buy-plot-citi-housing/' },
        ],
      }}
    />
  );
}
