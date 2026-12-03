'use client';

import React, { useState } from 'react';
import { Ruler } from 'lucide-react';

export default function AreaUnitConverterPage() {
  const [marlaVal, setMarlaVal] = useState(5);
  const [sqFtPerMarla, setSqFtPerMarla] = useState<225 | 272.25>(225);

  const sqFt = marlaVal * sqFtPerMarla;
  const sqYds = sqFt / 9;
  const kanal = marlaVal / 20;

  return (
    <div className="max-w-4xl mx-auto px-3 sm:px-6 py-8 space-y-6">
      <div className="bg-white border border-stoneCream-200 rounded-3xl p-5 sm:p-8 space-y-2">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emeraldDeep-50 text-emeraldDeep-800 text-xs font-bold">
          <Ruler className="w-3.5 h-3.5 text-brassGold-600" />
          <span>Pakistan Plot Measurement Converter</span>
        </span>
        <h1 className="font-serif text-2xl sm:text-3xl font-bold text-emeraldDeep-950">
          Marla, Kanal &amp; Sq. Ft Converter (Faisalabad Standards)
        </h1>
      </div>

      <div className="bg-white border border-stoneCream-200 rounded-3xl p-5 sm:p-6 space-y-5">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-bold mb-1">Plot Size in Marla</label>
            <input type="number" step={0.5} min={0} value={marlaVal} onChange={(e) => setMarlaVal(Number(e.target.value))} className="w-full rounded-xl bg-stoneCream-50 border border-stoneCream-200 px-4 py-2.5 text-base font-bold" />
          </div>
          <div>
            <label className="block text-xs font-bold mb-1">Marla Standard</label>
            <select value={sqFtPerMarla} onChange={(e) => setSqFtPerMarla(Number(e.target.value) as 225 | 272.25)} className="w-full rounded-xl bg-stoneCream-50 border border-stoneCream-200 px-4 py-2.5 text-sm font-bold">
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
      </div>
    </div>
  );
}
