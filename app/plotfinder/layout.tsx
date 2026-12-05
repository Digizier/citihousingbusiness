import type { Metadata } from 'next';
import { buildRouteMetadata } from '@/lib/constants';

export const metadata: Metadata = buildRouteMetadata({
  pageTitle: 'PlotFinder Citi Housing | Property Bank Real Estate',
  description:
    'Filter Citi Housing Faisalabad plots by block, phase, and size across Samundri Road and Sargodha Road. Live desk support on 0302 8658450.',
  canonicalPath: '/plotfinder/',
  absoluteTitle: true,
});

export default function PlotFinderLayout({ children }: { children: React.ReactNode }) {
  return children;
}
