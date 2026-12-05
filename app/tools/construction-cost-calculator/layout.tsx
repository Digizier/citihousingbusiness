import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: { absolute: 'Construction Cost Calculator — Citi Housing | Property Bank' },
  description:
    'Estimate house construction cost in Citi Housing Faisalabad by marla, storeys and finish grade. Compare grey structure, standard, and luxury rates.',
  alternates: { canonical: '/tools/construction-cost-calculator/' },
};

export default function ConstructionCalcLayout({ children }: { children: React.ReactNode }) {
  return children;
}
