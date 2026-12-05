import type { Metadata } from 'next';
import { BUSINESS_IDENTITY, buildRouteMetadata } from '@/lib/constants';
import { RATES_LAST_CHECKED } from '@/lib/rates-data';

export const metadata: Metadata = buildRouteMetadata({
  pageTitle: 'Privacy Policy',
  description:
    'Privacy policy for Property Bank Real Estate (citihousingbusiness.com), Asif Sadiq, Office 11 AA Commercial, Citi Housing Samundri Road, Faisalabad.',
  canonicalPath: '/privacy/',
  noindex: true,
});

export default function PrivacyPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <div className="bg-white border border-stoneCream-200 rounded-3xl p-6 sm:p-8 space-y-4 text-xs sm:text-sm text-slate-700 leading-relaxed">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h1 className="font-serif text-2xl sm:text-3xl font-bold text-emeraldDeep-950">Privacy Policy</h1>
          <span className="text-xs font-bold text-brassGold-700 bg-brassGold-50 px-3 py-1 rounded-full">
            Last Updated: {RATES_LAST_CHECKED}
          </span>
        </div>
        <p>
          {BUSINESS_IDENTITY.brandName} ({BUSINESS_IDENTITY.siteUrl}), established in {BUSINESS_IDENTITY.establishedYear} and owned exclusively by <strong>{BUSINESS_IDENTITY.owner}</strong> ({BUSINESS_IDENTITY.address}), respects client confidentiality and privacy.
        </p>
        <p>
          Information submitted voluntarily through buyer requirement forms, plot inquiry forms, token verification slips, or new property alert subscriptions (such as your name, WhatsApp/phone number, block/size preferences, and optional payment slip images) is used strictly to respond to your real estate inquiry and verify society transfer documentation.
        </p>
        <p>
          Public visitors cannot post property listings directly to this portal — all inventory is curated and verified exclusively by Property Bank Real Estate. We never sell, rent, or distribute client contact numbers to third-party marketing brokers.
        </p>
        <p>
          To inspect, update, or request deletion of your submitted inquiry or alert record, contact <strong>{BUSINESS_IDENTITY.owner}</strong> 24/7 via WhatsApp/Phone at <strong>{BUSINESS_IDENTITY.phoneDisplay}</strong>, email <strong>{BUSINESS_IDENTITY.email}</strong>, or visit our office Mon–Sat 11:00 AM–7:00 PM (closed Sunday &amp; 25 December).
        </p>
      </div>
    </div>
  );
}
