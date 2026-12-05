'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, Search, TrendingUp, Calculator, MessageCircle } from 'lucide-react';
import { SiteSettings } from '@/lib/types';
import { buildWhatsAppHref } from '@/lib/utils';
import { trackEvent } from '@/lib/analytics';

interface MobileBottomNavProps {
  settings: SiteSettings | null;
  hidden?: boolean;
}

export default function MobileBottomNav({ settings, hidden = false }: MobileBottomNavProps) {
  const pathname = usePathname();
  if (hidden) return null;

  const waHref = buildWhatsAppHref(
    'Assalam-o-Alaikum Property Bank, I need help finding a property in Citi Housing Faisalabad.',
    settings?.whatsapp
  );

  return (
    <nav
      aria-label="Mobile Bottom Navigation"
      className="md:hidden fixed bottom-2.5 inset-x-3 z-40 bg-white/75 backdrop-blur-xl border border-emeraldDeep-800/15 rounded-2xl shadow-[0_10px_30px_rgba(7,40,31,0.14)] px-2 py-1.5"
    >
      <div className="flex items-center justify-around">
        <Link
          href="/"
          prefetch={false}
          className={`flex flex-col items-center justify-center min-h-[44px] min-w-[48px] py-1 px-2 rounded-xl text-[10px] font-bold transition-colors ${
            pathname === '/' ? 'text-emeraldDeep-800' : 'text-slate-600'
          }`}
        >
          <Home className="w-5 h-5 mb-0.5" />
          <span>Home</span>
        </Link>

        <Link
          href="/plots-for-sale-citi-housing-faisalabad/"
          prefetch={false}
          className={`flex flex-col items-center justify-center min-h-[44px] min-w-[48px] py-1 px-2 rounded-xl text-[10px] font-bold transition-colors ${
            pathname?.includes('plots') || pathname?.includes('houses')
              ? 'text-emeraldDeep-800'
              : 'text-slate-600'
          }`}
        >
          <Search className="w-5 h-5 mb-0.5" />
          <span>Plots</span>
        </Link>

        <Link
          href="/citi-housing-faisalabad-block-rates/"
          prefetch={false}
          aria-label="2026 Citi Housing Block Rates"
          className="flex flex-col items-center -mt-5 min-w-[48px]"
        >
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-emeraldDeep-800 to-emeraldDeep-600 text-brassGold-200 flex items-center justify-center shadow-lg ring-4 ring-white/90">
            <TrendingUp className="w-5 h-5 stroke-[2.2]" />
          </div>
          <span className="text-[10px] font-extrabold text-emeraldDeep-900 mt-0.5">Rates</span>
        </Link>

        <Link
          href="/tools/investment-calculator/"
          prefetch={false}
          className={`flex flex-col items-center justify-center min-h-[44px] min-w-[48px] py-1 px-2 rounded-xl text-[10px] font-bold transition-colors ${
            pathname?.startsWith('/tools') ? 'text-emeraldDeep-800' : 'text-slate-600'
          }`}
        >
          <Calculator className="w-5 h-5 mb-0.5" />
          <span>ROI Calc</span>
        </Link>

        <a
          href={waHref}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => trackEvent('whatsapp', { id: 'mobile-nav', title: 'Mobile Bottom Nav WhatsApp' })}
          className="flex flex-col items-center justify-center min-h-[44px] min-w-[48px] py-1 px-2 rounded-xl text-[10px] font-bold text-emerald-700"
        >
          <MessageCircle className="w-5 h-5 mb-0.5 text-[#25D366]" />
          <span>WhatsApp</span>
        </a>
      </div>
    </nav>
  );
}
