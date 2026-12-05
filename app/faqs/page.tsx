import type { Metadata } from 'next';
import Link from 'next/link';
import RequirementForm from '@/components/RequirementForm';
import { BUSINESS_IDENTITY, buildRouteMetadata } from '@/lib/constants';
import { RATES_LAST_CHECKED } from '@/lib/rates-data';
import { buildBreadcrumbJsonLd, buildFaqPageSchema } from '@/lib/seo-schema';

const PAGE_DESC =
  'Answers to 16 key buyer questions on Citi Housing Faisalabad plot rates, FDA chak status, Samundri vs Sargodha Road, service fees & transfers.';

export const metadata: Metadata = buildRouteMetadata({
  pageTitle: 'Citi Housing Faisalabad FAQs',
  description: PAGE_DESC,
  canonicalPath: '/faqs/',
});

const FAQS = [
  {
    q: 'How much is a 5 Marla plot in Citi Housing Faisalabad?',
    a: `As of ${RATES_LAST_CHECKED}, 5 Marla plot asking prices range from PKR 42.5–85 Lac on Samundri Road and Phase 1 Sargodha Road depending on block and plot location, while Phase 2 Sargodha Road (Blocks AA–EE) plot files range from PKR 20–27 Lac. Confirm live owner rates 24/7 on WhatsApp 0302 8658450.`,
  },
  {
    q: 'What are the 10 Marla and 1 Kanal plot prices in Citi Housing Faisalabad?',
    a: `Depending on block, street width, and frontage (${RATES_LAST_CHECKED}), 10 Marla plots ask PKR 73.5 Lac–1.25 Crore and 1 Kanal plots ask PKR 1.60–3.00 Crore across Samundri Road and Phase 1 Sargodha Road. Phase 2 AA–EE files ask PKR 50–65 Lac (10 Marla) and PKR 85–95 Lac (1 Kanal).`,
  },
  {
    q: 'Which Samundri Road blocks have immediate possession vs installment plans?',
    a: 'On Citi Housing Samundri Road, Blocks A, B, C, D, E, F, Executive Block, and Glow Park Block offer on-ground possession on cash payment. Sports Arena Block is currently under development with a 2-year installment timeline.',
  },
  {
    q: 'Are B Block Extension and Glow Park Block the same?',
    a: 'Yes. Per Property Bank’s on-ground Samundri Road desk, B Block Extension refers directly to Glow Park Block — offering developed cash-possession residential plots beside Glow Park.',
  },
  {
    q: 'Is Citi Housing Faisalabad FDA approved?',
    a: 'On the official fda.gov.pk private housing schemes registry, CITI Housing Scheme Chak 234/RB (Samundri Road, 2,157 plots) and Chak 4&5/JB (Sargodha Road Phase 1, 2,182 plots) are Approved, whereas Citi Housing Phase-II Chak 4/JB is listed as Under Process. Always verify your exact chak before paying.',
  },
  {
    q: 'What are the monthly society utility & maintenance service charges?',
    a: 'Monthly service charges on vacant plots are PKR 1,000/month (5 Marla), PKR 1,500/month (10 Marla), and PKR 2,500/month (1 Kanal). Once a home is constructed, monthly society charges double to PKR 2,000 (5 Marla), PKR 3,000 (10 Marla), and PKR 5,000 (1 Kanal).',
  },
  {
    q: 'What is the difference between Phase 1, Phase 2 Sargodha Road, and Samundri Road?',
    a: 'Phase 1 Sargodha Road (Blocks A–G, Chak 4&5/JB Approved) is the settled Sargodha Road sector. Samundri Road (Chak 234/RB Approved) includes Blocks A–F, Glow Park (= B Block Extension), Executive, and Sports Arena. Phase 2 Sargodha Road refers strictly to developing Blocks AA–EE files.',
  },
  {
    q: 'Are rental homes and apartments available in Citi Housing Faisalabad?',
    a: 'Yes — verified 5 Marla houses (PKR 65,000–95,000/month), 10 Marla houses (PKR 1.15–1.55 Lac/month), and modern residential apartments are available for rent as well as apartment purchase options.',
  },
  {
    q: 'How do I verify a Citi Housing plot file or allotment before paying token?',
    a: 'Visit our desk at Office 11 AA Commercial (Main Commercial Market, Samundri Road) with the allotment copy and seller CNIC. We verify the official society ledger balance, utility arrears, and No Demand Certificate (NDC) eligibility directly at the society transfer branch before token.',
  },
  {
    q: 'Where is Property Bank Real Estate office located and what are the office timings?',
    a: `${BUSINESS_IDENTITY.shortAddress}. Walk-in hours are Monday–Saturday, 11:00 AM – 7:00 PM (closed Sundays & 25 December). Phone & WhatsApp consultation on 0302 8658450 operates 24 hours a day.`,
  },
  {
    q: 'Who develops Citi Housing Faisalabad vs who owns Property Bank?',
    a: 'Citi Housing is developed by Citi Housing (Pvt) Ltd (citihousing.pk). Property Bank Real Estate (founded 2017, owned by Asif Sadiq) is an independent property consultancy specializing in Citi Housing Samundri Road & Sargodha Road.',
  },
  {
    q: 'How can overseas Pakistanis buy a plot safely from abroad?',
    a: 'Property Bank arranges live unedited WhatsApp video tours showing exact plot corners and neighboring streets, sends scanned society ledger/NDC records, and assists with Consulate-attested Special Power of Attorney (PoA) and crossed bank pay-orders.',
  },
  {
    q: 'How long does a Citi Housing biometric plot transfer take?',
    a: 'Once dues are cleared and NDC is applied for, biometric transfer schedules typically complete within a few working days depending on society office processing queues.',
  },
  {
    q: 'Which documents are needed on biometric transfer day?',
    a: 'Original allotment/transfer letter, approved NDC, valid CNICs of seller, buyer & next of kin, passport photos, and pay orders covering official transfer fees and government taxes.',
  },
  {
    q: 'Does Property Bank allow random public users to post listings on this site?',
    a: 'No — to prevent fake prices and duplicate broker ads, all inventory on citihousingbusiness.com is curated, verified, and updated strictly by Property Bank Real Estate.',
  },
  {
    q: 'How do I estimate construction cost or home financing for a Citi Housing plot?',
    a: 'Use our free Construction Cost Calculator, Investment ROI Calculator, Home Loan EMI Calculator, and Marla/Sq Ft Converter directly on citihousingbusiness.com, or call Asif Sadiq 24/7 at 0302 8658450.',
  },
];

