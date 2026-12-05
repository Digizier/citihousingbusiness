import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: { absolute: 'Property Investment Calculator — Citi Housing ROI | Property Bank' },
  description:
    'Calculate ROI on Citi Housing Faisalabad plots — enter price, size and years to see projected value and gain. Free tool by Property Bank.',
  alternates: { canonical: '/tools/investment-calculator/' },
};

export default function InvestmentCalcLayout({ children }: { children: React.ReactNode }) {
  return children;
}
