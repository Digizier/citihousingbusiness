import type { Metadata } from 'next';
import SeoGuideShell from '@/components/SeoGuideShell';
import { getProperties } from '@/lib/db';
import { buildRouteMetadata } from '@/lib/constants';
import { RATES_LAST_CHECKED } from '@/lib/rates-data';

const PAGE_DESC =
  '7-step buyer guide for purchasing a plot or house in Citi Housing Faisalabad safely: sector choice, FDA check, NDC, biana & biometric transfer.';

export const metadata: Metadata = buildRouteMetadata({
  pageTitle: 'How to Buy Citi Housing Plot',
  description: PAGE_DESC,
  canonicalPath: '/services/how-to-buy-plot-citi-housing/',
});

export default async function HowToBuyPlotPage() {
  const initialRes = await getProperties({ purpose: 'buy', limit: 4 });

  return (
    <SeoGuideShell
      initialListings={initialRes.data}
      config={{
        h1: 'How to Buy a Plot in Citi Housing Faisalabad — 7 Verified Steps (2026)',
        breadcrumbName: 'How to Buy Guide',
        canonicalPath: '/services/how-to-buy-plot-citi-housing/',
        lastUpdated: RATES_LAST_CHECKED,
        directAnswer:
          'To buy a plot safely in Citi Housing Faisalabad: (1) select possession cash blocks vs Sports Arena 2-year installments vs AA–EE files, (2) verify the chak FDA status, (3) confirm allotment & ledger dues at the transfer branch, (4) check monthly service fees, (5) inspect the ground street, (6) execute a written biana, and (7) finalize biometric transfer with NDC.',
        tables: [
          {
            title: '7-Step Safe Buying Roadmap (Property Bank Faisalabad)',
            headers: ['Step', 'Action', 'Safety Verification Rule'],
            rows: [
              ['Step 1', 'Select Possession vs Installment vs File', 'Samundri A–F, Glow Park (= B Ext) & Exec / Phase 1 A–G = Cash Possession; Sports Arena = 2-Yr Plan; AA–EE = File'],
              ['Step 2', 'Check Block Location Rates', 'Confirm 5M (42.5–85L), 10M (73.5L–1.25Cr), or 1K (1.60–3.00Cr) based on plot frontage'],
              ['Step 3', 'Check FDA Chak Registry', 'Chak 234/RB & 4&5/JB = Approved; Phase-II Chak 4/JB = Under Process'],
              ['Step 4', 'Verify Ledger & Utility Dues', 'Confirm plot service charges (PKR 1,000/1,500/2,500 mo) & NDC clearance'],
              ['Step 5', 'Ground / Live Video Inspection', 'Verify street demarcation, corner/park orientation & neighboring build quality'],
              ['Step 6', 'Written Biana Agreement', 'Sign dated biana at Office 11 AA Commercial naming exact road, block & total deal price'],
              ['Step 7', 'Biometric Transfer & Allotment', 'Pay via bank pay-order directly against verified NDC & biometric transfer'],
            ],
          },
        ],
        sections: [
          {
            heading: 'Steps 1–3: Picking the Right Road, Price Band & FDA Chak',
            body: [
              'Start by matching your capital and timeline to the right Citi Housing zone. Families wanting immediate construction choose cash-possession sectors: Samundri Road Blocks A–F, Glow Park Block (= B Block Extension), Executive Block, or Phase 1 Sargodha Road (Blocks A–G), where 5 Marla plots typically range PKR 42.5–85 Lac, 10 Marla PKR 73.5 Lac–1.25 Crore, and 1 Kanal PKR 1.60–3.00 Crore.',
              'Buyers preferring staggered payments look at Sports Arena Block (2-year installment plan), while lower-budget long-term investors evaluate Phase 2 Sargodha Road (AA–EE files at PKR 20–27 Lac for 5 Marla) after reviewing its Chak 4/JB Under Process FDA listing.',
            ],
          },
          {
            heading: 'Steps 4–5: Society Ledger Audit & Physical Street Inspection',
            body: [
              'Never pay earnest money on verbal price quotes. Before signing a token receipt, confirm whether monthly society utility charges (PKR 1,000 / 1,500 / 2,500 per month on plots; double on constructed homes) and all development or surcharge balances are fully settled on the society office computer.',
              'Next, walk the physical street with our team — or request a continuous unedited WhatsApp video tour if buying from abroad — to verify plot pegs, road width, neighboring house construction, and park or commercial distance.',
            ],
          },
          {
            heading: 'Steps 6–7: Written Biana, Bank Pay-Orders & Biometric Transfer',
            body: [
              'Property Bank Real Estate (founded 2017 by Asif Sadiq) drafts clear written biana agreements at Office 11 AA Commercial, Main Commercial Market, Citi Housing Samundri Road, explicitly stating the road (Samundri vs Sargodha), block name, plot number, total agreed price, transfer fee responsibility, and NDC timeline.',
              'On transfer day, settle balances strictly through crossed bank cheques or pay-orders against an approved No Demand Certificate (NDC) and biometric verification at the society transfer branch. Connect anytime (Open 24 hours, Sunday–Saturday) at +92 302 8658450 or Citi Housing, Samundri Rd, A Faisalabad, 38000.',
            ],
          },
        ],
        faqs: [
          {
            q: 'How long does a Citi Housing plot transfer take?',
            a: 'Once dues are cleared and NDC is applied for, biometric transfer completes per the current society transfer office schedule. Property Bank confirms timelines and exact transfer fee challans in writing beforehand.',
          },
          {
            q: 'Should I pay token money in cash or through bank channels?',
            a: 'Always document token payments on a signed biana naming seller CNIC and exact plot details, and settle final transfer payments via bank pay-orders or crossed cheques.',
          },
          {
            q: 'What documents are required on biometric transfer day?',
            a: 'Original allotment/transfer letter, approved NDC, valid CNICs of buyer, seller, and next of kin, passport photos, and pay-orders for society transfer charges and taxes.',
          },
          {
            q: 'Can overseas buyers complete these 7 steps remotely?',
            a: 'Yes — through live WhatsApp street videos, scanned society ledger sheets, and Consulate-attested Special Power of Attorney coordination via our Overseas Desk.',
          },
        ],
        listingFilter: { purpose: 'buy' },
        relatedLinks: [
          { label: 'File Check & FDA Status', href: '/services/file-check-transfer/' },
          { label: 'All Block Rates Index 2026', href: '/citi-housing-faisalabad-block-rates/' },
          { label: 'Overseas Pakistani Desk', href: '/services/overseas-desk/' },
          { label: 'Interactive Plot Finder', href: '/plotfinder/' },
        ],
      }}
    />
  );
}
