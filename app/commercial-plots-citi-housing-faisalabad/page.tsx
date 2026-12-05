import type { Metadata } from 'next';
import PropertyListContent from '@/components/PropertyListContent';
import { getProperties, getCategories, getSubcategories, getSiteSettings, PAGE_SIZE } from '@/lib/db';
import { buildRouteMetadata } from '@/lib/constants';
import { COMMERCIAL_RATES_ROWS, RATES_LAST_CHECKED } from '@/lib/rates-data';
import { buildBreadcrumbJsonLd, buildCollectionPageSchema } from '@/lib/seo-schema';

const PAGE_DESC =
  'Explore 4 Marla & 5 Marla commercial plots and retail shops in Citi Housing Main Commercial Market, Gold Mark & Boulevard Belts Faisalabad.';

export const metadata: Metadata = buildRouteMetadata({
  pageTitle: 'Commercial Plots in Citi Housing',
  description: PAGE_DESC,
  canonicalPath: '/commercial-plots-citi-housing-faisalabad/',
});

export default async function CommercialPlotsPage() {
  const [initialResult, initialCategories, initialSubcategories, initialSettings] = await Promise.all([
    getProperties({ purpose: 'buy', type: 'Commercial', page: 1, limit: PAGE_SIZE }),
    getCategories(),
    getSubcategories(),
    getSiteSettings(),
  ]);

  const breadcrumbSchema = buildBreadcrumbJsonLd([
    { name: 'Home', url: '/' },
    { name: 'Commercial Plots', url: '/commercial-plots-citi-housing-faisalabad/' },
  ]);
  const collectionSchema = buildCollectionPageSchema({
    name: 'Commercial Plots & Shops in Citi Housing Faisalabad',
    description: PAGE_DESC,
    url: '/commercial-plots-citi-housing-faisalabad/',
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
        title="Commercial Plots & Shops in Citi Housing Faisalabad"
        subtitle="Main Commercial Market, Gold Mark & Boulevard commercial plots and retail investment opportunities."
        defaultPurpose="buy"
        defaultType="Commercial"
        initialResult={initialResult}
        initialCategories={initialCategories}
        initialSubcategories={initialSubcategories}
        initialSettings={initialSettings}
        seoContent={{
          heading: `Commercial Real Estate in Citi Housing Faisalabad (${RATES_LAST_CHECKED})`,
          paragraphs: [
            'Commercial real estate inside Citi Housing Faisalabad centers on Main Commercial Market (Samundri Road — where Property Bank is located at Office 11 AA Commercial) as well as Gold Mark Commercial and Main Boulevard belts on Sargodha Road. High daily footfall from banks, pharmacies, restaurants, grocery outlets, and residential traffic sustains steady shop rental demand.',
            'Depending on size (4 Marla vs 5 Marla), corner orientation, and road frontage, commercial asking prices span from PKR 60–95 Lac for select 4 Marla commercial sites up to PKR 1.10–2.50 Crore+ on Main Boulevard commercial rows.',
            'Before investing in any plaza floor, retail shop, or vacant commercial plot, contact Asif Sadiq (24/7 WhatsApp 0302 8658450) to review society ledger clearance, approved commercial floor-area rules (FAR), and historical rental yields.',
          ],
          tableTitle: 'Commercial Asking Reference Ranges (Confirm Live Owner Demand)',
          tableHeaders: ['Commercial Belt', 'Size', 'Asking Range Reference', 'Use Case'],
          tableRows: COMMERCIAL_RATES_ROWS,
          faqs: [
            {
              q: 'What commercial plot sizes trade in Citi Housing Faisalabad?',
              a: 'Primary commercial inventory consists of 4 Marla and 5 Marla commercial plots, alongside constructed retail shops and corporate plaza floors.',
            },
            {
              q: 'Why do commercial plot prices vary between PKR 60 Lac and 2.50 Cr?',
              a: 'Front-facing Main Boulevard and Gold Mark corners command higher rates due to visibility and footfall compared to inner market streets.',
            },
          ],
        }}
      />
    </>
  );
}
