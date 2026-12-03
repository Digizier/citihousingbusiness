import type { Metadata } from 'next';
import { BUSINESS_IDENTITY } from '@/lib/constants';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: 'Privacy Policy for Property Bank Real Estate (citihousingbusiness.com).',
  alternates: { canonical: '/privacy/' },
};

export default function PrivacyPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <div className="bg-white border border-stoneCream-200 rounded-3xl p-6 sm:p-8 space-y-4 text-xs sm:text-sm text-slate-700 leading-relaxed">
        <h1 className="font-serif text-2xl sm:text-3xl font-bold text-emeraldDeep-950">Privacy Policy</h1>
        <p>
          {BUSINESS_IDENTITY.brandName} ({BUSINESS_IDENTITY.siteUrl}) respects your privacy. Contact details (name, phone number, property preferences, and optional uploaded documents/screenshots) submitted through inquiry, requirement, listing, or property-alert forms are used exclusively to respond to your real estate request and verify property transactions.
        </p>
        <p>
          We do not sell or rent client contact numbers to third-party marketers. To request deletion of your submitted inquiry or property alert data, contact {BUSINESS_IDENTITY.owner} at {BUSINESS_IDENTITY.phoneDisplay} or {BUSINESS_IDENTITY.email}.
        </p>
      </div>
    </div>
  );
}
