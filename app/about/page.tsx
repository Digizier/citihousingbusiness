import type { Metadata } from 'next';
import Link from 'next/link';
import { Star, MapPin, Phone, ShieldCheck, ExternalLink } from 'lucide-react';
import { BUSINESS_IDENTITY } from '@/lib/constants';

export const metadata: Metadata = {
  title: 'About Property Bank Real Estate — Asif Sadiq Faisalabad',
  description:
    'About Property Bank Real Estate (Owner: Asif Sadiq), an independent property consultancy on Citi Housing Samundri Road, Faisalabad with 363+ Google reviews.',
  alternates: { canonical: '/about/' },
};

export default function AboutPage() {
  return (
    <div className="max-w-5xl mx-auto px-3 sm:px-6 py-8 space-y-6">
      <div className="bg-white border border-stoneCream-200 rounded-3xl p-6 sm:p-8 space-y-4">
        <div className="flex items-center gap-3">
          <img src="/logo.webp" alt="Property Bank Real Estate" className="w-16 h-16 object-contain" />
          <div>
            <span className="inline-flex items-center gap-1 text-xs font-bold text-brassGold-700">
              <ShieldCheck className="w-4 h-4" />
              {BUSINESS_IDENTITY.disclaimer}
            </span>
            <h1 className="font-serif text-2xl sm:text-3xl font-bold text-emeraldDeep-950 mt-1">
              About Property Bank Real Estate Faisalabad
            </h1>
          </div>
        </div>

        <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
          Led by <strong>{BUSINESS_IDENTITY.owner}</strong>, Property Bank Real Estate operates from <strong>{BUSINESS_IDENTITY.address}</strong>. We help local and overseas buyers, sellers, and investors navigate residential plots, designer houses, commercial properties, and plot files across Citi Housing Samundri Road and Sargodha Road.
        </p>

        <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
          We are an independent real estate consultancy and are not the official developer website of Citi Housing (Pvt) Ltd. Every deal goes through society ledger verification, allotment checking, and transparent written documentation before token payment.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
          <div className="p-4 rounded-2xl bg-stoneCream-50 border border-stoneCream-200">
            <div className="text-xs text-slate-500 font-bold uppercase">Google Business Rating</div>
            <div className="text-xl font-extrabold text-emeraldDeep-950 flex items-center gap-1.5 mt-1">
              <Star className="w-5 h-5 fill-brassGold-500 text-brassGold-500" />
              <span>4.5 ★ (363 Reviews)</span>
            </div>
            <a href={BUSINESS_IDENTITY.googleReviewUrl} target="_blank" rel="noopener noreferrer" className="text-xs font-bold text-emeraldDeep-800 inline-flex items-center gap-1 mt-1 hover:underline">
              <span>View on Google</span>
              <ExternalLink className="w-3 h-3" />
            </a>
          </div>

          <div className="p-4 rounded-2xl bg-stoneCream-50 border border-stoneCream-200">
            <div className="text-xs text-slate-500 font-bold uppercase">Office Location</div>
            <div className="text-xs font-bold text-emeraldDeep-950 mt-1 flex items-start gap-1.5">
              <MapPin className="w-4 h-4 text-brassGold-600 flex-shrink-0" />
              <span>{BUSINESS_IDENTITY.address}</span>
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-stoneCream-50 border border-stoneCream-200">
            <div className="text-xs text-slate-500 font-bold uppercase">Direct Helpline</div>
            <div className="text-lg font-extrabold text-emeraldDeep-950 mt-1 flex items-center gap-1.5">
              <Phone className="w-4 h-4 text-brassGold-600" />
              <a href={`tel:${BUSINESS_IDENTITY.phoneTel}`}>{BUSINESS_IDENTITY.phoneDisplay}</a>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap gap-3 pt-2">
          <a href={BUSINESS_IDENTITY.zameenUrl} target="_blank" rel="noopener noreferrer" className="px-4 py-2 rounded-xl bg-stoneCream-100 text-xs font-bold text-emeraldDeep-900">
            Zameen Agent Profile ↗
          </a>
          <a href={BUSINESS_IDENTITY.facebookUrl} target="_blank" rel="noopener noreferrer" className="px-4 py-2 rounded-xl bg-stoneCream-100 text-xs font-bold text-emeraldDeep-900">
            Facebook Page ↗
          </a>
          <Link href="/contact/" prefetch={false} className="px-4 py-2 rounded-xl bg-emeraldDeep-800 text-white text-xs font-bold">
            Visit or Contact Desk
          </Link>
        </div>
      </div>
    </div>
  );
}
