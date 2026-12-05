'use client';

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import { Hammer } from 'lucide-react';
import { formatPKRPrice } from '@/lib/utils';
import { buildBreadcrumbJsonLd, buildFaqPageSchema } from '@/lib/seo-schema';

const FAQS = [
  {
    q: 'How is covered area calculated for a Citi Housing house?',
    a: 'Using the 225 Sq. Ft per Marla housing society standard and typical ground/first floor setback bylaws (~82% coverage across double storeys), a 5 Marla double-storey house usually covers roughly 1,800–1,950 Sq. Ft.',
  },
  {
    q: 'What is included in Grey Structure vs A-Grade Turnkey?',
    a: 'Grey structure covers foundation excavation, DPC, brick masonry, steel reinforcement, RCC slabs, underground electrical conduits, and basic plumbing piping. Turnkey adds flooring tiles, kitchen cabinets, sanitary fittings, electrical wiring/fixtures, woodwork, and paint.',
  },
  {
    q: 'Should I buy a plot and build or buy a ready house in Citi Housing?',
    a: 'Building lets you oversee steel, cement, and waterproofing quality directly; buying a ready house saves 10–14 months of construction supervision. Use this calculator alongside our Houses for Sale listings to compare total cost.',
  },
  {
    q: 'How do society maintenance fees change after construction?',
    a: 'Citi Housing monthly service charges double once a home is constructed: from PKR 1,000 to PKR 2,000/month (5 Marla), PKR 1,500 to PKR 3,000/month (10 Marla), and PKR 2,500 to PKR 5,000/month (1 Kanal).',
  },
];

