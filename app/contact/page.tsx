import type { Metadata } from 'next';
import { Phone, Mail, MapPin, Star, ExternalLink } from 'lucide-react';
import { BUSINESS_IDENTITY } from '@/lib/constants';
import RequirementForm from '@/components/RequirementForm';
import PropertyMapBox from '@/components/PropertyMapBox';

export const metadata: Metadata = {
  title: 'Contact Property Bank Real Estate — Citi Housing Samundri Road',
  description:
    'Contact Asif Sadiq at Property Bank Real Estate, Citi Housing Samundri Road, Faisalabad. Call or WhatsApp 0302 8658450.',
  alternates: { canonical: '/contact/' },
};

export default function ContactPage() {
  return (
    <div className="max-w-6xl mx-auto px-3 sm:px-6 py-8 space-y-6">
      <div className="bg-white border border-stoneCream-200 rounded-3xl p-5 sm:p-8 space-y-4">
        <h1 className="font-serif text-2xl sm:text-3xl font-bold text-emeraldDeep-950">
          Contact Property Bank Real Estate — Faisalabad
        </h1>
        <p className="text-xs sm:text-sm text-slate-600">{BUSINESS_IDENTITY.disclaimer}</p>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2 text-xs sm:text-sm">
          <div className="p-4 rounded-2xl bg-stoneCream-50 border border-stoneCream-200 space-y-1">
            <div className="font-bold text-slate-500 text-[11px] uppercase">Phone &amp; WhatsApp Business</div>
            <a href={`tel:${BUSINESS_IDENTITY.phoneTel}`} className="font-extrabold text-emeraldDeep-950 flex items-center gap-2 text-base">
              <Phone className="w-4 h-4 text-brassGold-600" />
              <span>{BUSINESS_IDENTITY.phoneDisplay}</span>
            </a>
          </div>

          <div className="p-4 rounded-2xl bg-stoneCream-50 border border-stoneCream-200 space-y-1">
            <div className="font-bold text-slate-500 text-[11px] uppercase">Email</div>
            <a href={`mailto:${BUSINESS_IDENTITY.email}`} className="font-bold text-emeraldDeep-950 flex items-center gap-2 break-all">
              <Mail className="w-4 h-4 text-brassGold-600 flex-shrink-0" />
              <span>{BUSINESS_IDENTITY.email}</span>
            </a>
          </div>

          <div className="p-4 rounded-2xl bg-stoneCream-50 border border-stoneCream-200 space-y-1">
            <div className="font-bold text-slate-500 text-[11px] uppercase">Office Address</div>
            <div className="font-bold text-emeraldDeep-950 flex items-start gap-2">
              <MapPin className="w-4 h-4 text-brassGold-600 flex-shrink-0 mt-0.5" />
              <span>{BUSINESS_IDENTITY.address}</span>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap gap-3 pt-1">
          <a href={BUSINESS_IDENTITY.googleReviewUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-brassGold-100 text-brassGold-700 text-xs font-extrabold">
            <Star className="w-3.5 h-3.5 fill-brassGold-500" />
            <span>4.5★ (363 Google Reviews)</span>
            <ExternalLink className="w-3 h-3" />
          </a>
        </div>
      </div>

      <RequirementForm />
      <PropertyMapBox location={BUSINESS_IDENTITY.address} mapUrl={BUSINESS_IDENTITY.googleMapsUrl} />
    </div>
  );
}
