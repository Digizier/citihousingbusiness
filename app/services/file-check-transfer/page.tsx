import type { Metadata } from 'next';
import SeoGuideShell from '@/components/SeoGuideShell';

export const metadata: Metadata = {
  title: 'Citi Housing File Check, Transfer & FDA Approval Status 2026',
  description:
    'Verify Citi Housing Faisalabad plot files, allotment letters, transfer documents, and chak-wise FDA approval status (234/RB, 4&5/JB, 4/JB) with Property Bank.',
  alternates: { canonical: '/services/file-check-transfer/' },
};

export default function FileCheckTransferPage() {
  return (
    <SeoGuideShell
      config={{
        h1: 'Citi Housing Faisalabad File Check, Transfer Process & FDA Status (2026)',
        breadcrumbName: 'File Check & FDA Status',
        canonicalPath: '/services/file-check-transfer/',
        lastUpdated: '3 Dec 2026',
        disambiguation:
          'Note: Property Bank verifies allotment, membership, and society ledger records at the Citi Housing office as a brokerage service — always request written society NOC/approval references for legal certainty.',
        directAnswer:
          'On the live Faisalabad Development Authority (FDA) private schemes registry, CITI Housing Scheme Chak 234/RB (Samundri Road, 2,157 plots) and Chak 4&5/JB (Sargodha Road, 2,182 plots) are Approved, while Citi Housing Phase-II Chak 4/JB is listed as Under Process. Always verify your plot’s exact allotment, dues, and biometric transfer eligibility before paying.',
        tables: [
          {
            title: 'Live FDA Private Schemes Registry — Citi Housing Entries (Checked 3 Dec 2026)',
            headers: ['Scheme Entry on fda.gov.pk', 'Location / Road', 'Area / Plots', 'Official Status'],
            rows: [
              ['CITI Housing Scheme Chak No. 234/RB', 'Samundri Road, Faisalabad', '1,790 Kanal / 2,157 Plots', 'Approved (Map Attached)'],
              ['CITI Housing Scheme Chak No. 4&5/JB', 'Sargodha Road, Faisalabad', '2,385.75 Kanal / 2,182 Plots', 'Approved (Map Attached)'],
              ['Citi Housing Phase-II Chak No. 4/JB', 'Phase-II Entry', 'Blank / 0 Plots', 'Under Process (No Map Attached)'],
            ],
          },
          {
            title: '3-Step Plot & File Verification Checklist Before Token Payment',
            headers: ['Step', 'What Property Bank Verifies', 'Required Documents'],
            rows: [
              ['1. Ledger & Dues Check', 'Confirm zero overdue installments, development charges, or surcharge', 'Original Allotment / Intimation Letter + Plot No.'],
              ['2. Ownership & Biometric Match', 'Match seller CNIC against society membership database & NDC', 'Seller CNIC, Passport Photos, No Demand Certificate (NDC)'],
              ['3. Physical Demarcation', 'Confirm plot is on-ground (not under dispute or green-land) & road width matches map', 'Approved Block Map + Physical Site Visit'],
            ],
          },
        ],
        sections: [
          {
            heading: 'How Our Transfer Desk Protects Buyers',
            body: [
              'Never hand over a token or biana solely on photocopied papers. Property Bank accompanies buyers directly to the Citi Housing transfer office to obtain an official ledger printout and NDC before full payment.',
              'For overseas Pakistanis, we coordinate verified video verification, Power of Attorney (PoA) attestation guidance, and bank-to-bank pay-order schedules.',
            ],
          },
        ],
        faqs: [
          {
            q: 'Is Citi Housing Faisalabad 100% FDA approved?',
            a: 'No flat claim should be trusted without checking the specific chak. Chak 234/RB (Samundri Road) and Chak 4&5/JB (Phase 1 Sargodha Road) are Approved on the FDA registry, whereas Phase-II Chak 4/JB is listed as Under Process.',
          },
          {
            q: 'What documents are required for Citi Housing plot transfer?',
            a: 'You typically need original allotment/transfer file, No Demand Certificate (NDC), valid CNIC copies of buyer, seller and next-of-kin, passport photographs, and pay order for society transfer fee.',
          },
        ],
        listingFilter: { purpose: 'buy' },
        relatedLinks: [
          { label: 'How to Buy a Plot (7-Step Guide)', href: '/services/how-to-buy-plot-citi-housing/' },
          { label: 'Overseas Pakistani Desk', href: '/services/overseas-desk/' },
          { label: 'Society Master Plans & Maps', href: '/society-maps/' },
          { label: 'Land Records & Registry Guide', href: '/tools/land-records/' },
        ],
      }}
    />
  );
}
