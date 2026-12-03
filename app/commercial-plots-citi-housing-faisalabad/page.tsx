import type { Metadata } from 'next';
import PropertyListContent from '@/components/PropertyListContent';

export const metadata: Metadata = {
  title: 'Commercial Plots & Shops in Citi Housing Faisalabad',
  description:
    '4 Marla & 5 Marla commercial plots and retail shops in Citi Housing Samundri Road & Gold Mark Commercial Faisalabad. Confirm live rates on 0302 8658450.',
  alternates: { canonical: '/commercial-plots-citi-housing-faisalabad/' },
};

export default function CommercialPlotsPage() {
  return (
    <PropertyListContent
      title="Commercial Plots & Shops in Citi Housing Faisalabad"
      subtitle="Main Boulevard, Gold Mark & Samundri Road commercial plots and retail investment opportunities."
      defaultPurpose="buy"
      defaultType="Commercial"
    />
  );
}
