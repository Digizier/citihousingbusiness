import type { Metadata } from 'next';
import PropertyListContent from '@/components/PropertyListContent';
import { getProperties, getCategories, getSubcategories, getSiteSettings, PAGE_SIZE } from '@/lib/db';
import { buildRouteMetadata } from '@/lib/constants';
import { RATES_LAST_CHECKED, UTILITY_SUMMARY_LINE } from '@/lib/rates-data';
import { buildBreadcrumbJsonLd, buildCollectionPageSchema } from '@/lib/seo-schema';

const PAGE_DESC =
  'Browse verified 5 Marla, 7 Marla, 10 Marla & 1 Kanal residential plots and files across Citi Housing Samundri Road & Sargodha Road Faisalabad.';

export const metadata: Metadata = buildRouteMetadata({
  pageTitle: 'Plots for Sale in Citi Housing',
  description: PAGE_DESC,
  canonicalPath: '/plots-for-sale-citi-housing-faisalabad/',
});

export default async function PlotsForSalePage() {
  const [initialResult, initialCategories, initialSubcategories, initialSettings] = await Promise.all([
    getProperties({ purpose: 'buy', type: 'Plots', page: 1, limit: PAGE_SIZE }),
    getCategories(),
    getSubcategories(),
    getSiteSettings(),
  ]);

  const breadcrumbSchema = buildBreadcrumbJsonLd([
    { name: 'Home', url: '/' },
    { name: 'Plots for Sale', url: '/plots-for-sale-citi-housing-faisalabad/' },
  ]);
  const collectionSchema = buildCollectionPageSchema({
    name: 'Plots for Sale in Citi Housing Faisalabad',
    description: PAGE_DESC,
    url: '/plots-for-sale-citi-housing-faisalabad/',
  });

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema).replace(/</g, '\\u003c') }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionSchema).replace(/</g, '\\u003c') }}
      />
      <PropertyListContent
        title="Plots for Sale in Citi Housing Faisalabad"
        subtitle="Verified residential plots & booking files across Samundri Road (A–F, Glow Park, Sports Arena, Executive), Phase 1 (A–G) & Phase 2 (AA–EE)."
        defaultPurpose="buy"
        defaultType="Plots"
        initialResult={initialResult}
        initialCategories={initialCategories}
        initialSubcategories={initialSubcategories}
        initialSettings={initialSettings}
        seoContent={{
          heading: `How to Filter & Choose the Right Plot Category (Checked ${RATES_LAST_CHECKED})`,
          paragraphs: [
            'Use the filters above to shortlist active residential plots and plot files by plot size (5 Marla, 7 Marla, 10 Marla, 1 Kanal), sector road, and budget. Property Bank Real Estate (led by Asif Sadiq since 2017 at Office 11 AA Commercial, Main Commercial Market, Citi Housing Samundri Road) lists curated owner mandates with verified allotment and ledger eligibility.',
            'Possession buyers targeting immediate home construction focus on Samundri Road Blocks A–F, Glow Park Block (commonly known as B Block Extension), Executive Block, or settled Phase 1 Sargodha Road (Blocks A–G) — all operating on cash transfer. Installment buyers evaluate Sports Arena Block (under development on a 2-year installment timeline), while budget investors review Phase 2 Sargodha Road (Blocks AA–EE files) alongside Chak 4/JB FDA progress.',
            `Before paying token or biana, confirm society ledger clearance and NDC status directly at the transfer branch. ${UTILITY_SUMMARY_LINE} For block-by-block pricing bands, inspect our dedicated 2026 Block Rates Index or message WhatsApp 0302 8658450 (24/7).`,
          ],
          tableTitle: `Plot Inventory Types Compared (${RATES_LAST_CHECKED})`,
          tableHeaders: ['Plot Category', 'Sectors Included', 'Payment & Possession', 'Verification Focus'],
          tableRows: [
            ['Cash Possession Plots (5M, 10M, 1K)', 'Samundri A–F, Glow Park, Executive & Phase 1 A–G', 'Cash Transfer • Immediate Build', 'NDC, demarcation pegs & utility clearance'],
            ['2-Year Installment Plots (5M, 7M, 10M, 1K)', 'Sports Arena Block (Samundri Rd)', 'Installment / Paid Resale Transfer', 'Paid challan receipts & remaining dues'],
            ['Developing Plot Files (AA–EE)', 'Phase 2 Sargodha Road', 'File Transfer (Long-Term Entry)', 'Ledger balance & Chak 4/JB FDA status'],
          ],
          faqs: [
            {
              q: 'Which Samundri Road blocks offer immediate cash possession?',
              a: 'Blocks A, B, C, D, E, F, Executive Block, and Glow Park Block (also known as B Block Extension) offer on-ground possession on cash payment.',
            },
            {
              q: 'Which block offers 2-year installments on Samundri Road?',
              a: 'Sports Arena Block is under development and features 2-year installment options alongside cash transfer files.',
            },
            {
              q: 'Where can I compare full block-by-block plot rates in one table?',
              a: 'Visit our 2026 Block Rates Index (/citi-housing-faisalabad-block-rates/) for complete asking price ranges across Samundri Road, Phase 1, and Phase 2.',
            },
            {
              q: 'Is Glow Park Block the same as B Block Extension?',
              a: 'Yes — on Citi Housing Samundri Road, B Block Extension refers directly to Glow Park Block.',
            },
          ],
        }}
      />
    </>
  );
}
