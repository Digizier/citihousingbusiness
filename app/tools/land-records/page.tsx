import type { Metadata } from 'next';
import Link from 'next/link';
import { ShieldCheck, FileCheck2, ExternalLink } from 'lucide-react';
import { FDA_REGISTRY_ROWS, RATES_LAST_CHECKED } from '@/lib/rates-data';

export const metadata: Metadata = {
  title: 'Land Records, PLRA Arazi & FDA Verification Guide',
  description:
    'Step-by-step guide to verifying Punjab Land Records Authority (PLRA) Arazi Fard, Registry, and FDA private housing scheme approval in Faisalabad.',
  alternates: { canonical: '/tools/land-records/' },
};

export default function LandRecordsPage() {
  return (
    <div className="max-w-5xl mx-auto px-3 sm:px-6 py-8 space-y-6">
      <div className="bg-white border border-stoneCream-200 rounded-3xl p-5 sm:p-8 space-y-4">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emeraldDeep-50 text-emeraldDeep-800 text-xs font-bold">
          <ShieldCheck className="w-3.5 h-3.5 text-brassGold-600" />
          <span>Buyer Legal &amp; Registry Guide ({RATES_LAST_CHECKED})</span>
        </span>
        <h1 className="font-serif text-2xl sm:text-3xl font-bold text-emeraldDeep-950">
          Land Records, PLRA Arazi Fard &amp; FDA Scheme Verification Guide
        </h1>
        <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
          Before purchasing a residential plot, file, commercial unit, or constructed home in Faisalabad, verify records across three layers: <strong>(1) Citi Housing Transfer Branch</strong> (original allotment, paid dues, and No Demand Certificate — NDC), <strong>(2) Punjab Land Records Authority (PLRA / Arazi Center)</strong> for mauza/khewat/registry mutations, and <strong>(3) Faisalabad Development Authority (FDA)</strong> private housing schemes registry for Chak-wise scheme approval status.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2 text-xs">
          <div className="p-4 rounded-2xl bg-stoneCream-50 border border-stoneCream-200 space-y-1.5">
            <div className="font-extrabold text-emeraldDeep-950 flex items-center gap-1.5">
              <FileCheck2 className="w-4 h-4 text-brassGold-600" />
              <span>Step 1: Society Transfer Desk</span>
            </div>
            <p className="text-slate-600 leading-relaxed">
              Visit Citi Housing transfer office (accompanied by Property Bank from Office 11 AA Commercial) to print the plot’s official installment/dues ledger and apply for NDC.
            </p>
          </div>
          <div className="p-4 rounded-2xl bg-stoneCream-50 border border-stoneCream-200 space-y-1.5">
            <div className="font-extrabold text-emeraldDeep-950 flex items-center gap-1.5">
              <FileCheck2 className="w-4 h-4 text-brassGold-600" />
              <span>Step 2: FDA Private Schemes List</span>
            </div>
            <p className="text-slate-600 leading-relaxed">
              Check your exact Mouza/Chak entry on the FDA portal rather than relying on verbal dealer claims — Chak 234/RB &amp; 4&amp;5/JB are Approved while Phase-II Chak 4/JB is Under Process.
            </p>
          </div>
          <div className="p-4 rounded-2xl bg-stoneCream-50 border border-stoneCream-200 space-y-1.5">
            <div className="font-extrabold text-emeraldDeep-950 flex items-center gap-1.5">
              <FileCheck2 className="w-4 h-4 text-brassGold-600" />
              <span>Step 3: PLRA Fard &amp; Registry</span>
            </div>
            <p className="text-slate-600 leading-relaxed">
              When buying land requiring registered sale deeds or verifying society land blocks, obtain a biometric-verified computerized Fard at your Tehsil PLRA Arazi Record Centre.
            </p>
          </div>
        </div>
      </div>

      <div className="bg-white border border-stoneCream-200 rounded-3xl p-5 sm:p-6 space-y-3">
        <h2 className="font-serif text-lg font-bold text-emeraldDeep-950">
          Citi Housing Faisalabad Entries on Official FDA Portal ({RATES_LAST_CHECKED})
        </h2>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="bg-emeraldDeep-900 text-white">
                <th className="p-2.5">Scheme / Chak</th>
                <th className="p-2.5">Road</th>
                <th className="p-2.5">Area / Plots</th>
                <th className="p-2.5">Official FDA Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stoneCream-200">
              {FDA_REGISTRY_ROWS.map((row, i) => (
                <tr key={row[0]} className={i % 2 === 1 ? 'bg-stoneCream-50' : ''}>
                  <td className="p-2.5 font-bold">{row[0]}</td>
                  <td className="p-2.5">{row[1]}</td>
                  <td className="p-2.5">{row[2]}</td>
                  <td className={`p-2.5 font-bold ${row[3].includes('Under') ? 'text-amber-700' : 'text-emerald-700'}`}>{row[3]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="pt-2 flex flex-wrap gap-3">
          <a href="https://fda.gov.pk" target="_blank" rel="noopener noreferrer" className="min-h-[44px] inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-stoneCream-100 text-emeraldDeep-900 text-xs font-bold">
            <span>Visit FDA Faisalabad (fda.gov.pk)</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
          <a href="https://www.punjab-zameen.gov.pk" target="_blank" rel="noopener noreferrer" className="min-h-[44px] inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-stoneCream-100 text-emeraldDeep-900 text-xs font-bold">
            <span>Visit PLRA Portal (punjab-zameen.gov.pk)</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
          <Link href="/services/file-check-transfer/" prefetch={false} className="min-h-[44px] inline-flex items-center px-4 py-2.5 rounded-xl bg-emeraldDeep-800 text-white text-xs font-bold">
            Request Desk File Check →
          </Link>
        </div>
      </div>
    </div>
  );
}
