import type { Metadata } from 'next';
import SeoGuideShell from '@/components/SeoGuideShell';
import { getProperties } from '@/lib/db';
import { OVERVIEW_SUMMARY_RATES, RATES_LAST_CHECKED } from '@/lib/rates-data';

export const metadata: Metadata = {
  title: 'Citi Housing vs Wapda City vs FDA City Faisalabad 2026',
  description:
    'Side-by-side 2026 comparison of top housing societies in Faisalabad: Citi Housing, Wapda City, FDA City & Eden Valley — asking ranges, FDA notes & Property Bank view.',
  alternates: { canonical: '/best-housing-societies-faisalabad/' },
};

export default async function ComparisonPage() {
  const initialRes = await getProperties({ purpose: 'buy', limit: 4 });

  return (
    <SeoGuideShell
      initialListings={initialRes.data}
      config={{
        h1: 'Citi Housing vs Wapda City vs FDA City Faisalabad — Side-by-Side Comparison (2026)',
        breadcrumbName: 'Society Comparison',
        canonicalPath: '/best-housing-societies-faisalabad/',
        lastUpdated: RATES_LAST_CHECKED,
        disambiguation:
          `Note: Citi Housing ranges reflect Property Bank’s verified Samundri Road & Sargodha Road desk index (${RATES_LAST_CHECKED}); Wapda City, FDA City & Eden ranges summarize publicly listed Faisalabad Zameen / market asking advertisements checked ${RATES_LAST_CHECKED}.`,
        directAnswer:
          'Each housing society in Faisalabad serves a different buyer profile: Citi Housing combines gated infrastructure, parks, and high resale liquidity; Wapda City and Eden suit Canal-Road families; FDA City offers lower-budget government-planned plots. Compare verified location-dependent price bands below.',
        tables: [
          {
            title: `Faisalabad Housing Societies Side-by-Side Comparison (Checked ${RATES_LAST_CHECKED})`,
            subtitle: 'Source: Property Bank Faisalabad desk & public Faisalabad market listings — confirm exact block rates before booking.',
            headers: ['Society', 'Main Location', '5 Marla Asking', '10 Marla Asking', '1 Kanal / Best Fit'],
            rows: [
              ['Citi Housing (Samundri Rd & Phase 1)', 'Samundri Rd & Sargodha Rd', 'PKR 42.5 – 85 Lac', 'PKR 73.5L – 1.25 Cr', '1K: PKR 1.60–3.00 Cr • Gated lifestyle & high resale liquidity'],
              ['Wapda City Faisalabad (Public Market Ref)', 'Canal Expressway / Satiana Rd', 'PKR 60 – 75 Lac', 'PKR 1.15 – 1.55 Cr', 'Canal-side family settlement (public asking range)'],
              ['FDA City Faisalabad (Public Market Ref)', 'Sargodha Road (Chak 2/JB)', 'PKR 28 – 45 Lac', 'PKR 55 – 85 Lac', 'Govt-planned long-term budget entry (public asking range)'],
              ['Eden Valley / Executive (Public Market Ref)', 'East Canal Road', 'PKR 75 – 95 Lac', 'PKR 1.40 – 1.85 Cr', 'Central Canal proximity (public asking range)'],
            ],
          },
        ],
        sections: [
          {
            heading: 'Property Bank’s Practical View — Choosing the Right Sector',
            body: [
              `Across our Faisalabad consultancy practice (since 2017 at Office 11 AA Commercial, Samundri Road), Citi Housing remains strong for buyers seeking active security, commercial markets, and quick resale transfer — with 5 Marla ranging ${OVERVIEW_SUMMARY_RATES.marla5}, 10 Marla ${OVERVIEW_SUMMARY_RATES.marla10}, and 1 Kanal ${OVERVIEW_SUMMARY_RATES.kanal1}.`,
              'Within Citi Housing itself, choose Samundri Road Blocks A–F, Glow Park (B Block Extension), or Executive Block for immediate cash possession, Sports Arena Block for a 2-year installment plan, Phase 1 Sargodha Road for established living, or Phase 2 AA–EE files strictly for lower-budget long-term investment.',
            ],
          },
        ],
        faqs: [
          {
            q: 'Where are 1 Kanal residential plots priced highest in Citi Housing Faisalabad?',
            a: 'Prime corner and park-facing 1 Kanal plots in Phase 1 Sargodha Road (Blocks A–B) and Samundri Road Executive Block typically ask up to PKR 2.50–3.00 Crore depending on location.',
          },
          {
            q: 'Should I verify non-Citi Housing schemes separately before buying?',
            a: 'Yes. Always check current fda.gov.pk approval status, utility meter availability, and transfer rules for any housing scheme in Faisalabad prior to paying token money.',
          },
        ],
        listingFilter: { purpose: 'buy' },
        relatedLinks: [
          { label: 'All Block Rates Index 2026', href: '/citi-housing-faisalabad-block-rates/' },
          { label: 'Samundri Road Plots Hub', href: '/samundri-road-plots/' },
          { label: 'File Check & FDA Verification', href: '/services/file-check-transfer/' },
          { label: 'Property Investment Calculator', href: '/tools/investment-calculator/' },
        ],
      }}
    />
  );
}