export default function FaqsPage() {
  const breadcrumbSchema = buildBreadcrumbJsonLd([
    { name: 'Home', url: '/' },
    { name: 'FAQs', url: '/faqs/' },
  ]);
  const faqSchema = buildFaqPageSchema(FAQS);

  return (
    <div className="max-w-5xl mx-auto px-3 sm:px-6 py-8 space-y-6">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema).replace(/</g, '\\u003c') }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema).replace(/</g, '\\u003c') }}
      />

      <div className="bg-white border border-stoneCream-200 rounded-3xl p-5 sm:p-8 space-y-2">
        <h1 className="font-serif text-2xl sm:text-3xl font-bold text-emeraldDeep-950">
          Citi Housing Faisalabad — Frequently Asked Questions (2026)
        </h1>
        <p className="text-xs sm:text-sm text-slate-600">
          16 direct answers verified on {RATES_LAST_CHECKED} by Property Bank Real Estate (Since 2017 • 24/7 WhatsApp 0302 8658450).
        </p>
      </div>

      <div className="space-y-3">
        {FAQS.map((f, idx) => (
          <section key={f.q} className="bg-white border border-stoneCream-200 rounded-2xl p-5 space-y-1.5 shadow-sm">
            <h2 className="font-extrabold text-sm sm:text-base text-emeraldDeep-950">
              {idx + 1}. {f.q}
            </h2>
            <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">{f.a}</p>
          </section>
        ))}
      </div>

      <div className="flex flex-wrap gap-2 text-xs font-bold">
        <Link href="/citi-housing-faisalabad-block-rates/" prefetch={false} className="min-h-[44px] inline-flex items-center px-4 py-2 rounded-xl bg-white border border-stoneCream-200">
          2026 Block Rates
        </Link>
        <Link href="/samundri-road-plots/" prefetch={false} className="min-h-[44px] inline-flex items-center px-4 py-2 rounded-xl bg-white border border-stoneCream-200">
          Samundri Road Plots Hub
        </Link>
        <Link href="/services/file-check-transfer/" prefetch={false} className="min-h-[44px] inline-flex items-center px-4 py-2 rounded-xl bg-white border border-stoneCream-200">
          FDA &amp; File Verification
        </Link>
        <Link href="/plots-for-sale-citi-housing-faisalabad/" prefetch={false} className="min-h-[44px] inline-flex items-center px-4 py-2 rounded-xl bg-emeraldDeep-800 text-white">
          Browse Live Plots
        </Link>
      </div>

      <RequirementForm />
    </div>
  );
}
