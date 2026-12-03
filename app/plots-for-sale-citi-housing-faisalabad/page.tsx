import type { Metadata } from 'next';
import PropertyListContent from '@/components/PropertyListContent';

export const metadata: Metadata = {
  title: 'Plots for Sale in Citi Housing Faisalabad — 5M, 10M & 1K',
  description:
    'Browse 5 Marla, 7 Marla, 10 Marla & 1 Kanal plots and files for sale in Citi Housing Samundri Road & Sargodha Road Faisalabad. Filter by block and budget.',
  alternates: { canonical: '/plots-for-sale-citi-housing-faisalabad/' },
};

export default function PlotsForSalePage() {
  return (
    <PropertyListContent
      title="Plots for Sale in Citi Housing Faisalabad"
      subtitle="Verified residential plots & booking files across Samundri Road, Phase 1 (Blocks A–G) & Phase 2 (AA–EE) — Property Bank."
      defaultPurpose="buy"
      defaultType="Plots"
    />
  );
}
