import type { Metadata } from 'next';
import Link from 'next/link';
import { ShieldCheck } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Land Records, PLRA Arazi & FDA Verification Guide',
  description:
    'How to verify Punjab Land Records Authority (PLRA), Fard, Registry, and FDA private housing scheme approval in Faisalabad.',
  alternates: { canonical: '/tools/land-records/' },
};

export default function LandRecordsPage() {
  return (
    <div className="max-w-4xl mx-auto px-3 sm:px-6 py-8 space-y-6">
      <div className="bg-white border border-stoneCream-200 rounded-3xl p-5 sm:p-8 space-y-3">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emeraldDeep-50 text-emeraldDeep-800 text-xs font-bold">
          <ShieldCheck className="w-3.5 h-3.5 text-brassGold-600" />
          <span>Buyer Verification Resource</span>
        </span>
        <h1 className="font-serif text-2xl sm:text-3xl font-bold text-emeraldDeep-950">
          Land Records, PLRA Fard &amp; FDA Scheme Verification Guide
        </h1>
        <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
          Before purchasing property in Faisalabad, verify both society records (Allotment, NDC, Ledger) and official government portals: Punjab Land Records Authority (PLRA) for computerized Fard/Registry verification and the Faisalabad Development Authority (FDA) private schemes registry for Chak-wise approval status.
        </p>
        <div className="pt-2 flex flex-wrap gap-3">
          <Link href="/services/file-check-transfer/" prefetch={false} className="px-4 py-2.5 rounded-xl bg-emeraldDeep-800 text-white text-xs font-bold">
            View Citi Housing Chak-Wise FDA Table →
          </Link>
          <Link href="/contact/" prefetch={false} className="px-4 py-2.5 rounded-xl bg-stoneCream-100 text-emeraldDeep-950 text-xs font-bold">
            Request Desk Verification
          </Link>
        </div>
      </div>
    </div>
  );
}
