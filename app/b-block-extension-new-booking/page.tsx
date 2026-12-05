import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, ShieldCheck } from 'lucide-react';
import { buildRouteMetadata } from '@/lib/constants';

const PAGE_DESC =
  'B Block Extension on Citi Housing Samundri Road refers directly to Glow Park Block. View live asking rates and cash possession guide on Glow Park.';

export const metadata: Metadata = buildRouteMetadata({
  pageTitle: 'B Block Extension (Glow Park)',
  description: PAGE_DESC,
  canonicalPath: '/samundri-road-glow-park-block/',
  noindex: true,
});

export default function BBlockExtensionRedirectPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-12 space-y-5">
      <meta httpEquiv="refresh" content="0;url=/samundri-road-glow-park-block/" />
      <div className="bg-white border border-stoneCream-200 rounded-3xl p-6 sm:p-8 space-y-4 shadow-sm">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emeraldDeep-50 text-emeraldDeep-800 text-xs font-bold">
          <ShieldCheck className="w-4 h-4 text-brassGold-600" />
          <span>Sector Name Clarification — Samundri Road</span>
        </span>
        <h1 className="font-serif text-2xl sm:text-3xl font-bold text-emeraldDeep-950">
          B Block Extension Is Glow Park Block — Citi Housing Samundri Road
        </h1>
        <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
          Per Property Bank Real Estate’s on-ground verification desk at Office 11 AA Commercial, <strong>B Block Extension</strong> on Citi Housing Samundri Road refers directly to <strong>Glow Park Block</strong> (Chak 234/RB Approved). All updated 5 Marla, 7 Marla, 10 Marla, and 1 Kanal asking ranges, possession notes, and verified listings are consolidated on our main Glow Park Block guide.
        </p>
        <div className="pt-2">
          <Link
            href="/samundri-road-glow-park-block/"
            prefetch={false}
            className="min-h-[44px] inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-emeraldDeep-800 hover:bg-emeraldDeep-900 text-white text-xs sm:text-sm font-bold"
          >
            <span>Open Glow Park Block (B Block Extension) Guide</span>
            <ArrowRight className="w-4 h-4 text-brassGold-300" />
          </Link>
        </div>
      </div>
    </div>
  );
}
