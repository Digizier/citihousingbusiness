import type { Metadata } from 'next';
import SeoGuideShell from '@/components/SeoGuideShell';
import { getProperties } from '@/lib/db';
import { buildRouteMetadata } from '@/lib/constants';
import { RATES_LAST_CHECKED, UTILITY_SUMMARY_LINE } from '@/lib/rates-data';

const PAGE_DESC =
  'Buy plots, houses or apartments in Citi Housing Faisalabad from UK, UAE, USA or KSA with 24/7 WhatsApp video tours, PoA steps & ledger checks.';

export const metadata: Metadata = buildRouteMetadata({
  pageTitle: 'Overseas Pakistani Desk 2026',
  description: PAGE_DESC,
  canonicalPath: '/services/overseas-desk/',
});

export default async function OverseasDeskPage() {
  const initialRes = await getProperties({ purpose: 'buy', limit: 4 });

  return (
    <SeoGuideShell
      initialListings={initialRes.data}
      config={{
        h1: 'Buy Property in Citi Housing Faisalabad from Overseas — 24/7 UK, UAE & USA Desk',
        breadcrumbName: 'Overseas Desk',
        canonicalPath: '/services/overseas-desk/',
        lastUpdated: RATES_LAST_CHECKED,
        directAnswer:
          'Overseas Pakistanis in the UK, UAE, Saudi Arabia, Europe, and North America purchase verified plots, houses, and apartments in Citi Housing Faisalabad remotely via Property Bank (since 2017): we deliver 24/7 WhatsApp live unedited video tours, society office ledger scans, Embassy Power of Attorney (PoA) coordination, and direct bank pay-order settlement.',
        tables: [
          {
            title: 'Overseas Buying Protocol — Property Bank Faisalabad',
            headers: ['Stage', 'How Property Bank Handles It Remotely'],
            rows: [
              ['1. 24/7 Timezone WhatsApp Support', 'Reach Asif Sadiq anytime on +92 302 8658450 aligned with UK, UAE, or US timezones'],
              ['2. Unedited Street Video Walkthrough', 'Same-day live or continuous unedited video showing plot pegs, block signage & street access'],
              ['3. Official Society Ledger & NDC Scan', 'Printed society statement confirming zero hidden arrears before you transfer earnest money'],
              ['4. Power of Attorney / Direct Transfer', 'Step-by-step Embassy PoA checklist or biometric appointment scheduling for your Pakistan trip'],
              ['5. Transparent Bank-to-Bank Payment', 'Crossed cheques / pay orders made safely against verified transfer documentation'],
            ],
          },
        ],
        sections: [
          {
            heading: 'Trusted On-Ground Representation Since 2017',
            body: [
              'Buying property in Faisalabad while living in London, Dubai, Riyadh, Toronto, or New York carries two main fears: inaccurate asking prices and unverified allotment paperwork. With 363+ Google reviews (4.5★) and a permanent office inside Main Commercial Market at Office 11 AA Commercial, Citi Housing Samundri Road, Property Bank Real Estate serves as your accountable on-ground representative.',
              'Before recommending any unit — whether a cash-possession 5 Marla plot in Glow Park (B Block Extension), a 2-year installment plot in Sports Arena Block, a built 10 Marla family villa, or a modern lock-and-leave apartment — Asif Sadiq verifies physical street conditions and official society counter records.',
            ],
          },
          {
            heading: 'Live Unedited Video Inspections & Written Ledger Scans',
            body: [
              'Generic brochure photos never tell the full story of a street. For every shortlisted property, our Samundri Road team films a continuous, unedited WhatsApp video starting from the main block landmark right up to the exact plot pegs or front gate of the house.',
              'Once you shortlist a property, we share high-resolution scans of the society office ledger printout, No Demand Certificate (NDC) status, and seller CNIC verification before you remit token funds through official banking channels.',
            ],
          },
          {
            heading: 'Power of Attorney (PoA), Payment Safety & Rental Management',
            body: [
              `Overseas buyers can either schedule biometric transfer during a short visit to Pakistan or authorize a trusted blood relative via a Pakistan Consulate/Embassy-attested Special Power of Attorney (subject to society verification rules). ${UTILITY_SUMMARY_LINE}`,
              'After transfer, families seeking passive income can also use our rental desk to place verified family tenants in 5 Marla (PKR 65,000–95,000/month) or 10 Marla (PKR 1.15–1.55 Lac/month) houses. Message +92 302 8658450 anytime.',
            ],
          },
        ],
        faqs: [
          {
            q: 'Can I complete a Citi Housing plot purchase without flying to Pakistan?',
            a: 'Yes — through a Pakistani Consulate or Embassy-attested Special Power of Attorney in favor of your trusted blood relative or representative, subject to society verification rules.',
          },
          {
            q: 'What hours can overseas buyers call Property Bank?',
            a: 'Property Bank Real Estate Faisalabad operates Open 24 hours (Sunday through Saturday) on phone and WhatsApp at +92 302 8658450 so overseas families in the UK, UAE, Saudi Arabia, Europe, and North America can coordinate in their own time zone.',
          },
          {
            q: 'How do overseas buyers pay safely without handing cash to individuals?',
            a: 'Payments are structured through bank-to-bank transfers, Roshan Digital / local banking channels, and crossed bank pay-orders issued against verified NDC transfer documents.',
          },
          {
            q: 'Can Property Bank manage renting out my newly built Citi Housing house?',
            a: 'Yes — our desk screens family tenants, prepares formal 11-month lease agreements with security deposits, and assists with tenant verification.',
          },
        ],
        listingFilter: { purpose: 'buy' },
        relatedLinks: [
          { label: 'File Check & FDA Status', href: '/services/file-check-transfer/' },
          { label: 'How to Buy a Plot (7 Steps)', href: '/services/how-to-buy-plot-citi-housing/' },
          { label: 'Property Investment Calculator', href: '/tools/investment-calculator/' },
          { label: 'Contact Samundri Road Office', href: '/contact/' },
        ],
      }}
    />
  );
}
