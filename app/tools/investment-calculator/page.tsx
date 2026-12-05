'use client';

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import { Calculator, TrendingUp, MessageCircle } from 'lucide-react';
import { formatPKRPrice, buildWhatsAppHref } from '@/lib/utils';

export default function InvestmentCalculatorPage() {
  const [purchasePrice, setPurchasePrice] = useState(4850000);
  const [areaMarla, setAreaMarla] = useState(5);
  const [holdingYears, setHoldingYears] = useState(3);
  const [annualGrowthPct, setAnnualGrowthPct] = useState(12);
  const [monthlyRent, setMonthlyRent] = useState(0);

  const calc = useMemo(() => {
    const p = Math.max(0, Number(purchasePrice) || 0);
    const m = Math.max(0.1, Number(areaMarla) || 5);
    const y = Math.max(1, Number(holdingYears) || 1);
    const g = Math.max(0, Number(annualGrowthPct) || 0) / 100;
    const r = Math.max(0, Number(monthlyRent) || 0);

    const perMarla = Math.round(p / m);
    const futureValue = Math.round(p * Math.pow(1 + g, y));
    const capitalGain = futureValue - p;
    const totalRent = r * 12 * y;
    const totalReturn = capitalGain + totalRent;
    const totalRoiPct = p > 0 ? ((totalReturn / p) * 100).toFixed(1) : '0';
    const annualRentalYield = p > 0 ? (((r * 12) / p) * 100).toFixed(2) : '0.00';

    return { perMarla, futureValue, capitalGain, totalRent, totalReturn, totalRoiPct, annualRentalYield };
  }, [purchasePrice, areaMarla, holdingYears, annualGrowthPct, monthlyRent]);

  return (
    <div className="max-w-5xl mx-auto px-3 sm:px-6 lg:px-8 py-8 space-y-6">
      <div className="bg-white border border-stoneCream-200 rounded-3xl p-5 sm:p-8 shadow-sm space-y-2">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emeraldDeep-50 text-emeraldDeep-800 text-xs font-bold">
          <Calculator className="w-3.5 h-3.5 text-brassGold-600" />
          <span>Property Bank Investment Tool</span>
        </span>
        <h1 className="font-serif text-2xl sm:text-3xl font-bold text-emeraldDeep-950">
          Citi Housing Property Investment &amp; ROI Calculator
        </h1>
        <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
          Estimate per-marla rate, projected resale value, annual rental yield, and net return before buying a plot, house, or commercial shop in Citi Housing Faisalabad. Note: typical plot prices range PKR 42.5–85 Lac (5M), PKR 73.5L–1.25 Cr (10M), and PKR 1.60–3.00 Cr (1K).
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
        <div className="md:col-span-6 bg-white border border-stoneCream-200 rounded-3xl p-5 sm:p-6 space-y-4">
          <div>
            <label htmlFor="calc-price" className="block text-xs font-bold text-emeraldDeep-900 mb-1">
              Purchase Price (PKR) — Currently {formatPKRPrice(purchasePrice)}
            </label>
            <input
              id="calc-price"
              name="purchasePrice"
              type="number"
              step={50000}
              value={purchasePrice}
              onChange={(e) => setPurchasePrice(Number(e.target.value))}
              className="w-full min-h-[44px] rounded-xl bg-stoneCream-50 border border-stoneCream-200 px-3.5 py-2.5 text-sm font-bold"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label htmlFor="calc-marla" className="block text-xs font-bold text-emeraldDeep-900 mb-1">Size (Marla)</label>
              <input
                id="calc-marla"
                name="areaMarla"
                type="number"
                step={0.5}
                min={1}
                value={areaMarla}
                onChange={(e) => setAreaMarla(Number(e.target.value))}
                className="w-full min-h-[44px] rounded-xl bg-stoneCream-50 border border-stoneCream-200 px-3.5 py-2.5 text-sm font-bold"
              />
            </div>
            <div>
              <label htmlFor="calc-years" className="block text-xs font-bold text-emeraldDeep-900 mb-1">Holding (Years)</label>
              <input
                id="calc-years"
                name="holdingYears"
                type="number"
                min={1}
                max={20}
                value={holdingYears}
                onChange={(e) => setHoldingYears(Number(e.target.value))}
                className="w-full min-h-[44px] rounded-xl bg-stoneCream-50 border border-stoneCream-200 px-3.5 py-2.5 text-sm font-bold"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label htmlFor="calc-growth" className="block text-xs font-bold text-emeraldDeep-900 mb-1">Assumed Annual Appreciation (%)</label>
              <input
                id="calc-growth"
                name="annualGrowthPct"
                type="number"
                min={0}
                max={50}
                value={annualGrowthPct}
                onChange={(e) => setAnnualGrowthPct(Number(e.target.value))}
                className="w-full min-h-[44px] rounded-xl bg-stoneCream-50 border border-stoneCream-200 px-3.5 py-2.5 text-sm font-bold"
              />
            </div>
            <div>
              <label htmlFor="calc-rent" className="block text-xs font-bold text-emeraldDeep-900 mb-1">Monthly Rent (PKR, 0 for Vacant Plot)</label>
              <input
                id="calc-rent"
                name="monthlyRent"
                type="number"
                step={5000}
                min={0}
                value={monthlyRent}
                onChange={(e) => setMonthlyRent(Number(e.target.value))}
                className="w-full min-h-[44px] rounded-xl bg-stoneCream-50 border border-stoneCream-200 px-3.5 py-2.5 text-sm font-bold"
              />
            </div>
          </div>
        </div>

        <div className="md:col-span-6 bg-emeraldDeep-900 text-white rounded-3xl p-5 sm:p-6 space-y-4">
          <div className="flex items-center gap-2 text-brassGold-300 text-xs font-extrabold uppercase">
            <TrendingUp className="w-4 h-4" />
            <span>Illustrative Investment Summary</span>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="p-3.5 rounded-2xl bg-emeraldDeep-950/60 border border-emeraldDeep-700">
              <div className="text-[11px] text-stoneCream-200/70">Rate Per Marla</div>
              <div className="text-lg font-extrabold text-white">PKR {formatPKRPrice(calc.perMarla)}</div>
            </div>
            <div className="p-3.5 rounded-2xl bg-emeraldDeep-950/60 border border-emeraldDeep-700">
              <div className="text-[11px] text-stoneCream-200/70">Projected Value ({holdingYears} yrs)</div>
              <div className="text-lg font-extrabold text-brassGold-300">PKR {formatPKRPrice(calc.futureValue)}</div>
            </div>
            <div className="p-3.5 rounded-2xl bg-emeraldDeep-950/60 border border-emeraldDeep-700">
              <div className="text-[11px] text-stoneCream-200/70">Projected Capital Gain + Rent</div>
              <div className="text-lg font-extrabold text-emerald-300">PKR {formatPKRPrice(calc.totalReturn)}</div>
            </div>
            <div className="p-3.5 rounded-2xl bg-emeraldDeep-950/60 border border-emeraldDeep-700">
              <div className="text-[11px] text-stoneCream-200/70">Total {holdingYears}-Yr ROI / Rental Yield</div>
              <div className="text-sm sm:text-base font-extrabold text-white">
                {calc.totalRoiPct}% Total <span className="block text-[11px] font-semibold text-brassGold-200">Annual yield from rent: {calc.annualRentalYield}%</span>
              </div>
            </div>
          </div>

          <p className="text-[11px] text-stoneCream-200/80 leading-relaxed">
            Projection only — past real estate growth does not guarantee future appreciation. Factor society monthly utility fees (PKR 1,000/1,500/2,500 on plots; double on constructed homes) and transfer taxes.
          </p>

          <div className="flex flex-wrap gap-2.5 pt-1">
            <a
              href={buildWhatsAppHref(
                `Assalam-o-Alaikum Property Bank, I calculated an investment of PKR ${formatPKRPrice(purchasePrice)} (${areaMarla} Marla). Please suggest matching plots in Citi Housing Faisalabad.`
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 min-h-[44px] inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-[#25D366] text-white font-extrabold text-xs"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Discuss Plots on WhatsApp</span>
            </a>
            <Link href="/citi-housing-faisalabad-block-rates/" prefetch={false} className="min-h-[44px] inline-flex items-center px-4 py-3 rounded-xl bg-white text-emeraldDeep-950 font-bold text-xs">
              Compare Block Rates
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
