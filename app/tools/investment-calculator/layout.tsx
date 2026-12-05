import type { Metadata } from 'next';
import { buildRouteMetadata } from '@/lib/constants';

export const metadata: Metadata = buildRouteMetadata({
  pageTitle: 'Plot ROI Calculator | Property Bank Real Estate',
  description:
    'Calculate per-marla cost, holding appreciation, and annual rental yield for Citi Housing Faisalabad plots and houses before investing.',
  canonicalPath: '/tools/investment-calculator/',
  absoluteTitle: true,
});

export default function InvestmentCalcLayout({ children }: { children: React.ReactNode }) {
  return children;
}
