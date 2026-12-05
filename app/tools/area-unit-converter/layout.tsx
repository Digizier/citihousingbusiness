import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: { absolute: 'Marla to Sq Ft Converter — Kanal, Marla, Sq Yd | Property Bank' },
  description:
    'Convert marla, kanal, square feet and square yards instantly. Free area unit converter for Citi Housing Faisalabad plots.',
  alternates: { canonical: '/tools/area-unit-converter/' },
};

export default function AreaConverterLayout({ children }: { children: React.ReactNode }) {
  return children;
}
