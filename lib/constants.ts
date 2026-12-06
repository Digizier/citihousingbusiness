export const BUSINESS_IDENTITY = {
  brandName: 'Property Bank Real Estate Faisalabad',
  shortName: 'Property Bank Real Estate',
  owner: 'Asif Sadiq',
  establishedYear: '2017',
  domain: 'citihousingbusiness.com',
  siteUrl: 'https://citihousingbusiness.com',
  gaMeasurementId: 'G-72NXRBWXN9',
  gtmContainerId: 'GTM-5RFZRL25',
  phoneDisplay: '+92 302 8658450',
  phoneTel: '+923028658450',
  whatsappNumber: '923028658450',
  email: 'asifsadiq123@gmail.com',
  address: 'Citi Housing, Samundri Rd, A Faisalabad, 38000, Pakistan',
  shortAddress: 'Citi Housing, Samundri Rd, A Faisalabad, 38000, Pakistan',
  plusCode: '83JH+RX Faisalabad, Pakistan',
  geo: {
    lat: 31.3321,
    lng: 73.0799,
  },
  officeHours: 'Open 24 hours (Sunday–Saturday)',
  serviceHours: 'Open 24 hours • Call & WhatsApp +92 302 8658450',
  disclaimer:
    'Independent Property Consultancy – Specializing in Citi Housing, Samundri Rd, Faisalabad (Since 2017).',
  legalDisclaimer:
    'Property Bank Real Estate Faisalabad (Asif Sadiq) is an independent property consultancy (Est. 2017). Citi Housing is developed by Citi Housing (Pvt) Ltd (citihousing.pk). Prices shown are location-dependent asking ranges subject to owner confirmation — confirm live rates on WhatsApp +92 302 8658450 before payment.',
  zameenUrl:
    'https://www.zameen.com/agents/Faisalabad/Property_Bank_And_Developer-204676/',
  facebookUrl: 'https://www.facebook.com/share/1ENorMXvuw/',
  googleMapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Property+Bank+Real+Estate+Faisalabad,+83JH%2BRX+Faisalabad,+Pakistan',
  googleMapsEmbedUrl:
    'https://maps.google.com/maps?q=Property+Bank+Real+Estate+Faisalabad,+Citi+Housing+Samundri+Rd+A+Faisalabad+38000&t=&z=16&ie=UTF8&iwloc=addr&output=embed',
  // Branded Google search fallback until verified Place ID / g.page/r review link is linked from GBP manager
  googleReviewUrl:
    'https://www.google.com/search?q=Property+Bank+Real+Estate+Faisalabad',
  gbpRatingText: '4.5',
  gbpReviewCount: 363,
  officialReferences: {
    fdaSchemesUrl: 'https://fda.gov.pk/schemes_private',
    developerUrl: 'https://citihousing.pk/',
    plraUrl: 'https://www.punjab-zameen.gov.pk/',
  },
};

export function buildRouteMetadata(opts: {
  pageTitle: string;
  description: string;
  canonicalPath: string;
  absoluteTitle?: boolean;
  noindex?: boolean;
}) {
  const fullTitle = opts.absoluteTitle
    ? opts.pageTitle
    : `${opts.pageTitle} | ${BUSINESS_IDENTITY.shortName}`;
  const canonicalUrl = `${BUSINESS_IDENTITY.siteUrl}${opts.canonicalPath}`;

  return {
    title: opts.absoluteTitle ? { absolute: opts.pageTitle } : opts.pageTitle,
    description: opts.description,
    alternates: { canonical: opts.canonicalPath },
    ...(opts.noindex
      ? {
          robots: {
            index: false,
            follow: true,
            googleBot: { index: false, follow: true },
          },
        }
      : {}),
    openGraph: {
      type: 'website' as const,
      locale: 'en_PK',
      url: canonicalUrl,
      siteName: BUSINESS_IDENTITY.brandName,
      title: fullTitle,
      description: opts.description,
      images: [
        {
          url: '/images/banner-gate-v2.webp',
          width: 1280,
          height: 480,
          alt: `${fullTitle} — Citi Housing Faisalabad`,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image' as const,
      title: fullTitle,
      description: opts.description,
      images: ['/images/banner-gate-v2.webp'],
    },
  };
}

export const CITI_PHASES = [
  'Samundri Road (Phase 2)',
  'Phase 1 (Sargodha Road)',
  'Phase 2 (Sargodha Road)',
  'Glow Park Block (B Block Ext, Samundri Rd)',
  'Sports Arena Block (Samundri Rd)',
  'Executive Block (Samundri Rd)',
] as const;

export const CITI_BLOCKS = [
  'A Block',
  'B Block',
  'C Block',
  'D Block',
  'E Block',
  'F Block',
  'G Block',
  'Glow Park Block',
  'B Block Extension',
  'Sports Arena Block',
  'Executive Block',
  'A Executive Block',
  'AA Block',
  'BB Block',
  'CC Block',
  'DD Block',
  'EE Block',
  'Gold Mark Commercial',
  'Main Commercial Market',
  'Main Boulevard',
] as const;

export const PAKISTAN_CITIES: string[] = [
  'Faisalabad',
  'Samundri Road (Faisalabad)',
  'Sargodha Road (Faisalabad)',
  'Gujranwala',
  'Sialkot',
  'Jhelum',
  'Multan',
  'Kharian',
  'Lahore',
  'Islamabad',
  'Rawalpindi',
];

export const PROPERTY_TYPES: string[] = [
  'Plots',
  'Homes',
  'Commercial',
  'Flats',
  'Residential Plot',
  'Plot File / Affidavit',
  'Designer Villa',
  'Commercial Shop',
  'Commercial Plaza',
  'Upper / Lower Portion',
];

export const AREA_UNITS: string[] = [
  'Marla',
  'Kanal',
  'Sq. Ft',
  'Sq. Yds',
  'Acre',
];

export const DEFAULT_AMENITIES: string[] = [
  'Sui Gas',
  'Underground Electricity',
  'Water Filtration',
  'Sewerage Ready',
  '24/7 Gated Security',
  'CCTV Surveillance',
  'Corner Plot',
  'Park Facing',
  'Main Boulevard',
  'Near Grand Mosque',
  'Near Glow Park',
  'Near Citi Grammar School',
  'Near Citi Medicare',
  'Possession Ready',
  'Clear Registry / Allotment',
];

export const HINGLISH_SYNONYMS: Record<string, string[]> = {
  makaan: ['house', 'home', 'villa', 'kothi', 'ghar'],
  ghar: ['house', 'home', 'villa', 'makaan'],
  kothi: ['house', 'villa', '1 kanal', '10 marla'],
  dukan: ['shop', 'commercial', 'plaza'],
  dukaan: ['shop', 'commercial', 'plaza'],
  zameen: ['plot', 'land', 'file'],
  raqba: ['plot', 'marla', 'kanal'],
  kiraya: ['rent', 'rental', 'portion'],
  kiraye: ['rent', 'rental', 'portion'],
  sasta: ['affordable', 'budget', 'file', '5 marla'],
  qiston: ['installment', 'payment plan', 'booking'],
  kist: ['installment', 'payment plan'],
  samundari: ['samundri'],
  samundri: ['samundari', 'glow park', 'sports arena', 'executive'],
  sargodha: ['phase 1', 'phase 2', 'aa', 'bb', 'cc'],
  file: ['affidavit', 'booking', 'phase 2', 'extension'],
  flat: ['apartment', 'penthouse', 'heights'],
  commercial: ['shop', 'plaza', 'gold mark', 'boulevard'],
};
