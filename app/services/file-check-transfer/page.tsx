import type { Metadata } from 'next';
import SeoGuideShell from '@/components/SeoGuideShell';
import { getProperties } from '@/lib/db';
import { buildRouteMetadata } from '@/lib/constants';
import { FDA_REGISTRY_ROWS, MONTHLY_SERVICE_CHARGES_ROWS, RATES_LAST_CHECKED } from '@/lib/rates-data';

const PAGE_DESC =
  'Verify Citi Housing Faisalabad plot files, allotment letters, NDC transfers & official fda.gov.pk status (234/RB, 4&5/JB, 4/JB) with Property Bank.';

export const metadata: Metadata = buildRouteMetadata({
  pageTitle: 'File Check & FDA Status 2026',
  description: PAGE_DESC,
  canonicalPath: '/services/file-check-transfer/',
});

export default async function FileCheckTransferPage() {
  const initialRes = await getProperties({ purpose: 'buy', limit: 4 });

  return (
    <SeoGuideShell
      initialListings={initialRes.data}
      config={{
        h1: 'Citi Housing Faisalabad File Check, Transfer Process & FDA Status (2026)',
        breadcrumbName: 'File Check & FDA Status',
        canonicalPath: '/services/file-check-transfer/',
        lastUpdated: RATES_LAST_CHECKED,
        disambiguation: `Table Check Date: ${RATES_LAST_CHECKED} (cross-checked against official fda.gov.pk private housing schemes registry). This review date tracks when the registry table was checked — each Chak’s individual Approval status appears separately below.`,
        directAnswer:
          'On the live Faisalabad Development Authority (FDA) private schemes registry, CITI Housing Scheme Chak 234/RB (Samundri Road, 2,157 plots) and Chak 4&5/JB (Phase 1 Sargodha Road, 2,182 plots) are Approved, whereas Citi Housing Phase-II Chak 4/JB is listed as Under Process. Property Bank (0302 8658450) checks plot allotments, NDC clearance, and society ledgers before token.',
        tables: [
          {
            title: `Official FDA Private Schemes Registry — Citi Housing Entries (fda.gov.pk checked ${RATES_LAST_CHECKED})`,
            subtitle: 'Important: "Under Process" in row 3 means buyers must inspect written NOC/map references directly before investing.',
            headers: ['Scheme Entry on fda.gov.pk', 'Location / Road', 'Area / Plots Listed on FDA', 'Official FDA Status'],
            rows: FDA_REGISTRY_ROWS,
          },
          {
            title: 'Monthly Society Utility / Maintenance Charges Reference (Asif Sadiq Desk)',
            headers: ['Plot Size', 'Monthly Charge (Plot)', 'Monthly Charge (Constructed Home — Double)'],
            rows: MONTHLY_SERVICE_CHARGES_ROWS,
          },
          {
            title: '3-Step Verification Protocol & Consultation Fee Note',
            headers: ['Step', 'What Property Bank Verifies', 'Required Paperwork & Service Charge Note'],
            rows: [
              ['1. Ledger & Dues Check', 'Confirm zero overdue installments, development dues, or utility billing arrears', 'Allotment / File Copy + Plot No. (Confirm consultation charges on 0302 8658450)'],
              ['2. CNIC & Biometric NDC Match', 'Match seller CNIC against society membership database & obtain No Demand Certificate', 'Seller CNIC, NDC, Society Transfer Fee Pay Order (Direct to Society)'],
              ['3. Physical Site & Utility Verification', 'Confirm plot demarcation, street width & active infrastructure before final payment', 'Physical Walkthrough / Live Overseas Video + Biana Agreement'],
            ],
          },
        ],
        sections: [
          {
            heading: 'Protect Your Capital at Office 11 AA Commercial Before Paying Token',
            body: [
              'Property Bank Real Estate (led by Asif Sadiq since 2017 at Office 11 AA Commercial, Main Commercial Market, Citi Housing Samundri Road) never relies on photocopied allotment slips or screenshots alone. Fake or disputed files almost always surface when a buyer skips an in-person transfer counter verification before paying biana.',
              'Before any token cheque changes hands, we take the plot or file reference straight to the Citi Housing transfer branch to pull a fresh computer ledger printout confirming paid installment challans, zero hidden surcharge penalties, cleared monthly maintenance bills, and valid seller membership.',
            ],
          },
          {
            heading: 'Understanding Chak-Wise FDA Approval on fda.gov.pk',
            body: [
              'Many advertisements generalize Citi Housing as "100% FDA Approved", which creates confusion for Phase 2 Sargodha Road buyers. On the official fda.gov.pk/schemes_private registry, schemes are evaluated per Mauza/Chak: CITI Housing Scheme Chak No. 234/RB (Samundri Road — 1,790 Kanal / 2,157 plots) and Chak No. 4&5/JB (Sargodha Road Phase 1 — 2,385.75 Kanal / 2,182 plots) are Approved with maps attached.',
              'Meanwhile, "Citi Housing Phase-II Chak No. 4/JB" appears separately as Under Process (0 Approved Plots / No Map Attached). Checking which Chak governs your plot ensures full regulatory clarity before committing capital.',
            ],
          },
          {
            heading: 'Transparent Transfer Fees, NDC & Agency Consultation Terms',
            body: [
              'Official transfer fees, No Demand Certificate (NDC) processing charges, and applicable tax/stamp duties are fixed directly by Citi Housing management and government authorities per plot Marla category — buyers pay official society challans directly via bank pay-orders.',
              'Property Bank quotes agency consultation and file-verification charges transparently upfront on WhatsApp (0302 8658450, 24/7) before initiating verification, whether you are walking into Office 11 AA Commercial locally or buying remotely from overseas.',
            ],
          },
        ],
        faqs: [
          {
            q: 'Is Citi Housing Faisalabad 100% FDA approved?',
            a: 'Always verify by specific Chak number. On fda.gov.pk, Chak 234/RB (Samundri Road) and Chak 4&5/JB (Sargodha Road Phase 1) appear as Approved, while Phase-II Chak 4/JB appears as Under Process.',
          },
          {
            q: 'How much are the verification & society transfer charges?',
            a: 'Society official transfer and NDC charges depend on plot marla size and block category per official society schedule. Agency consultation charges are confirmed upfront on WhatsApp 0302 8658450 (24/7).',
          },
          {
            q: 'What documents must a seller provide before biana?',
            a: 'Original allotment/transfer letter, valid seller CNIC, latest paid installment/maintenance receipts, and willingness to apply jointly for NDC at the transfer branch.',
          },
          {
            q: 'Can Property Bank check a file for me even if I found the seller elsewhere?',
            a: 'Yes — contact Asif Sadiq at +92 302 8658450 (Open 24 hours, Sunday–Saturday) or at Citi Housing, Samundri Rd, A Faisalabad, 38000, Pakistan to request independent ledger and site verification.',
          },
        ],
        listingFilter: { purpose: 'buy' },
        relatedLinks: [
          { label: 'How to Buy a Plot (7 Steps)', href: '/services/how-to-buy-plot-citi-housing/' },
          { label: 'Overseas Pakistani Desk', href: '/services/overseas-desk/' },
          { label: 'Society Location & Maps', href: '/society-maps/' },
          { label: 'PLRA Land Records Guide', href: '/tools/land-records/' },
        ],
      }}
    />
  );
}
