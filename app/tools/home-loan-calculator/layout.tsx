import type { Metadata } from 'next';
import { buildRouteMetadata } from '@/lib/constants';

export const metadata: Metadata = buildRouteMetadata({
  pageTitle: 'Home Loan EMI Calculator | Property Bank Real Estate',
  description:
    'Estimate down payment, principal, and monthly installment for 5 Marla, 10 Marla & 1 Kanal homes in Citi Housing Faisalabad before applying.',
  canonicalPath: '/tools/home-loan-calculator/',
  absoluteTitle: true,
});

export default function HomeLoanCalcLayout({ children }: { children: React.ReactNode }) {
  return children;
}
