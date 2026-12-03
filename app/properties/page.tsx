import type { Metadata } from 'next';
import PropertyListContent from '@/components/PropertyListContent';

export const metadata: Metadata = {
  title: 'All Properties in Citi Housing Faisalabad',
  description:
    'Search all plots, houses, commercial shops, apartments, and rentals in Citi Housing Faisalabad listed by Property Bank Real Estate.',
  alternates: { canonical: '/plots-for-sale-citi-housing-faisalabad/' },
};

export default function AllPropertiesPage() {
  return (
    <PropertyListContent
      title="All Citi Housing Faisalabad Properties"
      subtitle="Complete live catalog of plots, houses, commercial shops, and rental homes."
    />
  );
}
