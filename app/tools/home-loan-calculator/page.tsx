'use client';

import React, { useState, useMemo } from 'react';
import { Landmark } from 'lucide-react';
import { formatPKRPrice } from '@/lib/utils';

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

  return (
    <div className="max-w-4xl mx-auto px-3 sm:px-6 py-8 space-y-6">
      <div className="bg-white border border-stoneCream-200 rounded-3xl p-5 sm:p-8 space-y-2">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emeraldDeep-50 text-emeraldDeep-800 text-xs font-bold">
          <Landmark className="w-3.5 h-3.5 text-brassGold-600" />
          <span>Islamic &amp; Conventional Home Finance</span>
        </span>
        <h1 className="font-serif text-2xl sm:text-3xl font-bold text-emeraldDeep-950">
          Home Loan &amp; Monthly Installment Calculator
        </h1>
      </div>

      <div className="bg-white border border-stoneCream-200 rounded-3xl p-5 sm:p-6 grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
        <div className="space-y-3">
          <div>
            <label className="block text-xs font-bold mb-1">Property Value (PKR)</label>
            <input type="number" step={100000} value={price} onChange={(e) => setPrice(Number(e.target.value))} className="w-full rounded-xl bg-stoneCream-50 border border-stoneCream-200 px-3.5 py-2.5 text-sm font-bold" />
          </div>
          <div className="grid grid-cols-3 gap-2">
            <div>
              <label className="block text-xs font-bold mb-1">Down %</label>
              <input type="number" min={10} max={80} value={downPct} onChange={(e) => setDownPct(Number(e.target.value))} className="w-full rounded-xl bg-stoneCream-50 border border-stoneCream-200 px-3 py-2 text-sm font-bold" />
            </div>
            <div>
              <label className="block text-xs font-bold mb-1">Tenure (Yr)</label>
              <input type="number" min={1} max={25} value={years} onChange={(e) => setYears(Number(e.target.value))} className="w-full rounded-xl bg-stoneCream-50 border border-stoneCream-200 px-3 py-2 text-sm font-bold" />
            </div>
            <div>
              <label className="block text-xs font-bold mb-1">Rate %</label>
              <input type="number" step={0.5} min={1} max={35} value={ratePct} onChange={(e) => setRatePct(Number(e.target.value))} className="w-full rounded-xl bg-stoneCream-50 border border-stoneCream-200 px-3 py-2 text-sm font-bold" />
            </div>
          </div>
        </div>
        <div className="bg-emeraldDeep-900 text-white rounded-2xl p-6 space-y-3">
          <div className="text-xs font-bold text-brassGold-300 uppercase">Monthly Installment</div>
          <div className="text-3xl font-extrabold">PKR {calc.emi.toLocaleString()}</div>
          <div className="text-xs text-stoneCream-200/80 space-y-1">
            <div>Down Payment: <strong>PKR {formatPKRPrice(calc.down)}</strong></div>
            <div>Financed Amount: <strong>PKR {formatPKRPrice(calc.principal)}</strong></div>
          </div>
        </div>
      </div>
    </div>
  );
}
