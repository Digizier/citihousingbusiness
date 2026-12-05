import type { Metadata } from 'next';
import SeoGuideShell from '@/components/SeoGuideShell';
import { getProperties } from '@/lib/db';
import { RATES_LAST_CHECKED } from '@/lib/rates-data';

export const metadata: Metadata = {
  title: 'Overseas Pakistani Property Desk — Citi Housing Faisalabad',
  description:
    'Buy plots, houses or investment apartments in Citi Housing Faisalabad from UK, UAE, USA or KSA with 24/7 WhatsApp video tours, PoA guidance & ledger checks.',
  alternates: { canonical: '/services/overseas-desk/' },
};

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
              'With 363+ Google reviews (4.5★) and a physical headquarters at Office 11 AA Commercial, Main Commercial Market, Citi Housing Samundri Road, Property Bank acts as your direct representative in Faisalabad.',
              'Whether investing in a cash-possession 5 Marla plot in Glow Park (B Block Extension), a 2-year installment plot in Sports Arena Block, a built 10 Marla rental house, or a modern apartment, contact 0302 8658450 anytime.',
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
            a: 'Walk-in office hours are Mon–Sat 11 AM–7 PM PKT (closed Sun & 25 Dec), while our phone and WhatsApp advisory desk operates 24/7 at +92 302 8658450.',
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
