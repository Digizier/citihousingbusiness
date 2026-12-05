import type { Metadata } from 'next';
import { BUSINESS_IDENTITY, buildRouteMetadata } from '@/lib/constants';
import { RATES_LAST_CHECKED } from '@/lib/rates-data';

export const metadata: Metadata = buildRouteMetadata({
  pageTitle: 'Terms & Disclaimer',
  description:
    'Terms of service, content ownership, and independent consultancy disclaimer for Property Bank Real Estate (citihousingbusiness.com) Faisalabad.',
  canonicalPath: '/terms/',
  noindex: true,
});

export default function TermsPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <div className="bg-white border border-stoneCream-200 rounded-3xl p-6 sm:p-8 space-y-4 text-xs sm:text-sm text-slate-700 leading-relaxed">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h1 className="font-serif text-2xl sm:text-3xl font-bold text-emeraldDeep-950">Terms &amp; Disclaimer</h1>
          <span className="text-xs font-bold text-brassGold-700 bg-brassGold-50 px-3 py-1 rounded-full">
            Last Updated: {RATES_LAST_CHECKED}
          </span>
        </div>
        <p>
          <strong>Independent Consultancy Notice:</strong> {BUSINESS_IDENTITY.disclaimer} {BUSINESS_IDENTITY.legalDisclaimer}
        </p>
        <p>
          <strong>Ownership &amp; Content Rights:</strong> All original website copy, rate compilations, calculators, and curated listings published on {BUSINESS_IDENTITY.domain} belong exclusively to <strong>{BUSINESS_IDENTITY.owner}</strong> ({BUSINESS_IDENTITY.brandName}, Office 11 AA Commercial, Main Commercial Market, Citi Housing Samundri Road, Faisalabad).
        </p>
        <p>
          All plot asking ranges (e.g., 5 Marla PKR 42.5–85 Lac, 10 Marla PKR 73.5 Lac–1.25 Cr, 1 Kanal PKR 1.60–3.00 Cr), monthly rental benchmarks, installment schedules (including Sports Arena 2-year plans), monthly utility charges, and FDA registry notes are provided for informational planning with review dates. Any installment schedule or transfer fee must be confirmed in writing directly at the Citi Housing transfer office prior to token or biana payment.
        </p>
      </div>
    </div>
  );
}
