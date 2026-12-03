import type { Metadata } from 'next';
import { BUSINESS_IDENTITY } from '@/lib/constants';

export const metadata: Metadata = {
  title: 'Terms & Disclaimer',
  description: 'Terms of service and independent agency disclaimer for Property Bank Real Estate.',
  alternates: { canonical: '/terms/' },
};

export default function TermsPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <div className="bg-white border border-stoneCream-200 rounded-3xl p-6 sm:p-8 space-y-4 text-xs sm:text-sm text-slate-700 leading-relaxed">
        <h1 className="font-serif text-2xl sm:text-3xl font-bold text-emeraldDeep-950">Terms &amp; Disclaimer</h1>
        <p>
          <strong>Independent Agency Notice:</strong> {BUSINESS_IDENTITY.disclaimer} {BUSINESS_IDENTITY.legalDisclaimer}
        </p>
        <p>
          All plot prices, block asking ranges, installment schedules, and possession notes shown on {BUSINESS_IDENTITY.domain} are provided for informational reference with check dates. Buyers should confirm live owner demand, society transfer charges, and official FDA/allotment documentation directly before making financial commitments.
        </p>
      </div>
    </div>
  );
}
