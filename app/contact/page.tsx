import type { Metadata } from 'next';
import { Phone, Mail, MapPin, Star, ExternalLink, Clock } from 'lucide-react';
import { BUSINESS_IDENTITY, buildRouteMetadata } from '@/lib/constants';
import RequirementForm from '@/components/RequirementForm';
import PropertyMapBox from '@/components/PropertyMapBox';
import { buildBreadcrumbJsonLd } from '@/lib/seo-schema';

const PAGE_DESC =
  'Visit Property Bank Real Estate Faisalabad at Citi Housing, Samundri Rd, A Faisalabad, 38000, Pakistan (83JH+RX). Open 24 hours • +92 302 8658450.';

export const metadata: Metadata = buildRouteMetadata({
  pageTitle: 'Contact Us — Samundri Rd Desk',
  description: PAGE_DESC,
  canonicalPath: '/contact/',
});

export default function ContactPage() {
  const breadcrumbSchema = buildBreadcrumbJsonLd([
    { name: 'Home', url: '/' },
    { name: 'Contact', url: '/contact/' },
  ]);

  return (
    <div className="max-w-6xl mx-auto px-3 sm:px-6 py-8 space-y-6">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema).replace(/</g, '\\u003c') }}
      />

      <section className="bg-white border border-stoneCream-200 rounded-3xl p-5 sm:p-8 space-y-5">
        <h1 className="font-serif text-2xl sm:text-3xl font-bold text-emeraldDeep-950">
          Contact Property Bank Real Estate Faisalabad
        </h1>
        <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
          {BUSINESS_IDENTITY.disclaimer} Visit us or message <strong>{BUSINESS_IDENTITY.owner}</strong> 24 hours a day (Sunday–Saturday) for live plot rates, ledger verification, and unedited street video walkthroughs across Citi Housing Faisalabad.
        </p>

        <h2 className="font-serif text-lg font-bold text-emeraldDeep-950 pt-1">
          Verified Google Business Profile NAP &amp; Helpline
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-1 text-xs sm:text-sm">
          <div className="p-4 rounded-2xl bg-stoneCream-50 border border-stoneCream-200 space-y-1">
            <div className="font-bold text-slate-500 text-[11px] uppercase">Phone &amp; WhatsApp</div>
            <a href={`tel:${BUSINESS_IDENTITY.phoneTel}`} className="font-extrabold text-emeraldDeep-950 flex items-center gap-2 text-base">
              <Phone className="w-4 h-4 text-brassGold-600" />
              <span>{BUSINESS_IDENTITY.phoneDisplay}</span>
            </a>
            <p className="text-[11px] text-emerald-700 font-semibold">Direct Call &amp; WhatsApp Desk</p>
          </div>

          <div className="p-4 rounded-2xl bg-stoneCream-50 border border-stoneCream-200 space-y-1">
            <div className="font-bold text-slate-500 text-[11px] uppercase">Email</div>
            <a href={`mailto:${BUSINESS_IDENTITY.email}`} className="font-bold text-emeraldDeep-950 flex items-center gap-2 break-all">
              <Mail className="w-4 h-4 text-brassGold-600 flex-shrink-0" />
              <span>{BUSINESS_IDENTITY.email}</span>
            </a>
          </div>

          <div className="p-4 rounded-2xl bg-stoneCream-50 border border-stoneCream-200 space-y-1">
            <div className="font-bold text-slate-500 text-[11px] uppercase">Hours (Sun–Sat)</div>
            <div className="font-bold text-emeraldDeep-950 flex items-start gap-2">
              <Clock className="w-4 h-4 text-brassGold-600 flex-shrink-0 mt-0.5" />
              <div>
                <div>Open 24 hours</div>
                <div className="text-[11px] text-emerald-700 font-semibold mt-0.5">Sunday through Saturday</div>
              </div>
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-stoneCream-50 border border-stoneCream-200 space-y-1">
            <div className="font-bold text-slate-500 text-[11px] uppercase">Exact Office Address</div>
            <div className="font-bold text-emeraldDeep-950 flex items-start gap-2">
              <MapPin className="w-4 h-4 text-brassGold-600 flex-shrink-0 mt-0.5" />
              <div>
                <div>{BUSINESS_IDENTITY.address}</div>
                <div className="text-[11px] text-slate-600 font-semibold mt-0.5">Plus Code: {BUSINESS_IDENTITY.plusCode}</div>
              </div>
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
      </section>

      <section className="space-y-3">
        <h2 className="font-serif text-lg font-bold text-emeraldDeep-950 px-1">
          Directions to Property Bank Real Estate Faisalabad ({BUSINESS_IDENTITY.plusCode})
        </h2>
        <PropertyMapBox
          location={BUSINESS_IDENTITY.address}
          mapUrl={BUSINESS_IDENTITY.googleMapsUrl}
        />
      </section>

      <RequirementForm />
    </div>
  );
}
