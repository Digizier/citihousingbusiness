import type { Metadata } from 'next';
import { getAllPropertySlugsBuildSafe, getPropertyBySlug } from '@/lib/db';
import PropertyDetailClient from '@/components/PropertyDetailClient';

const SEED_SLUGS = [
  '5-marla-plot-glow-park-block-citi-housing-samundri-road',
  '5-marla-plot-sports-arena-block-citi-housing-samundri-road',
  '10-marla-house-for-sale-citi-housing-samundri-road-block-a',
  '5-marla-house-citi-housing-phase-1-sargodha-road-block-c',
  '10-marla-executive-block-plot-citi-housing-samundri-road',
  '5-marla-file-phase-2-sargodha-road-block-bb-citi-housing',
  '1-kanal-park-facing-plot-phase-1-sargodha-road-block-a',
  '4-marla-commercial-plot-samundri-road-citi-housing-faisalabad',
  '5-marla-house-for-rent-citi-housing-samundri-road',
  '2-bed-apartment-citi-housing-faisalabad',
];

export async function generateStaticParams() {
  const dbSlugs = await getAllPropertySlugsBuildSafe(1400);
  const all = Array.from(new Set([...SEED_SLUGS, ...dbSlugs]));
  return all.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const prop = await getPropertyBySlug(params.slug);
  if (!prop) {
    return {
      title: 'Property Details — Property Bank Real Estate',
      description: 'View plot details, asking price, and allotment verification in Citi Housing Faisalabad.',
    };
  }
  return {
    title: prop.title,
    description: `${prop.area_size} ${prop.area_unit} ${prop.type} in ${prop.location}. ${prop.description?.slice(0, 120)}`,
    alternates: { canonical: `/property/${prop.slug}/` },
    openGraph: {
      title: prop.title,
      description: `${prop.area_size} ${prop.area_unit} in ${prop.location}`,
      images: prop.thumbnail_url ? [prop.thumbnail_url] : ['/images/cat-plots.webp'],
    },
  };
}

export default function PropertySlugPage({ params }: { params: { slug: string } }) {
  return <PropertyDetailClient slug={params.slug} />;
}
