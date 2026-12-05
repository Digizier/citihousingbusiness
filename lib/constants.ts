export const BUSINESS_IDENTITY = {
  brandName: 'Property Bank Real Estate',
  shortName: 'Property Bank',
  owner: 'Asif Sadiq',
  establishedYear: '2017',
  domain: 'citihousingbusiness.com',
  siteUrl: 'https://citihousingbusiness.com',
  phoneDisplay: '0302 8658450',
  phoneTel: '+923028658450',
  whatsappNumber: '923028658450',
  email: 'asifsadiq123@gmail.com',
  address: 'Office 11 AA Commercial, Main Commercial Market, Citi Housing Samundri Road, Faisalabad, 38000, Pakistan',
  shortAddress: '11 AA Commercial, Main Market, Citi Housing Samundri Road, Faisalabad',
  officeHours: 'Mon–Sat: 11:00 AM – 7:00 PM (Sun & 25 Dec Closed) • 24/7 WhatsApp Service',
  serviceHours: '24/7 Call & WhatsApp Desk (0302 8658450)',
  disclaimer:
    'Independent Property Consultancy – Specializing in Citi Housing Samundri Road, Faisalabad (Since 2017).',
  legalDisclaimer:
    'Property Bank Real Estate (Asif Sadiq) is an independent property consultancy (Est. 2017). Citi Housing is developed by Citi Housing (Pvt) Ltd (citihousing.pk). Prices shown are location-dependent asking ranges subject to owner confirmation — confirm live rates on WhatsApp 0302 8658450 before payment.',
  zameenUrl:
    'https://www.zameen.com/agents/Faisalabad/Property_Bank_And_Developer-204676/',
  facebookUrl: 'https://www.facebook.com/share/1ENorMXvuw/',
  googleMapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Property+Bank+Real+Estate+11+AA+Commercial+Main+Commercial+Market+Citi+Housing+Samundri+Road+Faisalabad',
  googleMapsEmbedUrl:
    'https://maps.google.com/maps?q=Citi%20Housing%20Samundri%20Road%20Faisalabad&t=&z=14&ie=UTF8&iwloc=&output=embed',
  googleReviewUrl:
    'https://www.google.com/search?q=Property+Bank+Real+Estate+Faisalabad+Citi+Housing+Samundri+Road',
  gbpRatingText: '4.5',
  gbpReviewCount: 363,
};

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
