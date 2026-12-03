import type { Metadata } from 'next';
import SeoGuideShell from '@/components/SeoGuideShell';

export const metadata: Metadata = {
  title: 'Overseas Pakistani Property Desk — Citi Housing Faisalabad',
  description:
    'Buy or sell plots and houses in Citi Housing Faisalabad from UK, UAE, USA or Saudi Arabia with live video tours, Power of Attorney guidance & ledger checks.',
  alternates: { canonical: '/services/overseas-desk/' },
};

export default function OverseasDeskPage() {
  return (
    <SeoGuideShell
      config={{
        h1: 'Buy Property in Citi Housing Faisalabad from Overseas — UK, UAE & USA Desk',
        breadcrumbName: 'Overseas Desk',
        canonicalPath: '/services/overseas-desk/',
        lastUpdated: '3 Dec 2026',
        directAnswer:
          'Overseas Pakistanis in the UK, UAE, USA, and Saudi Arabia can buy verified plots or houses in Citi Housing Faisalabad safely through Property Bank: we provide live WhatsApp video walkthroughs of the exact street, official society ledger verification, Power of Attorney (PoA) transfer guidance, and transparent bank pay-order handling.',
        tables: [
          {
            title: 'Overseas Buying Protocol — Property Bank Faisalabad',
            headers: ['Stage', 'How Property Bank Handles It Remotely'],
            rows: [
              ['1. Live Video Tour', 'Same-day unedited WhatsApp video showing plot number, corner pegs & neighboring homes'],
              ['2. Paperwork Scan', 'Clear scan of allotment, NDC & society ledger printout sent before token'],
              ['3. Power of Attorney / Direct Visit', 'Guidance on embassy-attested PoA or scheduling biometric transfer on your Pakistan visit'],
              ['4. Secure Payment', 'Payments made directly via crossed bank cheque / pay order in seller or society name'],
            ],
          },
        ],
        sections: [
          {
            heading: 'Why Overseas Clients Trust Property Bank on Samundri Road',
            body: [
              'With 363+ Google reviews (4.5★) and a physical office right inside Citi Housing Samundri Road, Property Bank acts as your eyes and ears on the ground in Faisalabad.',
              'Whether you want a 5 Marla plot in Glow Park for investment or a 10 Marla house for family living and rental yield, message Asif Sadiq directly on WhatsApp 0302 8658450.',
            ],
          },
        ],
        faqs: [
          {
            q: 'Can I transfer a Citi Housing plot without visiting Pakistan?',
            a: 'Yes, you can authorize a trusted blood relative or representative through a Pakistani Consulate/Embassy-attested Special Power of Attorney, subject to Citi Housing society transfer desk verification rules.',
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
