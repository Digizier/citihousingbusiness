import { BUSINESS_IDENTITY } from './constants';
import type { Property, SiteSettings } from './types';

export function buildRealEstateAgentJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'RealEstateAgent',
    name: 'Property Bank Real Estate Faisalabad',
    foundingDate: BUSINESS_IDENTITY.establishedYear,
    founder: {
      '@type': 'Person',
      name: BUSINESS_IDENTITY.owner,
    },
    url: BUSINESS_IDENTITY.siteUrl,
    logo: `${BUSINESS_IDENTITY.siteUrl}/logo.png`,
    image: `${BUSINESS_IDENTITY.siteUrl}/images/banner-gate-v2.webp`,
    telephone: BUSINESS_IDENTITY.phoneTel,
    email: BUSINESS_IDENTITY.email,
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

export function buildRealEstateListingJsonLd(property: Property, settings?: SiteSettings | null) {
  const url = `${BUSINESS_IDENTITY.siteUrl}/property/${property.slug}/`;
  const img = property.thumbnail_url || property.images?.[0] || '/images/cat-plots.webp';
  const fullImg = img.startsWith('http') ? img : `${BUSINESS_IDENTITY.siteUrl}${img}`;
  const isRent = property.purpose === 'rent';

  return {
    '@context': 'https://schema.org',
    '@type': 'RealEstateListing',
    name: property.title,
    description: property.description || `${property.area_size} ${property.area_unit} ${property.type} in ${property.location}`,
    url,
    image: [fullImg],
    datePosted: property.created_at ? property.created_at.slice(0, 10) : '2026-12-03',
    ...(property.bedrooms > 0 ? { numberOfRooms: property.bedrooms } : {}),
    floorSize: {
      '@type': 'QuantitativeValue',
      value: property.area_size,
      unitText: property.area_unit,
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
        '@type': 'RealEstateAgent',
        name: settings?.site_name || BUSINESS_IDENTITY.brandName,
        telephone: settings?.phones || BUSINESS_IDENTITY.phoneTel,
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
