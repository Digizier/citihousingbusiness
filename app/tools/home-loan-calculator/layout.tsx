import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: { absolute: 'Home Loan Calculator — Citi Housing Faisalabad | Property Bank' },
  description:
    'Calculate monthly home loan installments for a house in Citi Housing Faisalabad — amount, down payment, tenure and markup.',
  alternates: { canonical: '/tools/home-loan-calculator/' },
};

export default function HomeLoanCalcLayout({ children }: { children: React.ReactNode }) {
  return children;
}
