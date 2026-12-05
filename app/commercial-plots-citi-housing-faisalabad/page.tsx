import type { Metadata } from 'next';
import PropertyListContent from '@/components/PropertyListContent';
import { getProperties, getCategories, getSubcategories, getSiteSettings, PAGE_SIZE } from '@/lib/db';
import { RATES_LAST_CHECKED } from '@/lib/rates-data';

export const metadata: Metadata = {
  title: 'Commercial Plots & Shops in Citi Housing Faisalabad',
  description:
    '4 Marla & 5 Marla commercial plots and retail shops in Citi Housing Samundri Road & Gold Mark Commercial Faisalabad. Confirm live rates on 0302 8658450.',
  alternates: { canonical: '/commercial-plots-citi-housing-faisalabad/' },
};

export default async function CommercialPlotsPage() {
  const [initialResult, initialCategories, initialSubcategories, initialSettings] = await Promise.all([
    getProperties({ purpose: 'buy', type: 'Commercial', page: 1, limit: PAGE_SIZE }),
    getCategories(),
    getSubcategories(),
    getSiteSettings(),
  ]);

  return (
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
        tableRows: [
          ['Main Commercial Market (Samundri Rd)', '4 Marla Commercial', 'PKR 60 – 95 Lac+', 'Showroom, clinic, office plaza'],
          ['Gold Mark Commercial / Resale', '5 Marla Commercial', 'PKR 1.10 – 1.80 Cr', 'Retail franchise & multi-floor plaza'],
          ['Main Boulevard Frontage', '5 Marla Main Blvd', 'PKR 1.80 – 2.50 Cr', 'Flagship commercial asset'],
        ],
      }}
    />
  );
}
