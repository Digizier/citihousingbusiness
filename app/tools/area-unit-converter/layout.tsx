import type { Metadata } from 'next';
import { buildRouteMetadata } from '@/lib/constants';

export const metadata: Metadata = buildRouteMetadata({
  pageTitle: 'Marla to Sq Ft Converter | Property Bank Real Estate',
  description:
    'Convert Marla, Kanal, Sq. Ft, and Sq. Yards using 225 and 272.25 sq ft standards for Citi Housing Faisalabad plots and Punjab Fard records.',
  canonicalPath: '/tools/area-unit-converter/',
  absoluteTitle: true,
});

export default function AreaConverterLayout({ children }: { children: React.ReactNode }) {
  return children;
}
