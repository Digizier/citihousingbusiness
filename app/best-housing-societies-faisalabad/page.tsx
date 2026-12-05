import type { Metadata } from 'next';
import SeoGuideShell from '@/components/SeoGuideShell';
import { getProperties } from '@/lib/db';
import { buildRouteMetadata } from '@/lib/constants';
import { OVERVIEW_SUMMARY_RATES, RATES_LAST_CHECKED } from '@/lib/rates-data';

const PAGE_DESC =
  '2026 comparison of Citi Housing, Wapda City, FDA City & Eden Valley Faisalabad: 5M, 10M & 1K rates, FDA status, resale liquidity & family fit.';

export const metadata: Metadata = buildRouteMetadata({
  pageTitle: 'Best Societies Faisalabad 2026',
  description: PAGE_DESC,
  canonicalPath: '/best-housing-societies-faisalabad/',
});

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
        disambiguation: `Note: Citi Housing ranges reflect Property Bank’s verified Samundri Road & Sargodha Road desk index (${RATES_LAST_CHECKED}); Wapda City, FDA City & Eden ranges summarize publicly listed Faisalabad market asking advertisements checked ${RATES_LAST_CHECKED}.`,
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
            heading: 'Property Bank’s Practical View — Location Corridors & Liquidity',
            body: [
              `Across our Faisalabad consultancy practice (since 2017 at Office 11 AA Commercial, Main Commercial Market, Samundri Road), Citi Housing remains a top choice for buyers prioritizing active gated security, underground power, illuminated parks, on-site schools, and fast resale transfer — with 5 Marla ranging ${OVERVIEW_SUMMARY_RATES.marla5}, 10 Marla ${OVERVIEW_SUMMARY_RATES.marla10}, and 1 Kanal ${OVERVIEW_SUMMARY_RATES.kanal1}.`,
              'By contrast, Wapda City and Eden Valley sit along the Canal Expressway / East Canal belt and carry higher minimum entry costs for 5 Marla and 10 Marla plots due to central canal proximity, while FDA City on Sargodha Road appeals to budget-focused buyers willing to hold longer while neighborhood occupancy matures.',
            ],
          },
          {
            heading: 'Matching Buyer Profiles Inside Citi Housing Faisalabad',
            body: [
              'Within Citi Housing itself, different sectors match distinct goals: choose Samundri Road Blocks A–F, Glow Park (B Block Extension), or Executive Block for immediate cash possession; Sports Arena Block for a 2-year installment schedule; Phase 1 Sargodha Road (Blocks A–G) for established motorway-access living; or Phase 2 AA–EE files strictly for lower-capital long-term investment.',
              'Families prioritizing rental income also benefit from strong tenant demand across 5 Marla (PKR 65,000–95,000/month) and 10 Marla (PKR 1.15–1.55 Lac/month) built homes.',
            ],
          },
          {
            heading: 'FDA & Transfer Safety Before Choosing Any Faisalabad Society',
            body: [
              'Regardless of which housing scheme you select in Faisalabad, never rely on verbal assurances about NOC status or utility meters. Always cross-check the exact Mouza/Chak entry on fda.gov.pk/schemes_private, inspect underground utility readiness, and verify transfer fees directly at the society branch.',
              'Want an honest rate check or physical tour inside Citi Housing Samundri Road or Sargodha Road? Message Asif Sadiq 24/7 on WhatsApp 0302 8658450.',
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
          {
            q: 'Which society offers faster resale liquidity for 5 Marla plots in Faisalabad?',
            a: 'Citi Housing (Samundri Road & Phase 1 Sargodha Road) maintains high daily transaction volume and broad 5 Marla pricing (PKR 42.5–85 Lac) compared to Canal-side societies.',
          },
          {
            q: 'Is Citi Housing cheaper than Wapda City and Eden Valley for 10 Marla?',
            a: 'On average yes — Citi Housing 10 Marla plots span PKR 73.5 Lac–1.25 Crore across developed blocks, whereas Canal-side Wapda City and Eden Valley public asking ranges often start higher.',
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
