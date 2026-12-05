import { BUSINESS_IDENTITY } from './constants';
import type { Property, SiteSettings } from './types';

export function buildRealEstateAgentJsonLd() {
  const orgId = `${BUSINESS_IDENTITY.siteUrl}/#organization`;
  return {
    '@context': 'https://schema.org',
    '@type': 'RealEstateAgent',
    '@id': orgId,
    name: BUSINESS_IDENTITY.brandName,
    foundingDate: BUSINESS_IDENTITY.establishedYear,
    founder: {
      '@type': 'Person',
      name: BUSINESS_IDENTITY.owner,
      url: `${BUSINESS_IDENTITY.siteUrl}/about/#asif-sadiq`,
    },
    url: BUSINESS_IDENTITY.siteUrl,
    logo: `${BUSINESS_IDENTITY.siteUrl}/logo.png`,
    image: `${BUSINESS_IDENTITY.siteUrl}/images/banner-gate-v2.webp`,
    telephone: BUSINESS_IDENTITY.phoneTel,
    email: BUSINESS_IDENTITY.email,
    priceRange: 'PKR 42.5 Lac - 3.00 Cr',
    hasMap: BUSINESS_IDENTITY.googleMapsUrl,
    geo: {
      '@type': 'GeoCoordinates',
      latitude: 31.3474,
      longitude: 73.0631,
    },
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Office 11 AA Commercial, Main Commercial Market, Citi Housing Samundri Road',
      addressLocality: 'Faisalabad',
      addressRegion: 'Punjab',
      postalCode: '38000',
      addressCountry: 'PK',
    },
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
        opens: '11:00',
        closes: '19:00',
      },
    ],
    contactPoint: {
      '@type': 'ContactPoint',
      telephone: BUSINESS_IDENTITY.phoneTel,
      contactType: 'customer service',
      hoursAvailable: {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
        opens: '00:00',
        closes: '23:59',
      },
    },
    areaServed: [
      { '@type': 'City', name: 'Faisalabad' },
      { '@type': 'Place', name: 'Citi Housing Samundri Road Faisalabad' },
      { '@type': 'Place', name: 'Citi Housing Sargodha Road Phase 1 & Phase 2 Faisalabad' },
    ],
    sameAs: [BUSINESS_IDENTITY.facebookUrl, BUSINESS_IDENTITY.zameenUrl],
  };
}

export function buildWebsiteJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: 'Property Bank Real Estate — Citi Housing Faisalabad',
    url: BUSINESS_IDENTITY.siteUrl,
    potentialAction: {
      '@type': 'SearchAction',
      target: `${BUSINESS_IDENTITY.siteUrl}/plots-for-sale-citi-housing-faisalabad/?q={search_term_string}`,
      'query-input': 'required name=search_term_string',
    },
  };
}

export function buildBreadcrumbJsonLd(items: { name: string; url: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: item.url.startsWith('http') ? item.url : `${BUSINESS_IDENTITY.siteUrl}${item.url}`,
    })),
  };
}

function resolveMainEntityType(property: Property): 'House' | 'Apartment' | 'Accommodation' {
  const t = (property.type || '').toLowerCase();
  if (t.includes('flat') || t.includes('apart') || t.includes('penthouse')) return 'Apartment';
  if (t.includes('home') || t.includes('house') || t.includes('villa') || property.bedrooms > 0) return 'House';
  return 'Accommodation';
}

export function buildRealEstateListingJsonLd(property: Property, _settings?: SiteSettings | null) {
  const url = `${BUSINESS_IDENTITY.siteUrl}/property/${property.slug}/`;
  const rawImages = [
    ...(property.thumbnail_url ? [property.thumbnail_url] : []),
    ...(Array.isArray(property.images) ? property.images : []),
  ].filter(Boolean);
  const uniqueImages = Array.from(new Set(rawImages.length > 0 ? rawImages : ['/images/cat-plots.webp'])).map(
    (img) => (img.startsWith('http') ? img : `${BUSINESS_IDENTITY.siteUrl}${img}`)
  );
  const isRent = property.purpose === 'rent';
  const mainEntityType = resolveMainEntityType(property);
  const orgId = `${BUSINESS_IDENTITY.siteUrl}/#organization`;

  return {
    '@context': 'https://schema.org',
    '@type': 'RealEstateListing',
    name: property.title,
    description:
      property.description || `${property.area_size} ${property.area_unit} ${property.type} in ${property.location}`,
    url,
    image: uniqueImages,
    datePosted: property.created_at ? property.created_at.slice(0, 10) : '2026-12-03',
    mainEntity: {
      '@type': mainEntityType,
      name: property.title,
      url,
      image: uniqueImages,
      ...(property.bedrooms > 0 ? { numberOfRooms: property.bedrooms } : {}),
      ...(property.bathrooms > 0 ? { numberOfBathroomsTotal: property.bathrooms } : {}),
      floorSize: {
        '@type': 'QuantitativeValue',
        value: property.area_size,
        unitText: property.area_unit,
      },
      address: {
        '@type': 'PostalAddress',
        streetAddress: property.location,
        addressLocality: property.city || 'Faisalabad',
        addressRegion: 'Punjab',
        addressCountry: 'PK',
      },
    },
    offers: {
      '@type': 'Offer',
      price: property.price,
      priceCurrency: 'PKR',
      availability: property.is_active ? 'https://schema.org/InStock' : 'https://schema.org/OutOfStock',
      url,
      ...(isRent
        ? {
            priceSpecification: {
              '@type': 'UnitPriceSpecification',
              price: property.price,
              priceCurrency: 'PKR',
              unitCode: 'MON',
            },
          }
        : {}),
      seller: {
        '@id': orgId,
      },
    },
    contentLocation: {
      '@type': 'Place',
      name: property.location,
      address: {
        '@type': 'PostalAddress',
        streetAddress: property.location,
        addressLocality: property.city || 'Faisalabad',
        addressRegion: 'Punjab',
        addressCountry: 'PK',
      },
    },
  };
}

export const buildPropertyListingSchema = buildRealEstateListingJsonLd;

export function buildFaqPageSchema(faqs: { q: string; a: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.a,
      },
    })),
  };
}

export function buildCollectionPageSchema(opts: { name: string; description: string; url: string }) {
  const fullUrl = opts.url.startsWith('http') ? opts.url : `${BUSINESS_IDENTITY.siteUrl}${opts.url}`;
  return {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: opts.name,
    description: opts.description,
    url: fullUrl,
    isPartOf: {
      '@type': 'WebSite',
      name: `${BUSINESS_IDENTITY.brandName} — Citi Housing Faisalabad`,
      url: BUSINESS_IDENTITY.siteUrl,
    },
    publisher: {
      '@id': `${BUSINESS_IDENTITY.siteUrl}/#organization`,
    },
  };
}

export function buildGuideArticleSchema(opts: {
  title: string;
  description: string;
  url: string;
  dateModified?: string;
}) {
  const fullUrl = opts.url.startsWith('http') ? opts.url : `${BUSINESS_IDENTITY.siteUrl}${opts.url}`;
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: opts.title,
    description: opts.description,
    url: fullUrl,
    mainEntityOfPage: fullUrl,
    dateModified: opts.dateModified || '2026-12-05',
    author: {
      '@type': 'Person',
      name: BUSINESS_IDENTITY.owner,
      url: `${BUSINESS_IDENTITY.siteUrl}/about/#asif-sadiq`,
    },
    publisher: {
      '@id': `${BUSINESS_IDENTITY.siteUrl}/#organization`,
    },
  };
}
