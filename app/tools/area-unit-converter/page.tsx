'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Ruler } from 'lucide-react';
import { buildBreadcrumbJsonLd, buildFaqPageSchema } from '@/lib/seo-schema';

const FAQS = [
  {
    q: 'How many square feet is 1 Marla in Citi Housing Faisalabad?',
    a: 'Citi Housing Faisalabad (Samundri Road and Sargodha Road) follows the standard modern housing society measurement of 225 Sq. Ft per Marla (25 Sq. Yards), so a 5 Marla plot equals 1,125 Sq. Ft and 10 Marla equals 2,250 Sq. Ft.',
  },
  {
    q: 'Why does Punjab Land Records (PLRA Fard) use 272.25 Sq. Ft per Marla?',
    a: 'Traditional Tehsil revenue records, agricultural mauza mutations, and older Faisalabad city colonies calculate 1 Karam × 1 Karam (5.5 × 5.5 ft = 30.25 Sq. Ft × 9 Sarsai) = 272.25 Sq. Ft per Marla, whereas private FDA-approved housing schemes standardize at 225 Sq. Ft.',
  },
  {
    q: 'How many Marlas make 1 Kanal in Citi Housing Faisalabad?',
    a: 'In both 225 Sq. Ft society plots and 272.25 Sq. Ft revenue records, 1 Kanal always equals 20 Marlas — which translates to 4,500 Sq. Ft (500 Sq. Yards) inside Citi Housing Faisalabad.',
  },
  {
    q: 'What are standard plot dimensions for 5 Marla and 10 Marla in Citi Housing?',
    a: 'Typical residential dimensions are 25 × 45 ft (1,125 Sq. Ft) for 5 Marla and 35 × 65 ft (2,275 Sq. Ft approx.) or 35 × 64.28 ft (2,250 Sq. Ft) for 10 Marla, varying slightly on corner or irregular cuts.',
  },
];

