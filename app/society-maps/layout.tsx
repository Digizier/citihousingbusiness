import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: { absolute: 'Citi Housing Faisalabad Maps — Phase 1 & 2 Master Plan | Property Bank' },
  description:
    'Explore Citi Housing Faisalabad Phase 1 (Sargodha Road) and Samundri Road sector locations, block layout overview & map requests. Call Property Bank 0302 8658450.',
  alternates: { canonical: '/society-maps/' },
};

export default function SocietyMapsLayout({ children }: { children: React.ReactNode }) {
  return children;
}
