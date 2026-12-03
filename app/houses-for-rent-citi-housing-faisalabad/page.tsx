import type { Metadata } from 'next';
import PropertyListContent from '@/components/PropertyListContent';

export const metadata: Metadata = {
  title: 'House for Rent in Citi Housing Faisalabad — 5M & 10M',
  description:
    'Verified 5 Marla & 10 Marla family houses, portions, and apartments for rent in Citi Housing Samundri Road and Sargodha Road Faisalabad.',
  alternates: { canonical: '/houses-for-rent-citi-housing-faisalabad/' },
};

export default function HousesForRentPage() {
  return (
    <PropertyListContent
      title="Houses & Portions for Rent in Citi Housing Faisalabad"
      subtitle="Verified residential rentals in Samundri Road & Phase 1 Sargodha Road with clean lease agreements."
      defaultPurpose="rent"
    />
  );
}