export default function AreaUnitConverterPage() {
  const [marlaVal, setMarlaVal] = useState(5);
  const [sqFtPerMarla, setSqFtPerMarla] = useState<225 | 272.25>(225);

  const sqFt = marlaVal * sqFtPerMarla;
  const sqYds = sqFt / 9;
  const kanal = marlaVal / 20;

  const breadcrumbSchema = buildBreadcrumbJsonLd([
    { name: 'Home', url: '/' },
    { name: 'Marla to Sq Ft Converter', url: '/tools/area-unit-converter/' },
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
          <Ruler className="w-3.5 h-3.5 text-brassGold-600" />
          <span>Pakistan Plot Measurement Converter</span>
        </span>
        <h1 className="font-serif text-2xl sm:text-3xl font-bold text-emeraldDeep-950">
          Marla, Kanal &amp; Sq. Ft Converter (Faisalabad Standards)
        </h1>
        <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
          Convert between Marla, Kanal, Square Feet, and Square Yards (Gaj). Most modern private housing societies in Faisalabad (including Citi Housing Samundri Road and Sargodha Road) measure 1 Marla at 225 Sq. Ft (25 Sq. Yds), whereas traditional Punjab revenue fard/mutation records use 272.25 Sq. Ft per Marla.
        </p>
      </div>

      <div className="bg-white border border-stoneCream-200 rounded-3xl p-5 sm:p-6 space-y-5">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label htmlFor="conv-marla" className="block text-xs font-bold mb-1">Plot Size in Marla</label>
            <input id="conv-marla" name="convMarla" type="number" step={0.5} min={0} value={marlaVal} onChange={(e) => setMarlaVal(Number(e.target.value))} className="w-full min-h-[44px] rounded-xl bg-stoneCream-50 border border-stoneCream-200 px-4 py-2.5 text-base font-bold" />
          </div>
          <div>
            <label htmlFor="conv-std" className="block text-xs font-bold mb-1">Marla Standard</label>
            <select id="conv-std" name="convStd" value={sqFtPerMarla} onChange={(e) => setSqFtPerMarla(Number(e.target.value) as 225 | 272.25)} className="w-full min-h-[44px] rounded-xl bg-stoneCream-50 border border-stoneCream-200 px-4 py-2.5 text-sm font-bold">
              <option value={225}>225 Sq. Ft / Marla (Housing Societies)</option>
              <option value={272.25}>272.25 Sq. Ft / Marla (Revenue Standard)</option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-3">
          <div className="p-4 rounded-2xl bg-stoneCream-50 border border-stoneCream-200 text-center">
            <div className="text-[11px] font-bold text-slate-500 uppercase">Sq. Feet</div>
            <div className="text-lg font-extrabold text-emeraldDeep-950">{sqFt.toFixed(1)}</div>
          </div>
          <div className="p-4 rounded-2xl bg-stoneCream-50 border border-stoneCream-200 text-center">
            <div className="text-[11px] font-bold text-slate-500 uppercase">Sq. Yards (Gaj)</div>
            <div className="text-lg font-extrabold text-emeraldDeep-950">{sqYds.toFixed(1)}</div>
          </div>
          <div className="p-4 rounded-2xl bg-stoneCream-50 border border-stoneCream-200 text-center">
            <div className="text-[11px] font-bold text-slate-500 uppercase">Kanal</div>
            <div className="text-lg font-extrabold text-emeraldDeep-950">{kanal.toFixed(2)}</div>
          </div>
        </div>

        <div className="pt-2 flex flex-wrap gap-3">
          <Link href="/plots-for-sale-citi-housing-faisalabad/" prefetch={false} className="min-h-[44px] inline-flex items-center px-4 py-2 rounded-xl bg-emeraldDeep-800 text-white text-xs font-bold">
            Browse 5M, 7M, 10M &amp; 1K Plots →
          </Link>
          <Link href="/tools/construction-cost-calculator/" prefetch={false} className="min-h-[44px] inline-flex items-center px-4 py-2 rounded-xl bg-stoneCream-100 text-emeraldDeep-950 text-xs font-bold">
            Calculate Construction Cost
          </Link>
        </div>
      </div>

      {/* Reference Table & Methodology */}
      <section className="bg-white border border-stoneCream-200 rounded-3xl p-5 sm:p-7 space-y-4">
        <h2 className="font-serif text-lg sm:text-xl font-bold text-emeraldDeep-950">
          225 Sq. Ft vs 272.25 Sq. Ft — Faisalabad Plot Size Reference Table
        </h2>
        <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
          Understanding which Marla standard applies prevents costly confusion when comparing covered construction estimates, architect blueprints, and Tehsil registry papers. Inside Citi Housing Samundri Road and Sargodha Road, residential plots (5 Marla, 7 Marla, 10 Marla, and 1 Kanal) as well as commercial cuts (4 Marla and 5 Marla) use the <strong>225 Sq. Ft per Marla</strong> housing society formula. Meanwhile, agricultural land, suburban mauza parcels, and PLRA Arazi Center fard records still express land in <strong>272.25 Sq. Ft per Marla</strong> (160 Marla = 8 Kanal = 1 Acre).
        </p>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="bg-emeraldDeep-900 text-white">
                <th className="p-2.5">Common Plot Cut</th>
                <th className="p-2.5">Society Std (225 Sq. Ft/M)</th>
                <th className="p-2.5">Revenue Std (272.25 Sq. Ft/M)</th>
                <th className="p-2.5">Typical Citi Housing Use</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stoneCream-200">
              <tr>
                <td className="p-2.5 font-bold text-emeraldDeep-950">4 Marla Commercial</td>
                <td className="p-2.5">900 Sq. Ft (100 Sq. Yds)</td>
                <td className="p-2.5">1,089 Sq. Ft (121 Sq. Yds)</td>
                <td className="p-2.5 text-slate-600">Main Commercial Market retail &amp; office plots</td>
              </tr>
              <tr className="bg-stoneCream-50">
                <td className="p-2.5 font-bold text-emeraldDeep-950">5 Marla Residential</td>
                <td className="p-2.5">1,125 Sq. Ft (125 Sq. Yds)</td>
                <td className="p-2.5">1,361.25 Sq. Ft (151.25 Sq. Yds)</td>
                <td className="p-2.5 text-slate-600">Most liquid residential cut (25×45 ft standard)</td>
              </tr>
              <tr>
                <td className="p-2.5 font-bold text-emeraldDeep-950">7 Marla Residential</td>
                <td className="p-2.5">1,575 Sq. Ft (175 Sq. Yds)</td>
                <td className="p-2.5">1,905.75 Sq. Ft (211.75 Sq. Yds)</td>
                <td className="p-2.5 text-slate-600">Sports Arena &amp; select Glow Park lanes</td>
              </tr>
              <tr className="bg-stoneCream-50">
                <td className="p-2.5 font-bold text-emeraldDeep-950">10 Marla Residential</td>
                <td className="p-2.5">2,250 Sq. Ft (250 Sq. Yds)</td>
                <td className="p-2.5">2,722.5 Sq. Ft (302.5 Sq. Yds)</td>
                <td className="p-2.5 text-slate-600">Double-storey family homes across A–F &amp; Executive</td>
              </tr>
              <tr>
                <td className="p-2.5 font-bold text-emeraldDeep-950">1 Kanal (20 Marla)</td>
                <td className="p-2.5">4,500 Sq. Ft (500 Sq. Yds)</td>
                <td className="p-2.5">5,445 Sq. Ft (605 Sq. Yds)</td>
                <td className="p-2.5 text-slate-600">Luxury villas in Phase 1 A–B &amp; Executive Block</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-slate-600 leading-relaxed">
          Note: Always inspect the physical allotment letter and society demarcation dimensions before finalizing corner or extra-land charges — corner plots often include measured excess square footage billed separately at society transfer rates. For physical dimension verification in Samundri Road or Sargodha Road, contact Asif Sadiq (Property Bank Real Estate, Office 11 AA Commercial) on WhatsApp 0302 8658450 or inspect our{' '}
          <Link href="/tools/land-records/" prefetch={false} className="font-bold text-emeraldDeep-800 underline">
            PLRA Land Records &amp; FDA Verification Guide
          </Link>
          .
        </p>
      </section>

      <section className="bg-white border border-stoneCream-200 rounded-3xl p-5 sm:p-7 space-y-3">
        <h2 className="font-serif text-lg sm:text-xl font-bold text-emeraldDeep-950">
          Measurement &amp; Plot Dimension FAQs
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
