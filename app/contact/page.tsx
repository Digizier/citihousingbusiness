import type { Metadata } from 'next';
import { Phone, Mail, MapPin, Star, ExternalLink, Clock } from 'lucide-react';
import { BUSINESS_IDENTITY } from '@/lib/constants';
import RequirementForm from '@/components/RequirementForm';

export const metadata: Metadata = {
  title: 'Contact Property Bank Real Estate — Citi Housing Samundri Road',
  description:
    'Visit Property Bank Real Estate (Since 2017) at Office 11 AA Commercial, Main Commercial Market, Citi Housing Samundri Road. Mon–Sat 11 AM–7 PM • 24/7 WhatsApp 0302 8658450.',
  alternates: { canonical: '/contact/' },
};

export default function ContactPage() {
  return (
    <div className="max-w-6xl mx-auto px-3 sm:px-6 py-8 space-y-6">
      <div className="bg-white border border-stoneCream-200 rounded-3xl p-5 sm:p-8 space-y-5">
        <h1 className="font-serif text-2xl sm:text-3xl font-bold text-emeraldDeep-950">
          Contact Property Bank Real Estate — Samundri Road Office
        </h1>
        <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
          {BUSINESS_IDENTITY.disclaimer} Visit our office in person Monday through Saturday or message <strong>{BUSINESS_IDENTITY.owner}</strong> 24/7 on WhatsApp for live rates, plot verification, and unedited street video walkthroughs.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-1 text-xs sm:text-sm">
          <div className="p-4 rounded-2xl bg-stoneCream-50 border border-stoneCream-200 space-y-1">
            <div className="font-bold text-slate-500 text-[11px] uppercase">24/7 Phone &amp; WhatsApp</div>
            <a href={`tel:${BUSINESS_IDENTITY.phoneTel}`} className="font-extrabold text-emeraldDeep-950 flex items-center gap-2 text-base">
              <Phone className="w-4 h-4 text-brassGold-600" />
              <span>{BUSINESS_IDENTITY.phoneDisplay}</span>
            </a>
            <p className="text-[11px] text-emerald-700 font-semibold">24 Hours Call &amp; WhatsApp Desk</p>
          </div>

          <div className="p-4 rounded-2xl bg-stoneCream-50 border border-stoneCream-200 space-y-1">
            <div className="font-bold text-slate-500 text-[11px] uppercase">Email</div>
            <a href={`mailto:${BUSINESS_IDENTITY.email}`} className="font-bold text-emeraldDeep-950 flex items-center gap-2 break-all">
              <Mail className="w-4 h-4 text-brassGold-600 flex-shrink-0" />
              <span>{BUSINESS_IDENTITY.email}</span>
            </a>
          </div>

          <div className="p-4 rounded-2xl bg-stoneCream-50 border border-stoneCream-200 space-y-1">
            <div className="font-bold text-slate-500 text-[11px] uppercase">Office Hours (Walk-In)</div>
            <div className="font-bold text-emeraldDeep-950 flex items-start gap-2">
              <Clock className="w-4 h-4 text-brassGold-600 flex-shrink-0 mt-0.5" />
              <div>
                <div>Mon–Sat: 11:00 AM – 7:00 PM</div>
                <div className="text-[11px] text-amber-700 font-semibold mt-0.5">Closed Sunday &amp; 25 December</div>
              </div>
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-stoneCream-50 border border-stoneCream-200 space-y-1">
            <div className="font-bold text-slate-500 text-[11px] uppercase">Exact Office Address</div>
            <div className="font-bold text-emeraldDeep-950 flex items-start gap-2">
              <MapPin className="w-4 h-4 text-brassGold-600 flex-shrink-0 mt-0.5" />
              <span>{BUSINESS_IDENTITY.address}</span>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap gap-3 pt-1">
          <a href={BUSINESS_IDENTITY.googleReviewUrl} target="_blank" rel="noopener noreferrer" className="min-h-[44px] inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-brassGold-100 text-brassGold-700 text-xs font-extrabold">
            <Star className="w-3.5 h-3.5 fill-brassGold-500" />
            <span>4.5★ (363 Google Reviews)</span>
            <ExternalLink className="w-3 h-3" />
          </a>
          <a href={BUSINESS_IDENTITY.googleMapsUrl} target="_blank" rel="noopener noreferrer" className="min-h-[44px] inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-emeraldDeep-800 text-white text-xs font-bold">
            <MapPin className="w-3.5 h-3.5 text-brassGold-300" />
            <span>Open Directions in Google Maps</span>
          </a>
        </div>
      </div>

      {/* Embedded Google Map for Office 11 AA Commercial */}
      <div className="bg-white border border-stoneCream-200 rounded-3xl p-4 sm:p-6 shadow-sm space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-serif text-lg sm:text-xl font-bold text-emeraldDeep-950">
            Office Location Map — Main Commercial Market, Samundri Road
          </h2>
          <span className="text-xs font-semibold text-slate-600">Office 11 AA Commercial</span>
        </div>
        <div className="w-full h-[300px] sm:h-[360px] rounded-2xl overflow-hidden border border-stoneCream-200 bg-stoneCream-100">
          <iframe
            title="Property Bank Real Estate Office 11 AA Commercial Citi Housing Samundri Road Map"
            src={BUSINESS_IDENTITY.googleMapsEmbedUrl}
            width="100%"
            height="360"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="w-full h-full border-0"
          />
        </div>
      </div>

      <RequirementForm />
    </div>
  );
}
