import type { Metadata } from 'next';
import PropertyListContent from '@/components/PropertyListContent';
import { getProperties, getCategories, getSubcategories, getSiteSettings, PAGE_SIZE } from '@/lib/db';
import { RENTAL_RATES_ROWS, MONTHLY_SERVICE_CHARGES_ROWS, RATES_LAST_CHECKED } from '@/lib/rates-data';

export const metadata: Metadata = {
  title: 'Houses for Rent in Citi Housing Faisalabad — 5M & 10M',
  description:
    'Verified 5 Marla & 10 Marla family houses, portions, and apartments for rent in Citi Housing Samundri Road and Sargodha Road Faisalabad.',
  alternates: { canonical: '/houses-for-rent-citi-housing-faisalabad/' },
};

export default async function HousesForRentPage() {
  const [initialResult, initialCategories, initialSubcategories, initialSettings] = await Promise.all([
    getProperties({ purpose: 'rent', page: 1, limit: PAGE_SIZE }),
    getCategories(),
    getSubcategories(),
    getSiteSettings(),
  ]);

  return (
    <PropertyListContent
      title="Houses & Apartments for Rent in Citi Housing Faisalabad"
      subtitle="Verified 5 Marla, 10 Marla family rental homes and modern apartments across Samundri Road & Phase 1 Sargodha Road."
      defaultPurpose="rent"
      initialResult={initialResult}
      initialCategories={initialCategories}
      initialSubcategories={initialSubcategories}
      initialSettings={initialSettings}
      seoContent={{
        heading: `Rental Homes & Apartments in Citi Housing Faisalabad (${RATES_LAST_CHECKED})`,
        paragraphs: [
          'Families relocating to Faisalabad prioritize Citi Housing for its 24/7 gated security, underground power supply, clean parks, Citi Grammar School, and peaceful family lanes. Property Bank Real Estate offers verified 5 Marla houses, 10 Marla houses, and modern residential apartments for rent across Samundri Road and Sargodha Road.',
          'Typical monthly rents sit around PKR 65,000–95,000 per month for a 5 Marla house and PKR 1.15–1.55 Lac per month for a 10 Marla double-storey home, with apartments available depending on unit size and furnishing. Standard society utility maintenance charges on rented homes apply (PKR 2,000/month on 5 Marla homes; PKR 3,000/month on 10 Marla homes).',
          'All rental leases arranged through Office 11 AA Commercial include landlord ownership verification, clear advance/security deposit documentation, and police/society tenant registration guidance. Call or WhatsApp Asif Sadiq 24/7 at 0302 8658450 for same-day rental viewings.',
        ],
        tableTitle: `Verified Monthly Rental Ranges (${RATES_LAST_CHECKED})`,
        tableHeaders: ['Property Type', 'Monthly Rent Range', 'Notes'],
        tableRows: [...RENTAL_RATES_ROWS, ...MONTHLY_SERVICE_CHARGES_ROWS.slice(0, 2).map((m) => [`Society Maintenance — ${m[0]} Home`, m[2], 'Monthly utility billing'])],
        faqs: [
          {
            q: 'Are 5 Marla, 10 Marla houses and apartments all available for rent?',
            a: 'Yes, rental inventory spans 5 Marla and 10 Marla residential houses as well as modern apartments.',
          },
          {
            q: 'What is the typical security deposit for a Citi Housing house rent?',
            a: 'Most owners request 2 months refundable security deposit plus 1 month advance rent with a standard 11-month renewable lease agreement.',
          },
        ],
      }}
    />
  );
}
