'use client';

import React from 'react';
import Link from 'next/link';
import { Phone, Mail, MapPin, Star, ExternalLink } from 'lucide-react';
import { SiteSettings } from '@/lib/types';
import { BUSINESS_IDENTITY } from '@/lib/constants';
import { trackEvent } from '@/lib/analytics';

export default function Footer({ settings }: { settings: SiteSettings | null }) {
  const siteName = settings?.site_name || BUSINESS_IDENTITY.brandName;
  const phone = settings?.phones || BUSINESS_IDENTITY.phoneDisplay;
  const telHref = `tel:${phone.replace(/[^0-9+]/g, '') || BUSINESS_IDENTITY.phoneTel}`;
  const email = settings?.email || BUSINESS_IDENTITY.email;
  const address = settings?.address || BUSINESS_IDENTITY.address;
  const mapsUrl = settings?.google_maps_url || BUSINESS_IDENTITY.googleMapsUrl;
  const reviewUrl = settings?.google_review_url || BUSINESS_IDENTITY.googleReviewUrl;
  const fbUrl = settings?.facebook_url || BUSINESS_IDENTITY.facebookUrl;
  const zameenUrl = settings?.zameen_url || BUSINESS_IDENTITY.zameenUrl;

  return (
    <footer className="bg-emeraldDeep-950 text-stoneCream-200 pt-10 pb-24 md:pb-8 border-t border-emeraldDeep-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-6 pb-6 border-b border-emeraldDeep-800/80">
          {/* Brand & NAP */}
          <div className="lg:col-span-4 space-y-3">
            <div className="flex items-center gap-3">
              <img
                src="/logo.webp"
                alt="Property Bank Real Estate"
                width={48}
                height={48}
                className="w-12 h-12 object-contain flex-shrink-0"
              />
              <div className="min-w-0">
                <div className="font-extrabold text-white text-base tracking-tight leading-tight">
                  {siteName}
                </div>
                <div className="text-[11px] font-bold text-brassGold-300 mt-0.5">
                  Owner: {BUSINESS_IDENTITY.owner} • Since {BUSINESS_IDENTITY.establishedYear}
                </div>
              </div>
            </div>
            <p className="text-xs text-stoneCream-200/80 leading-relaxed">
              {BUSINESS_IDENTITY.disclaimer}
            </p>
            <div className="flex flex-wrap items-center gap-2 pt-1">
              <a
                href={reviewUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emeraldDeep-900 border border-emeraldDeep-700 text-xs font-bold text-brassGold-300 hover:border-brassGold-400 transition-colors"
              >
                <Star className="w-3.5 h-3.5 fill-brassGold-300" />
                <span>4.5★ (363 Google Reviews)</span>
              </a>
              <a
                href={zameenUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-emeraldDeep-900 border border-emeraldDeep-700 text-[11px] font-semibold text-white hover:border-brassGold-400"
              >
                <span>Zameen</span>
                <ExternalLink className="w-3 h-3" />
              </a>
              <a
                href={fbUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-emeraldDeep-900 border border-emeraldDeep-700 text-[11px] font-semibold text-white hover:border-brassGold-400"
              >
                <span>Facebook</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </div>

          {/* 2-Column Mobile Quick Links */}
          <div className="lg:col-span-5 grid grid-cols-2 gap-4">
            <div>
              <h2 className="text-xs font-extrabold uppercase tracking-wider text-white mb-2.5">
                Phases &amp; Listings
              </h2>
              <ul className="space-y-1 text-xs text-stoneCream-200/80">
                <li><Link href="/plots-for-sale-citi-housing-faisalabad/" prefetch={false} className="inline-block py-1 hover:text-brassGold-300">Plots for Sale</Link></li>
                <li><Link href="/houses-for-sale-citi-housing-faisalabad/" prefetch={false} className="inline-block py-1 hover:text-brassGold-300">Houses &amp; Villas</Link></li>
                <li><Link href="/commercial-plots-citi-housing-faisalabad/" prefetch={false} className="inline-block py-1 hover:text-brassGold-300">Commercial Plots</Link></li>
                <li><Link href="/houses-for-rent-citi-housing-faisalabad/" prefetch={false} className="inline-block py-1 hover:text-brassGold-300">Houses for Rent</Link></li>
                <li><Link href="/properties/" prefetch={false} className="inline-block py-1 hover:text-brassGold-300">All Properties &amp; Flats</Link></li>
                <li><Link href="/flash-deals/" prefetch={false} className="inline-block py-1 hover:text-brassGold-300">Flash Deals</Link></li>
                <li><Link href="/citi-housing-faisalabad-block-rates/" prefetch={false} className="inline-block py-1 hover:text-brassGold-300">2026 Block Rates</Link></li>
                <li><Link href="/samundri-road-plots/" prefetch={false} className="inline-block py-1 hover:text-brassGold-300">Samundri Road Hub</Link></li>
                <li><Link href="/phase-1-sargodha-road-plots-for-sale/" prefetch={false} className="inline-block py-1 hover:text-brassGold-300">Phase 1 Sargodha Rd</Link></li>
                <li><Link href="/phase-2-sargodha-road-file-rates/" prefetch={false} className="inline-block py-1 hover:text-brassGold-300">Phase 2 File Rates</Link></li>
                <li><Link href="/samundri-road-glow-park-block/" prefetch={false} className="inline-block py-1 hover:text-brassGold-300">Glow Park (B Block Ext)</Link></li>
                <li><Link href="/samundri-road-sports-arena-block/" prefetch={false} className="inline-block py-1 hover:text-brassGold-300">Sports Arena Block</Link></li>
                <li><Link href="/samundri-road-executive-block/" prefetch={false} className="inline-block py-1 hover:text-brassGold-300">Executive Block</Link></li>
              </ul>
            </div>
            <div>
              <h2 className="text-xs font-extrabold uppercase tracking-wider text-white mb-2.5">
                Services &amp; Tools
              </h2>
              <ul className="space-y-1 text-xs text-stoneCream-200/80">
                <li><Link href="/services/file-check-transfer/" prefetch={false} className="inline-block py-1 hover:text-brassGold-300">File Check &amp; FDA</Link></li>
                <li><Link href="/services/how-to-buy-plot-citi-housing/" prefetch={false} className="inline-block py-1 hover:text-brassGold-300">How to Buy Guide</Link></li>
                <li><Link href="/services/overseas-desk/" prefetch={false} className="inline-block py-1 hover:text-brassGold-300">Overseas Desk</Link></li>
                <li><Link href="/society-maps/" prefetch={false} className="inline-block py-1 hover:text-brassGold-300">Society Location &amp; Maps</Link></li>
                <li><Link href="/plotfinder/" prefetch={false} className="inline-block py-1 hover:text-brassGold-300">Interactive Plot Finder</Link></li>
                <li><Link href="/tools/investment-calculator/" prefetch={false} className="inline-block py-1 hover:text-brassGold-300">ROI Calculator</Link></li>
                <li><Link href="/tools/construction-cost-calculator/" prefetch={false} className="inline-block py-1 hover:text-brassGold-300">Construction Cost</Link></li>
                <li><Link href="/tools/home-loan-calculator/" prefetch={false} className="inline-block py-1 hover:text-brassGold-300">Home Loan Calculator</Link></li>
                <li><Link href="/tools/area-unit-converter/" prefetch={false} className="inline-block py-1 hover:text-brassGold-300">Marla &amp; Sq Ft Converter</Link></li>
                <li><Link href="/tools/land-records/" prefetch={false} className="inline-block py-1 hover:text-brassGold-300">PLRA &amp; FDA Land Records</Link></li>
                <li><Link href="/best-housing-societies-faisalabad/" prefetch={false} className="inline-block py-1 hover:text-brassGold-300">Society Comparison</Link></li>
              </ul>
            </div>
          </div>

          {/* Exact NAP Office Contact */}
          <div className="lg:col-span-3 space-y-2.5 text-xs">
            <h2 className="text-xs font-extrabold uppercase tracking-wider text-white mb-2">
              Office &amp; Helpline
            </h2>
            <div className="flex items-start gap-2 text-stoneCream-200/85">
              <MapPin className="w-4 h-4 text-brassGold-400 flex-shrink-0 mt-0.5" />
              <div className="min-w-0">
                <div className="break-words">{address}</div>
                <div className="text-[10px] text-stoneCream-200/65 mt-0.5">Plus Code: {BUSINESS_IDENTITY.plusCode}</div>
              </div>
            </div>
            <div className="text-[11px] text-brassGold-300 font-semibold leading-relaxed">
              {settings?.office_hours || BUSINESS_IDENTITY.officeHours}
            </div>
            <div className="flex items-center gap-2">
              <Phone className="w-4 h-4 text-brassGold-400 flex-shrink-0" />
              <a
                href={telHref}
                onClick={() => trackEvent('call', { id: 'footer', title: 'Footer Call' })}
                className="font-bold text-white hover:text-brassGold-300"
              >
                {phone}
              </a>
            </div>
            <div className="flex items-center gap-2">
              <Mail className="w-4 h-4 text-brassGold-400 flex-shrink-0" />
              <a href={`mailto:${email}`} className="text-stoneCream-200/85 hover:text-white break-all">
                {email}
              </a>
            </div>
            <div className="pt-1 flex flex-wrap gap-2">
              <a
                href={mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-3 py-1.5 rounded-lg bg-brassGold-500 text-emeraldDeep-950 font-extrabold text-[11px] hover:bg-brassGold-400"
              >
                Directions on Google Maps
              </a>
              <Link
                href="/contact/"
                prefetch={false}
                className="px-3 py-1.5 rounded-lg bg-emeraldDeep-900 border border-emeraldDeep-700 text-white font-bold text-[11px] hover:border-brassGold-400"
              >
                Contact Desk
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom Disclaimer & Legal Links */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-[11px] text-stoneCream-200/70">
          <p className="max-w-3xl leading-relaxed">
            © 2026 {siteName}. {BUSINESS_IDENTITY.legalDisclaimer}
          </p>
          <div className="flex items-center gap-4 flex-shrink-0">
            <Link href="/about/" prefetch={false} className="py-2 inline-block hover:text-white">About</Link>
            <Link href="/faqs/" prefetch={false} className="py-2 inline-block hover:text-white">FAQs</Link>
            <Link href="/privacy/" prefetch={false} className="py-2 inline-block hover:text-white">Privacy</Link>
            <Link href="/terms/" prefetch={false} className="py-2 inline-block hover:text-white">Terms</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
