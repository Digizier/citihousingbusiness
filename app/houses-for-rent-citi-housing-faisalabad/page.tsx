import type { Metadata } from 'next';
import PropertyListContent from '@/components/PropertyListContent';
import { getProperties, getCategories, getSubcategories, getSiteSettings, PAGE_SIZE } from '@/lib/db';
import { buildRouteMetadata } from '@/lib/constants';
import { RENTAL_RATES_ROWS, RATES_LAST_CHECKED, UTILITY_SUMMARY_LINE } from '@/lib/rates-data';
import { buildBreadcrumbJsonLd, buildCollectionPageSchema } from '@/lib/seo-schema';

const PAGE_DESC =
  'Find 5 Marla & 10 Marla rental houses and inquire for family homes or apartments in Citi Housing Samundri Road & Sargodha Road, Faisalabad.';

export const metadata: Metadata = buildRouteMetadata({
  pageTitle: 'Houses for Rent in Citi Housing',
  description: PAGE_DESC,
  canonicalPath: '/houses-for-rent-citi-housing-faisalabad/',
});

export default async function HousesForRentPage() {
  const [initialResult, initialCategories, initialSubcategories, initialSettings] = await Promise.all([
    getProperties({ purpose: 'rent', page: 1, limit: PAGE_SIZE }),
    getCategories(),
    getSubcategories(),
    getSiteSettings(),
  ]);

  const breadcrumbSchema = buildBreadcrumbJsonLd([
    { name: 'Home', url: '/' },
    { name: 'Houses for Rent', url: '/houses-for-rent-citi-housing-faisalabad/' },
  ]);
  const collectionSchema = buildCollectionPageSchema({
    name: 'Houses & Apartments for Rent in Citi Housing Faisalabad',
    description: PAGE_DESC,
    url: '/houses-for-rent-citi-housing-faisalabad/',
  });

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema).replace(/</g, '\\u003c') }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionSchema).replace(/</g, '\\u003c') }}
      />
      <PropertyListContent
        title="Houses & Apartments for Rent in Citi Housing Faisalabad"
        subtitle="Browse active 5 Marla rental homes or message our Samundri Road desk (0302 8658450) for off-market 10 Marla houses and apartment leases."
        defaultPurpose="rent"
        initialResult={initialResult}
        initialCategories={initialCategories}
        initialSubcategories={initialSubcategories}
        initialSettings={initialSettings}
        seoContent={{
          heading: `Rental Homes & Inquiry Desk in Citi Housing Faisalabad (${RATES_LAST_CHECKED})`,
          paragraphs: [
            'Families relocating to Faisalabad prioritize Citi Housing for its 24/7 gated security, underground power supply, clean parks, Citi Grammar School, and peaceful family lanes. Active online rental cards rotate fast because good family homes lease out within days — when only select houses appear online, message Property Bank on WhatsApp 0302 8658450 for same-day off-market 5 Marla, 10 Marla, and apartment rental options.',
            `Typical monthly rents sit around PKR 65,000–95,000 per month for a 5 Marla house and PKR 1.15–1.55 Lac per month for a 10 Marla double-storey home, with residential apartments quoted by unit size and furnishing. ${UTILITY_SUMMARY_LINE}`,
            'All rental leases arranged through Office 11 AA Commercial include landlord ownership verification, clear advance/security deposit documentation, and police/society tenant registration guidance.',
          ],
          tableTitle: `Verified Monthly Rental Benchmarks (${RATES_LAST_CHECKED})`,
          tableHeaders: ['Property Type', 'Monthly Rent Range', 'Notes'],
          tableRows: RENTAL_RATES_ROWS,
          faqs: [
            {
              q: 'How can I get 10 Marla house or apartment rentals if only 5 Marla is shown online?',
              a: 'Rental inventory turns over rapidly; message our 24/7 WhatsApp desk at 0302 8658450 or submit a Rental Alert below for immediate off-market 10 Marla houses and apartments.',
            },
            {
              q: 'What is the typical security deposit for a Citi Housing house rent?',
              a: 'Most owners request 2 months refundable security deposit plus 1 month advance rent with a standard 11-month renewable lease agreement.',
            },
          ],
        }}
      />
    </>
  );
}
