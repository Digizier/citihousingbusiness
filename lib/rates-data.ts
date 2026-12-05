/**
 * Canonical Rates, Utility Service Charges & Verified Society Facts
 * Single source of truth across Homepage, Block Rates, Guides, Categories & Calculators.
 * Verified with Client / Owner Asif Sadiq — Updated 5 Dec 2026.
 */

export const RATES_LAST_CHECKED = '5 Dec 2026';

export const OVERVIEW_SUMMARY_RATES = {
  marla5: 'PKR 42.5 – 85 Lac (depends on block & location)',
  marla10: 'PKR 73.5 Lac – 1.25 Cr (depends on block & location)',
  kanal1: 'PKR 1.60 – 3.00 Cr (depends on block & location)',
  phase2File5M: 'PKR 20 – 27 Lac (AA–EE Plot Files)',
  rent5M: 'PKR 65,000 – 95,000 / month',
  rent10M: 'PKR 1.15 – 1.55 Lac / month',
};

export interface BlockRateRow {
  sector: string;
  size5M: string;
  size10M: string;
  size1KOrNotes: string;
  paymentAndPossession: string;
}

export const HOMEPAGE_SECTOR_SNAPSHOT: {
  sector: string;
  m5: string;
  m10: string;
  k1: string;
  note: string;
}[] = [
  {
    sector: 'Samundri Rd — Glow Park (= B Block Ext) & Blocks A–F',
    m5: 'PKR 42.5 – 60 Lac',
    m10: 'PKR 73.5 Lac – 1.15 Cr',
    k1: 'PKR 1.60 – 2.50 Cr',
    note: 'On-Ground Possession • Cash Payment',
  },
  {
    sector: 'Samundri Rd — Executive Block',
    m5: 'PKR 55 – 85 Lac',
    m10: 'PKR 95 Lac – 1.25 Cr',
    k1: 'PKR 2.00 – 3.00 Cr',
    note: 'Possession Ready • Cash Payment',
  },
  {
    sector: 'Samundri Rd — Sports Arena Block',
    m5: 'PKR 42.5 – 52 Lac',
    m10: 'PKR 73.5 – 92 Lac',
    k1: 'PKR 1.60 – 2.00 Cr',
    note: 'Under Development • 2-Year Installment Plan',
  },
  {
    sector: 'Phase 1 Sargodha Rd (Blocks A–G)',
    m5: 'PKR 42.5 – 85 Lac',
    m10: 'PKR 73.5 Lac – 1.25 Cr',
    k1: 'PKR 1.60 – 3.00 Cr',
    note: 'Settled Resale • Cash Payment',
  },
  {
    sector: 'Phase 2 Sargodha Rd (Blocks AA–EE Files)',
    m5: 'PKR 20 – 27 Lac',
    m10: 'PKR 50 – 65 Lac',
    k1: 'PKR 85 – 95 Lac',
    note: 'Developing Files • Check Chak 4/JB Status',
  },
];

