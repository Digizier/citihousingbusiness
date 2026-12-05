'use client';

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import { Hammer } from 'lucide-react';
import { formatPKRPrice } from '@/lib/utils';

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

  return (
    <div className="max-w-4xl mx-auto px-3 sm:px-6 py-8 space-y-6">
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
    </div>
  );
}
