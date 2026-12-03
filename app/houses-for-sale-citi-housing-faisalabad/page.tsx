import type { Metadata } from 'next';
import PropertyListContent from '@/components/PropertyListContent';

export const metadata: Metadata = {
  title: 'House for Sale in Citi Housing Faisalabad — 5M, 10M & 1K',
  description:
    'Curated 5 Marla, 10 Marla & 1 Kanal designer houses and villas for sale in Citi Housing Samundri Road and Sargodha Road Faisalabad. Call 0302 8658450.',
  alternates: { canonical: '/houses-for-sale-citi-housing-faisalabad/' },
};

export default function HousesForSalePage() {
  return (
    <PropertyListContent
      title="Houses & Villas for Sale in Citi Housing Faisalabad"
      subtitle="Ready-to-move 5 Marla, 10 Marla & 1 Kanal double-storey homes with registry and possession verification."
      defaultPurpose="buy"
      defaultType="Homes"
    />
  );
}
