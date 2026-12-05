import type { Metadata } from 'next';
import { buildRouteMetadata } from '@/lib/constants';

export const metadata: Metadata = buildRouteMetadata({
  pageTitle: 'Citi Housing Maps 2026 | Property Bank Real Estate',
  description:
    'Explore Citi Housing Faisalabad sector locations on Samundri Road & Sargodha Road with GPS pins and WhatsApp block map scans on 0302 8658450.',
  canonicalPath: '/society-maps/',
  absoluteTitle: true,
});

export default function SocietyMapsLayout({ children }: { children: React.ReactNode }) {
  return children;
}
