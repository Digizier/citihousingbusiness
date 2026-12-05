import type { Metadata } from 'next';
import SeoGuideShell from '@/components/SeoGuideShell';
import { getProperties } from '@/lib/db';
import { RATES_LAST_CHECKED } from '@/lib/rates-data';

export const metadata: Metadata = {
  title: 'Sports Arena Block Citi Housing Samundri Road Plot Price',
  description:
    'Sports Arena Block Citi Housing Samundri Road Faisalabad 5 Marla, 7 Marla, 10 Marla & 1 Kanal plot prices and 2-year installment guide by Property Bank (0302 8658450).',
  alternates: { canonical: '/samundri-road-sports-arena-block/' },
};

export default async function SportsArenaBlockPage() {
  const initialRes = await getProperties({ block_name: 'Sports Arena', limit: 4 });

  return (
    <SeoGuideShell
      initialListings={initialRes.data}
      config={{
        h1: 'Sports Arena Block Citi Housing Samundri Road — 5, 7 & 10 Marla & 1 Kanal Prices (2026)',
        breadcrumbName: 'Sports Arena Block',
        canonicalPath: '/samundri-road-sports-arena-block/',
        lastUpdated: RATES_LAST_CHECKED,
        disambiguation:
          'Sports Arena Block is part of Citi Housing Samundri Road (Chak 234/RB Approved) and is currently UNDER DEVELOPMENT with a 2-year installment timeline.',
        directAnswer:
          `In Sports Arena Block Citi Housing Samundri Road (checked ${RATES_LAST_CHECKED}), 5 Marla plots ask PKR 42.5–52 Lac, 7 Marla ask PKR 56.5–64 Lac, 10 Marla ask PKR 73.5–92 Lac, and 1 Kanal options ask PKR 1.60–2.00 Crore depending on location and paid installments. Development is underway on a 2-year installment plan — verify exact paid challans on WhatsApp 0302 8658450.`,
        tables: [
          {
            title: `Sports Arena Block Sizes & Reference Rates (${RATES_LAST_CHECKED})`,
            subtitle: 'Under-development sector — installment schedules & transfer balances must be verified on society ledger before token.',
            headers: ['Plot Size', 'Location-Dependent Asking Range', 'Payment Timeline', 'Current Status'],
            rows: [
              ['5 Marla Plot', 'PKR 42.5 – 52 Lac', '2-Year Installment / Paid Transfer', 'Under Development'],
              ['7 Marla Plot', 'PKR 56.5 – 64 Lac', '2-Year Installment / Paid Transfer', 'Under Development'],
              ['10 Marla Plot', 'PKR 73.5 – 92 Lac', '2-Year Installment / Paid Transfer', 'Under Development'],
              ['1 Kanal Plot', 'PKR 1.60 – 2.00 Cr', 'Confirm Society Schedule at Desk', 'Under Development'],
            ],
          },
        ],
        sections: [
          {
            heading: 'Why Sports Arena Block Attracts Installment Buyers on Samundri Road',
            body: [
              'Unlike settled Samundri Road blocks (A–F, Glow Park, Executive) that trade strictly on lump-sum cash, Sports Arena Block offers buyers an active 2-year installment structure while earthwork and infrastructure progress around the sports complex.',
              'Property Bank (Office 11 AA Commercial, Main Commercial Market — established 2017) checks official payment receipts, remaining quarterly/monthly installments, and transfer fee structure before any client pays token money.',
            ],
          },
        ],
        faqs: [
          {
            q: 'Is Sports Arena Block ready for immediate house construction?',
            a: 'No — Sports Arena Block is currently under development with a 2-year installment plan. For immediate possession on Samundri Road, look at Blocks A–F, Glow Park, or Executive Block.',
          },
          {
            q: 'Are 7 Marla and 1 Kanal options available in Sports Arena Block?',
            a: 'Yes, Sports Arena includes 5 Marla, 7 Marla, 10 Marla, and 1 Kanal plot categories depending on inventory availability.',
          },
        ],
        mapLocation: 'Citi Housing Samundri Road Faisalabad',
        listingFilter: { block_name: 'Sports Arena' },
        relatedLinks: [
          { label: 'Samundri Road Plots Hub', href: '/samundri-road-plots/' },
          { label: 'Glow Park Block (Cash Possession)', href: '/samundri-road-glow-park-block/' },
          { label: 'Executive Block Samundri Rd', href: '/samundri-road-executive-block/' },
          { label: 'How to Buy Safely (7 Steps)', href: '/services/how-to-buy-plot-citi-housing/' },
        ],
      }}
    />
  );
}
