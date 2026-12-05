import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: { absolute: 'Find a Plot in Citi Housing Faisalabad — PlotFinder | Property Bank' },
  description:
    'Search Citi Housing Faisalabad plots by block, size and budget — 5 Marla, 7 Marla, 10 Marla and 1 Kanal. Filter live listings with Property Bank.',
  alternates: { canonical: '/plotfinder/' },
};

export default function PlotFinderLayout({ children }: { children: React.ReactNode }) {
  return children;
}
