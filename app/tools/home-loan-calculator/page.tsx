'use client';

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import { Landmark } from 'lucide-react';
import { formatPKRPrice } from '@/lib/utils';
import { buildBreadcrumbJsonLd, buildFaqPageSchema } from '@/lib/seo-schema';

const FAQS = [
  {
    q: 'Can I finance a house in Citi Housing Faisalabad through Pakistani banks?',
    a: 'Yes, constructed residential houses with cleared allotment/registry, approved completion plans, and FDA-approved sector status (Chak 234/RB Samundri Road and Chak 4&5/JB Phase 1 Sargodha Road) are typically eligible for Islamic Musharakah and conventional home loans, subject to bank valuation.',
  },
  {
    q: 'Do banks finance vacant plots or Phase 2 AA–EE files?',
    a: 'Most Pakistani commercial and Islamic banks focus housing finance on ready constructed homes or purchase-plus-construction packages rather than unapproved or developing plot files. Confirm exact product rules with your bank branch before signing a biana.',
  },
  {
    q: 'How much down payment is usually required for a Faisalabad home loan?',
    a: 'Banks commonly require 20% to 35% equity/down payment upfront, alongside processing fees, stamp duty, property valuation charges, and Takaful/insurance.',
  },
  {
    q: 'Should my biana agreement mention bank financing timelines?',
    a: 'Yes. Bank legal scrutiny, valuation, and pay-order issuance often take 3–6 weeks, so Property Bank recommends specifying realistic transfer dates in your written biana at Office 11 AA Commercial.',
  },
];

