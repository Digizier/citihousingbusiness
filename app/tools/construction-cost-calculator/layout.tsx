import type { Metadata } from 'next';
import { buildRouteMetadata } from '@/lib/constants';

export const metadata: Metadata = buildRouteMetadata({
  pageTitle: 'Construction Cost Tool | Property Bank Real Estate',
  description:
    'Calculate 2026 grey structure, A-grade turnkey, and luxury house building costs in Citi Housing Faisalabad for 5M, 7M, 10M & 1 Kanal plots.',
  canonicalPath: '/tools/construction-cost-calculator/',
  absoluteTitle: true,
});

export default function ConstructionCalcLayout({ children }: { children: React.ReactNode }) {
  return children;
}