export const FULL_BLOCK_RATES_ROWS: string[][] = [
  [
    'Samundri Rd — Glow Park Block (B Block Extension)',
    'PKR 42.5 – 55 Lac',
    'PKR 73.5 – 95 Lac',
    '1K: PKR 1.60 – 2.10 Cr (On-Ground Possession • Cash)',
  ],
  [
    'Samundri Rd — Blocks A, B, C, D, E, F',
    'PKR 42.5 – 60 Lac',
    'PKR 75 Lac – 1.15 Cr',
    '1K: PKR 1.60 – 2.50 Cr (Possession Ready • Cash)',
  ],
  [
    'Samundri Rd — Executive Block',
    'PKR 55 – 85 Lac',
    'PKR 95 Lac – 1.25 Cr',
    '1K: PKR 2.00 – 3.00 Cr (Prime Developed • Cash)',
  ],
  [
    'Samundri Rd — Sports Arena Block',
    'PKR 42.5 – 52 Lac',
    'PKR 73.5 – 92 Lac',
    '7M: PKR 56.5–64 Lac | 1K: 1.60–2.00 Cr (Under Dev • 2-Yr Installment)',
  ],
  [
    'Phase 1 Sargodha Rd — Blocks A & B',
    'PKR 55 – 85 Lac',
    'PKR 95 Lac – 1.25 Cr',
    '1K: PKR 2.20 – 3.00 Cr (Prime Settled • Cash)',
  ],
  [
    'Phase 1 Sargodha Rd — Blocks C & D',
    'PKR 48 – 65 Lac',
    'PKR 80 – 98 Lac',
    '1K: PKR 1.75 – 2.30 Cr (Possession Ready • Cash)',
  ],
  [
    'Phase 1 Sargodha Rd — Blocks E, F & G',
    'PKR 42.5 – 50 Lac',
    'PKR 73.5 – 88 Lac',
    '1K: PKR 1.60 – 1.85 Cr (Possession Ready • Cash)',
  ],
  [
    'Phase 2 Sargodha Rd — Files AA, BB, CC',
    'PKR 24 – 27 Lac',
    'PKR 55 – 65 Lac',
    '1K File: PKR 85 – 95 Lac (Developing • Chak 4/JB)',
  ],
  [
    'Phase 2 Sargodha Rd — Files DD & EE',
    'PKR 20 – 24 Lac',
    'PKR 50 – 56 Lac',
    'Developing File Ledger — Confirm Before Token',
  ],
  [
    'Commercial — Main Commercial Market & Gold Mark',
    '4M: PKR 60 – 95 Lac',
    '5M Resale: PKR 1.10 – 1.80 Cr',
    '5M Main Blvd: PKR 1.80 – 2.50 Cr (Location Dependent)',
  ],
];

export const RENTAL_RATES_ROWS: string[][] = [
  ['5 Marla House — Samundri Road & Phase 1', 'PKR 65,000 – 95,000 / month', 'Family double-storey homes'],
  ['10 Marla House — Samundri Road & Phase 1', 'PKR 1.15 – 1.55 Lac / month', 'Modern built residences'],
  ['1 Kanal House — Prime Blocks', 'PKR 1.80 – 2.35 Lac / month', 'Full independent bungalow'],
  ['Residential Apartments (Available)', 'Confirm Unit Size on WhatsApp', 'Modern apartments with utility backup'],
];

export const MONTHLY_SERVICE_CHARGES_ROWS: string[][] = [
  ['5 Marla', 'PKR 1,000 / month', 'PKR 2,000 / month (Double on House)'],
  ['10 Marla', 'PKR 1,500 / month', 'PKR 3,000 / month (Double on House)'],
  ['1 Kanal', 'PKR 2,500 / month', 'PKR 5,000 / month (Double on House)'],
];

export const UTILITY_SUMMARY_LINE =
  'Society monthly utility charges: PKR 1,000 (5M), PKR 1,500 (10M), and PKR 2,500 (1K) for vacant plots, doubling to PKR 2,000 / 3,000 / 5,000 once a house is constructed.';

export const FDA_REGISTRY_ROWS: string[][] = [
  ['CITI Housing Scheme Chak No. 234/RB', 'Samundri Road, Faisalabad', '1,790 Kanal / 2,157 Plots', 'Approved (Map Attached)'],
  ['CITI Housing Scheme Chak No. 4&5/JB', 'Sargodha Road (Phase 1)', '2,385.75 Kanal / 2,182 Plots', 'Approved (Map Attached)'],
  ['Citi Housing Phase-II Chak No. 4/JB', 'Phase-II File Entry', 'Not Listed / 0 Approved Plots', 'Under Process (No Map Attached)'],
];

export const COMMERCIAL_RATES_ROWS: string[][] = [
  ['Main Commercial Market (Samundri Rd)', '4 Marla Commercial', 'PKR 60 – 95 Lac+', 'Showrooms, clinics, consultancy offices'],
  ['Gold Mark Commercial / Resale', '5 Marla Commercial', 'PKR 1.10 – 1.80 Cr', 'Retail franchises & multi-floor plazas'],
  ['Main Boulevard Frontage', '5 Marla Main Blvd', 'PKR 1.80 – 2.50 Cr', 'Flagship high-footfall commercial sites'],
];