export default function HomeLoanCalculatorPage() {
  const [price, setPrice] = useState(16500000);
  const [downPct, setDownPct] = useState(30);
  const [years, setYears] = useState(10);
  const [ratePct, setRatePct] = useState(14);

  const calc = useMemo(() => {
    const down = (price * downPct) / 100;
    const principal = Math.max(0, price - down);
    const r = ratePct / 100 / 12;
    const n = years * 12;
    const emi = r > 0 ? Math.round((principal * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1)) : Math.round(principal / n);
    return { down, principal, emi };
  }, [price, downPct, years, ratePct]);

  const breadcrumbSchema = buildBreadcrumbJsonLd([
    { name: 'Home', url: '/' },
    { name: 'Home Loan Calculator', url: '/tools/home-loan-calculator/' },
  ]);
  const faqSchema = buildFaqPageSchema(FAQS);

  return (
    <div className="max-w-4xl mx-auto px-3 sm:px-6 py-8 space-y-6">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema).replace(/</g, '\\u003c') }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema).replace(/</g, '\\u003c') }}
      />

      <div className="bg-white border border-stoneCream-200 rounded-3xl p-5 sm:p-8 space-y-2">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emeraldDeep-50 text-emeraldDeep-800 text-xs font-bold">
          <Landmark className="w-3.5 h-3.5 text-brassGold-600" />
          <span>Islamic &amp; Conventional Home Finance</span>
        </span>
        <h1 className="font-serif text-2xl sm:text-3xl font-bold text-emeraldDeep-950">
          Home Loan &amp; Monthly Installment Calculator
        </h1>
        <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
          Estimate your bank down payment, financed principal, and monthly installment before purchasing a constructed 5 Marla, 10 Marla, or 1 Kanal house in Citi Housing Faisalabad. Confirm bank-approved valuation reports and current KIBOR/Musharakah markup schedules directly with your branch.
        </p>
      </div>

      <div className="bg-white border border-stoneCream-200 rounded-3xl p-5 sm:p-6 grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
        <div className="space-y-3">
          <div>
            <label htmlFor="loan-price" className="block text-xs font-bold mb-1">Property Value (PKR)</label>
            <input id="loan-price" name="loanPrice" type="number" step={100000} value={price} onChange={(e) => setPrice(Number(e.target.value))} className="w-full min-h-[44px] rounded-xl bg-stoneCream-50 border border-stoneCream-200 px-3.5 py-2.5 text-sm font-bold" />
          </div>
          <div className="grid grid-cols-3 gap-2">
            <div>
              <label htmlFor="loan-down" className="block text-xs font-bold mb-1">Down %</label>
              <input id="loan-down" name="loanDownPct" type="number" min={10} max={80} value={downPct} onChange={(e) => setDownPct(Number(e.target.value))} className="w-full min-h-[44px] rounded-xl bg-stoneCream-50 border border-stoneCream-200 px-3 py-2 text-sm font-bold" />
            </div>
            <div>
              <label htmlFor="loan-years" className="block text-xs font-bold mb-1">Tenure (Yr)</label>
              <input id="loan-years" name="loanYears" type="number" min={1} max={25} value={years} onChange={(e) => setYears(Number(e.target.value))} className="w-full min-h-[44px] rounded-xl bg-stoneCream-50 border border-stoneCream-200 px-3 py-2 text-sm font-bold" />
            </div>
            <div>
              <label htmlFor="loan-rate" className="block text-xs font-bold mb-1">Rate %</label>
              <input id="loan-rate" name="loanRatePct" type="number" step={0.5} min={1} max={35} value={ratePct} onChange={(e) => setRatePct(Number(e.target.value))} className="w-full min-h-[44px] rounded-xl bg-stoneCream-50 border border-stoneCream-200 px-3 py-2 text-sm font-bold" />
            </div>
          </div>
        </div>
        <div className="bg-emeraldDeep-900 text-white rounded-2xl p-6 space-y-3">
          <div className="text-xs font-bold text-brassGold-300 uppercase">Estimated Monthly Installment</div>
          <div className="text-3xl font-extrabold">PKR {calc.emi.toLocaleString()}</div>
          <div className="text-xs text-stoneCream-200/80 space-y-1">
            <div>Down Payment: <strong>PKR {formatPKRPrice(calc.down)}</strong></div>
            <div>Financed Amount: <strong>PKR {formatPKRPrice(calc.principal)}</strong></div>
          </div>
          <p className="text-[11px] text-stoneCream-200/75 leading-relaxed pt-1">
            Illustrative EMI estimate only — does not include bank processing fees, property valuation charges, or monthly society utility dues.
          </p>
          <div className="pt-1">
            <Link href="/houses-for-sale-citi-housing-faisalabad/" prefetch={false} className="inline-block text-xs font-bold text-brassGold-300 hover:underline">
              Browse Ready Houses in Citi Housing →
            </Link>
          </div>
        </div>
      </div>

      {/* Financing Guidance & Sample Scenarios */}
      <section className="bg-white border border-stoneCream-200 rounded-3xl p-5 sm:p-7 space-y-4">
        <h2 className="font-serif text-lg sm:text-xl font-bold text-emeraldDeep-950">
          Planning a Bank-Financed House Purchase in Citi Housing Faisalabad
        </h2>
        <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
          Salaried professionals, business owners, and overseas Pakistanis (Roshan Apna Ghar / Meezan Easy Home / conventional bank housing finance) frequently evaluate monthly installments before locking a ready 5 Marla or 10 Marla house in Samundri Road Blocks A–F, Glow Park, Executive Block, or Phase 1 Sargodha Road. Because Citi Housing Chak 234/RB and Chak 4&amp;5/JB hold Approved status on the{' '}
          <Link href="/services/file-check-transfer/" prefetch={false} className="font-bold text-emeraldDeep-800 underline">
            FDA registry
          </Link>
          , bank legal panels generally process completed homes smoothly once the seller supplies clear allotment, NDC eligibility, and municipal/society building completion paperwork.
        </p>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="bg-emeraldDeep-900 text-white">
                <th className="p-2.5">Illustrative Home Budget</th>
                <th className="p-2.5">30% Down Payment</th>
                <th className="p-2.5">Financed Principal</th>
                <th className="p-2.5">Typical Society Home Fee</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stoneCream-200">
              <tr>
                <td className="p-2.5 font-bold text-emeraldDeep-950">PKR 1.65 Cr (5 Marla House)</td>
                <td className="p-2.5">PKR 49.5 Lac</td>
                <td className="p-2.5">PKR 1.155 Cr</td>
                <td className="p-2.5">PKR 2,000 / month</td>
              </tr>
              <tr className="bg-stoneCream-50">
                <td className="p-2.5 font-bold text-emeraldDeep-950">PKR 3.45 Cr (10 Marla House)</td>
                <td className="p-2.5">PKR 1.035 Cr</td>
                <td className="p-2.5">PKR 2.415 Cr</td>
                <td className="p-2.5">PKR 3,000 / month</td>
              </tr>
              <tr>
                <td className="p-2.5 font-bold text-emeraldDeep-950">PKR 6.00 Cr+ (1 Kanal Villa)</td>
                <td className="p-2.5">PKR 1.80 Cr+</td>
                <td className="p-2.5">PKR 4.20 Cr+</td>
                <td className="p-2.5">PKR 5,000 / month</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-slate-600 leading-relaxed">
          Remember to factor government transfer taxes, stamp duty, society transfer charges, and monthly utility maintenance on top of your down payment. Looking for developer/resale payment timelines instead of bank loans? Compare{' '}
          <Link href="/samundri-road-sports-arena-block/" prefetch={false} className="font-bold text-emeraldDeep-800 underline">
            Sports Arena Block 2-year installments
          </Link>{' '}
          or call Property Bank Real Estate (Office 11 AA Commercial) on 0302 8658450 for seller timeline negotiation.
        </p>
      </section>

      <section className="bg-white border border-stoneCream-200 rounded-3xl p-5 sm:p-7 space-y-3">
        <h2 className="font-serif text-lg sm:text-xl font-bold text-emeraldDeep-950">
          Home Financing &amp; Bank Transfer FAQs
        </h2>
        <div className="space-y-2.5">
          {FAQS.map((f) => (
            <div key={f.q} className="p-3.5 rounded-2xl bg-stoneCream-50 border border-stoneCream-200 space-y-1">
              <h3 className="font-bold text-xs sm:text-sm text-emeraldDeep-950">{f.q}</h3>
              <p className="text-xs text-slate-600 leading-relaxed">{f.a}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
