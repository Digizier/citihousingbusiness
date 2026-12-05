import type { Metadata } from 'next';
import PropertyListContent from '@/components/PropertyListContent';
import { getProperties, getCategories, getSubcategories, getSiteSettings, PAGE_SIZE } from '@/lib/db';

export const metadata: Metadata = {
  title: 'All Properties in Citi Housing Faisalabad',
  description:
    'Search all plots, houses, commercial shops, apartments, and rentals in Citi Housing Faisalabad listed by Property Bank Real Estate.',
  alternates: { canonical: '/plots-for-sale-citi-housing-faisalabad/' },
};

export default async function AllPropertiesPage() {
  const [initialResult, initialCategories, initialSubcategories, initialSettings] = await Promise.all([
    getProperties({ page: 1, limit: PAGE_SIZE }),
    getCategories(),
    getSubcategories(),
    getSiteSettings(),
  ]);

  return (
    <PropertyListContent
      title="All Citi Housing Faisalabad Properties"
      subtitle="Complete catalog of verified plots, houses, commercial shops, apartments, and rentals."
      initialResult={initialResult}
      initialCategories={initialCategories}
      initialSubcategories={initialSubcategories}
      initialSettings={initialSettings}
    />
  );
}
