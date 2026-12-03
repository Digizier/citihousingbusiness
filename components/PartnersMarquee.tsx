'use client';

import React, { useState } from 'react';
import { ShieldCheck, Building2, Trees, GraduationCap, HeartPulse, Zap, LandPlot, Award } from 'lucide-react';

const HIGHLIGHTS = [
  { label: 'Chak 234/RB Approved', sub: 'Samundri Rd (2,157 Plots)', icon: ShieldCheck },
  { label: 'Chak 4&5/JB Approved', sub: 'Phase 1 Sargodha Rd', icon: ShieldCheck },
  { label: 'Glow Park & Zoo', sub: 'Samundri Rd Landmark', icon: Trees },
  { label: 'Underground Utilities', sub: 'Carpeted Boulevards', icon: Zap },
  { label: 'Citi Grammar School', sub: 'On-Site Education', icon: GraduationCap },
  { label: 'Citi Medicare Hospital', sub: '24/7 Healthcare Access', icon: HeartPulse },
  { label: 'Gold Mark Commercial', sub: 'Retail & Plaza Hub', icon: Building2 },
  { label: 'Society File Verification', sub: 'Allotment & Ledger Check', icon: LandPlot },
  { label: '363+ Google Reviews', sub: '4.5★ Property Bank Rating', icon: Award },
];

export default function PartnersMarquee() {
  const [paused, setPaused] = useState(false);

  return (
    <div
      className={`overflow-x-auto no-scrollbar marquee-wrapper ${paused ? 'marquee-paused' : ''}`}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onTouchStart={() => setPaused(true)}
      onTouchEnd={() => setPaused(false)}
    >
      <div className="marquee-track gap-3 sm:gap-4" style={{ '--marquee-duration': '38s' } as React.CSSProperties}>
        {[...HIGHLIGHTS, ...HIGHLIGHTS].map((item, idx) => {
          const Icon = item.icon;
          return (
            <div
              key={`${item.label}-${idx}`}
              className="flex items-center gap-3 px-4 py-3 rounded-2xl bg-white border border-stoneCream-200 shadow-sm min-w-[220px] sm:min-w-[250px] flex-shrink-0"
            >
              <div className="w-9 h-9 rounded-xl bg-emeraldDeep-50 text-emeraldDeep-800 flex items-center justify-center flex-shrink-0">
                <Icon className="w-4 h-4 text-brassGold-600" />
              </div>
              <div className="min-w-0">
                <div className="text-xs font-extrabold text-emeraldDeep-950 truncate">{item.label}</div>
                <div className="text-[11px] text-slate-500 truncate">{item.sub}</div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
