import type { Metadata } from 'next';
import PropertyListContent from '@/components/PropertyListContent';

export const metadata: Metadata = {
  title: 'Flash Deals — Urgent Plots & Houses in Citi Housing',
  description:
    'Direct owner urgent sale plots and ready-to-move houses in Citi Housing Faisalabad. Updated live by Property Bank Real Estate (0302 8658450).',
  alternates: { canonical: '/flash-deals/' },
};

export default function FlashDealsPage() {
  return (
    <PropertyListContent
      title="Flash Deals & Urgent Owner Listings"
      subtitle="Time-sensitive direct-owner plots and houses selected by Property Bank on Samundri Road & Sargodha Road."
      defaultFlashOnly={true}
    />
  );
}
