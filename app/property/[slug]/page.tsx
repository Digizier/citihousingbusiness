import type { Metadata } from 'next';
import { getAllPropertySlugsBuildSafe, getPropertyBySlug, getSiteSettings } from '@/lib/db';
import { buildRealEstateListingJsonLd, buildBreadcrumbJsonLd } from '@/lib/seo-schema';
import type { Property } from '@/lib/types';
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

function trimAtWord(text: string, maxLen: number): string {
  const clean = text.replace(/\s+/g, ' ').trim();
  if (clean.length <= maxLen) return clean;
  const cut = clean.slice(0, maxLen + 1);
  const lastSpace = cut.lastIndexOf(' ');
  return (lastSpace > Math.floor(maxLen * 0.5) ? cut.slice(0, lastSpace) : clean.slice(0, maxLen)).trim();
}

function buildConcisePropertyTitle(prop: Property): string {
  const suffix = ' | Property Bank';
  const maxCore = 60 - suffix.length; // 44 chars max
  if (prop.title.length <= maxCore) {
    return `${prop.title}${suffix}`;
  }
  const blockPart = (prop.block_name || prop.society_phase || 'Citi Housing').replace(/\s*\([^)]*\)/g, '').trim();
  const typeWord =
    prop.purpose === 'rent'
      ? 'House for Rent'
      : prop.type === 'Homes'
        ? 'House'
        : prop.type === 'Flats'
          ? 'Apartment'
          : prop.type === 'Commercial'
            ? blockPart.toLowerCase().includes('commercial')
              ? 'Commercial'
              : 'Commercial Plot'
            : prop.title.toLowerCase().includes('file')
              ? 'Plot File'
              : 'Plot';
  const locLower = (prop.location || '').toLowerCase();
  const roadPart = locLower.includes('sargodha') ? 'Sargodha Rd' : locLower.includes('samundri') ? 'Samundri Rd' : 'Faisalabad';
  const candidate =
    prop.type === 'Flats' && prop.title.toLowerCase().includes('2-bed')
      ? `2-Bed Apartment Citi Housing Faisalabad`
      : `${prop.area_size} ${prop.area_unit} ${typeWord} ${blockPart} ${roadPart}`;
  return `${trimAtWord(candidate, maxCore)}${suffix}`;
}

function buildConcisePropertyDescription(prop: Property): string {
  const rentNote = prop.purpose === 'rent' ? ' / month rental.' : ' asking demand.';
  const cleanBody = (prop.description || '').replace(/\s+/g, ' ').trim();
  let combined = `${prop.area_size} ${prop.area_unit} ${prop.type} in ${prop.location}${rentNote} ${cleanBody}`.trim();
  if (combined.length < 135) {
    combined = `${combined} Verified by Property Bank Real Estate Faisalabad. Call 0302 8658450.`;
  }
  if (combined.length <= 158) return combined;
  return `${trimAtWord(combined, 155)}...`;
}

function getBreadcrumbHub(prop: Property): { name: string; url: string } {
  if (prop.purpose === 'rent') {
    return { name: 'Houses for Rent', url: '/houses-for-rent-citi-housing-faisalabad/' };
  }
  if (prop.type === 'Homes') {
    return { name: 'Houses for Sale', url: '/houses-for-sale-citi-housing-faisalabad/' };
  }
  if (prop.type === 'Commercial') {
    return { name: 'Commercial Plots', url: '/commercial-plots-citi-housing-faisalabad/' };
  }
  if (prop.type === 'Flats') {
    return { name: 'All Properties', url: '/properties/' };
  }
  return { name: 'Plots for Sale', url: '/plots-for-sale-citi-housing-faisalabad/' };
}

export async function generateStaticParams() {
  const dbSlugs = await getAllPropertySlugsBuildSafe(500, 2500);
  const all = Array.from(new Set([...SEED_SLUGS, ...dbSlugs]));
  return all.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const prop = await getPropertyBySlug(params.slug);
  if (!prop) {
    return {
      title: { absolute: 'Property Details | Property Bank Real Estate' },
      description:
        'View verified Citi Housing Faisalabad plot details, asking price, and society allotment status with Property Bank. Call 0302 8658450.',
    };
  }
  const absTitle = buildConcisePropertyTitle(prop);
  const desc = buildConcisePropertyDescription(prop);
  const canonicalUrl = `/property/${prop.slug}/`;
  const ogImg = prop.thumbnail_url || prop.images?.[0] || '/images/cat-plots.webp';

  return {
    title: { absolute: absTitle },
    description: desc,
    alternates: { canonical: canonicalUrl },
    openGraph: {
      type: 'website',
      url: canonicalUrl,
      title: absTitle,
      description: desc,
      images: [{ url: ogImg, alt: prop.title }],
    },
    twitter: {
      card: 'summary_large_image',
      title: absTitle,
      description: desc,
      images: [ogImg],
    },
  };
}

export default async function PropertySlugPage({ params }: { params: { slug: string } }) {
  const [prop, settings] = await Promise.all([
    getPropertyBySlug(params.slug),
    getSiteSettings(),
  ]);

  const listingJsonLd = prop ? buildRealEstateListingJsonLd(prop, settings) : null;
  const hub = prop ? getBreadcrumbHub(prop) : null;
  const breadcrumbJsonLd =
    prop && hub
      ? buildBreadcrumbJsonLd([
          { name: 'Home', url: '/' },
          { name: hub.name, url: hub.url },
          { name: prop.title, url: `/property/${prop.slug}/` },
        ])
      : null;

  return (
    <>
      {listingJsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(listingJsonLd).replace(/</g, '\\u003c'),
          }}
        />
      )}
      {breadcrumbJsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(breadcrumbJsonLd).replace(/</g, '\\u003c'),
          }}
        />
      )}
      <PropertyDetailClient
        slug={params.slug}
        initialProperty={prop}
        initialSettings={settings}
      />
    </>
  );
}
