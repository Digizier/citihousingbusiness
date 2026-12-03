import { BUSINESS_IDENTITY } from './constants';

export function buildRealEstateAgentJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'RealEstateAgent',
    name: 'Property Bank Real Estate Faisalabad',
    url: BUSINESS_IDENTITY.siteUrl,
    logo: `${BUSINESS_IDENTITY.siteUrl}/logo.png`,
    image: `${BUSINESS_IDENTITY.siteUrl}/images/banner-1.webp`,
    telephone: BUSINESS_IDENTITY.phoneTel,
    email: BUSINESS_IDENTITY.email,
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Citi Housing, Samundri Rd',
      addressLocality: 'Faisalabad',
      addressRegion: 'Punjab',
      postalCode: '38000',
      addressCountry: 'PK',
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