export default function ConstructionCostCalculatorPage() {
  const [marla, setMarla] = useState(5);
  const [storeys, setStoreys] = useState(2);
  const [quality, setQuality] = useState<'grey' | 'standard' | 'luxury'>('standard');

  const result = useMemo(() => {
    const coveredSqFt = Math.round((Number(marla) || 5) * 225 * 0.82 * (Number(storeys) || 1));
    const rateMap = { grey: 2650, standard: 4600, luxury: 6200 };
    const rate = rateMap[quality];
    const total = coveredSqFt * rate;
    return { coveredSqFt, rate, total };
  }, [marla, storeys, quality]);

  const breadcrumbSchema = buildBreadcrumbJsonLd([
    { name: 'Home', url: '/' },
    { name: 'Construction Cost Calculator', url: '/tools/construction-cost-calculator/' },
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
          <Hammer className="w-3.5 h-3.5 text-brassGold-600" />
          <span>2026 Faisalabad Construction Budget Tool</span>
        </span>
        <h1 className="font-serif text-2xl sm:text-3xl font-bold text-emeraldDeep-950">
          House Construction Cost Calculator — Citi Housing Faisalabad
        </h1>
        <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
          Estimate approximate covered square footage and material plus labor budgets for 5 Marla, 7 Marla, 10 Marla, and 1 Kanal residences in Citi Housing Faisalabad. Illustrative contractor averages only — confirm live grey structure &amp; finishing material prices directly with your architect or builder before construction.
        </p>
      </div>

      <div className="bg-white border border-stoneCream-200 rounded-3xl p-5 sm:p-6 grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
        <div className="space-y-4">
          <div>
            <label htmlFor="const-marla" className="block text-xs font-bold mb-1">Plot Size (Marla)</label>
            <select
              id="const-marla"
              name="constMarla"
              value={marla}
              onChange={(e) => setMarla(Number(e.target.value))}
              className="w-full min-h-[44px] rounded-xl bg-stoneCream-50 border border-stoneCream-200 px-3.5 py-2.5 text-sm font-bold"
            >
              <option value={5}>5 Marla</option>
              <option value={7}>7 Marla</option>
              <option value={10}>10 Marla</option>
              <option value={20}>1 Kanal (20 Marla)</option>
            </select>
          </div>
          <div>
            <label htmlFor="const-storeys" className="block text-xs font-bold mb-1">Storeys</label>
            <select
              id="const-storeys"
              name="constStoreys"
              value={storeys}
              onChange={(e) => setStoreys(Number(e.target.value))}
              className="w-full min-h-[44px] rounded-xl bg-stoneCream-50 border border-stoneCream-200 px-3.5 py-2.5 text-sm font-bold"
            >
              <option value={1}>Single Storey</option>
              <option value={2}>Double Storey</option>
            </select>
          </div>
          <div>
            <div className="block text-xs font-bold mb-1">Build Category (Illustrative Benchmark Rates)</div>
            <div className="grid grid-cols-3 gap-2">
              {[
                { k: 'grey', label: 'Grey Structure' },
                { k: 'standard', label: 'A-Grade Turnkey' },
                { k: 'luxury', label: 'Designer Villa' },
              ].map((opt) => (
                <button
                  key={opt.k}
                  type="button"
                  onClick={() => setQuality(opt.k as any)}
                  className={`min-h-[44px] py-2 px-2 rounded-xl text-xs font-bold border ${
                    quality === opt.k ? 'bg-emeraldDeep-800 text-white border-emeraldDeep-800' : 'bg-stoneCream-50 border-stoneCream-200'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="bg-emeraldDeep-900 text-white rounded-2xl p-6 space-y-3">
          <div className="text-xs font-bold text-brassGold-300 uppercase">Estimated Total Construction Cost</div>
          <div className="text-3xl font-extrabold">PKR {formatPKRPrice(result.total)}</div>
          <div className="text-xs text-stoneCream-200/80 space-y-1">
            <div>Approx. Covered Area (225 Sq. Ft/Marla std): <strong>{result.coveredSqFt.toLocaleString()} Sq. Ft</strong></div>
            <div>Benchmark Rate Used: <strong>PKR {result.rate.toLocaleString()} / Sq. Ft</strong></div>
          </div>
          <p className="text-[11px] text-stoneCream-200/75 pt-1 leading-relaxed">
            Note: Constructed homes carry double the vacant plot society service fee (PKR 2,000/mo 5M, PKR 3,000/mo 10M, PKR 5,000/mo 1K).
          </p>
          <div className="pt-2">
            <Link href="/houses-for-sale-citi-housing-faisalabad/" prefetch={false} className="inline-block text-xs font-bold text-brassGold-300 hover:underline">
              Or Compare Ready Houses for Sale →
            </Link>
          </div>
        </div>
      </div>

      {/* Cost Breakdown & Society Bylaws */}
      <section className="bg-white border border-stoneCream-200 rounded-3xl p-5 sm:p-7 space-y-4">
        <h2 className="font-serif text-lg sm:text-xl font-bold text-emeraldDeep-950">
          Faisalabad Build Categories, Material Scope &amp; Society Approval Steps
        </h2>
        <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
          Before starting construction on a cash-possession plot in{' '}
          <Link href="/samundri-road-plots/" prefetch={false} className="font-bold text-emeraldDeep-800 underline">
            Samundri Road (Blocks A–F, Glow Park, Executive)
          </Link>{' '}
          or{' '}
          <Link href="/phase-1-sargodha-road-plots-for-sale/" prefetch={false} className="font-bold text-emeraldDeep-800 underline">
            Phase 1 Sargodha Road (Blocks A–G)
          </Link>
          , plot owners submit architectural drawings to the Citi Housing building control desk, clear society construction security/water connection fees, and obtain demarcation confirmation. Total project outlay combines plot purchase price (5M PKR 42.5–85 Lac; 10M PKR 73.5L–1.25 Cr) plus the construction budget above.
        </p>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="bg-emeraldDeep-900 text-white">
                <th className="p-2.5">Build Tier</th>
                <th className="p-2.5">Illustrative Benchmark</th>
                <th className="p-2.5">Typical Scope Included</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stoneCream-200">
              <tr>
                <td className="p-2.5 font-bold text-emeraldDeep-950">Grey Structure</td>
                <td className="p-2.5">PKR 2,650 / Sq. Ft</td>
                <td className="p-2.5 text-slate-600">Excavation, steel, brick, concrete slabs, plaster, conduits &amp; plumbing rough-in</td>
              </tr>
              <tr className="bg-stoneCream-50">
                <td className="p-2.5 font-bold text-emeraldDeep-950">A-Grade Turnkey</td>
                <td className="p-2.5">PKR 4,600 / Sq. Ft</td>
                <td className="p-2.5 text-slate-600">Grey structure + porcelain tiles, solid/semi-solid doors, bath sets, kitchen &amp; paint</td>
              </tr>
              <tr>
                <td className="p-2.5 font-bold text-emeraldDeep-950">Designer Villa</td>
                <td className="p-2.5">PKR 6,200 / Sq. Ft</td>
                <td className="p-2.5 text-slate-600">Custom facade, imported fixtures, premium woodwork, smart wiring &amp; landscape work</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-slate-600 leading-relaxed">
          Note: Cement, deformed steel bar, brick kiln, and labor rates fluctuate seasonally in Faisalabad; always lock an itemized bill of quantities (BOQ) with your contractor. Need a possession-ready plot first? Browse{' '}
          <Link href="/plots-for-sale-citi-housing-faisalabad/" prefetch={false} className="font-bold text-emeraldDeep-800 underline">
            verified plots for sale
          </Link>{' '}
          or message Property Bank on 0302 8658450.
        </p>
      </section>

      <section className="bg-white border border-stoneCream-200 rounded-3xl p-5 sm:p-7 space-y-3">
        <h2 className="font-serif text-lg sm:text-xl font-bold text-emeraldDeep-950">
          Construction Budget FAQs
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
