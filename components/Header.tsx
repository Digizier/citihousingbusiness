'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  Phone,
  Menu,
  X,
  ChevronDown,
  MapPin,
  Star,
  MessageCircle,
} from 'lucide-react';
import { SiteSettings } from '@/lib/types';
import { BUSINESS_IDENTITY } from '@/lib/constants';
import { buildWhatsAppHref } from '@/lib/utils';
import { trackEvent } from '@/lib/analytics';

interface HeaderProps {
  settings: SiteSettings | null;
  mobileMenuOpen: boolean;
  onMobileMenuToggle: (open: boolean) => void;
}

export default function Header({
  settings,
  mobileMenuOpen,
  onMobileMenuToggle,
}: HeaderProps) {
  const [openDropdown, setOpenDropdown] = useState<'listings' | 'phases' | 'services' | null>(null);

  const phone = settings?.phones || BUSINESS_IDENTITY.phoneDisplay;
  const telHref = `tel:${phone.replace(/[^0-9+]/g, '') || BUSINESS_IDENTITY.phoneTel}`;
  const waHref = buildWhatsAppHref(
    'Assalam-o-Alaikum Property Bank, I would like information about Citi Housing Faisalabad.',
    settings?.whatsapp
  );
  const mapsHref = settings?.google_maps_url || BUSINESS_IDENTITY.googleMapsUrl;
  const reviewHref = settings?.google_review_url || BUSINESS_IDENTITY.googleReviewUrl;

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-stoneCream-200 shadow-sm">
      {/* Desktop Utility Strip */}
      <div className="hidden lg:block bg-emeraldDeep-900 text-stoneCream-100 text-xs py-1.5 px-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
          <div className="flex items-center gap-5">
            <span className="text-brassGold-300 font-semibold">
              {BUSINESS_IDENTITY.disclaimer}
            </span>
          </div>
          <div className="flex items-center gap-5">
            <a
              href={telHref}
              onClick={() => trackEvent('call', { id: 'header', title: 'Header Call' })}
              className="flex items-center gap-1.5 hover:text-brassGold-300 font-bold transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-brassGold-400" />
              <span>{phone}</span>
            </a>
            <a
              href={mapsHref}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1 hover:text-white transition-colors"
            >
              <MapPin className="w-3.5 h-3.5 text-brassGold-400" />
              <span>Citi Housing, Samundri Rd, A (83JH+RX)</span>
            </a>
            <a
              href={reviewHref}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1 text-brassGold-300 hover:text-brassGold-200 font-semibold transition-colors"
            >
              <Star className="w-3.5 h-3.5 fill-brassGold-300" />
              <span>4.5★ (363 Google Reviews)</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Header Row */}
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-[72px] gap-2">
          {/* Transparent Logo + Business Identity (no extra text under logo image) */}
          <Link
            href="/"
            prefetch={false}
            aria-label="Property Bank Real Estate — Citi Housing Faisalabad Homepage"
            className="flex items-center gap-2.5 min-w-0 group"
          >
            <div className="w-11 h-11 sm:w-12 sm:h-12 flex-shrink-0">
              <img
                src="/logo.webp"
                alt="Property Bank Real Estate"
                width={48}
                height={48}
                className="w-full h-full object-contain"
              />
            </div>
            <div className="flex flex-col min-w-0">
              <span className="text-sm sm:text-base md:text-lg font-extrabold tracking-tight text-emeraldDeep-950 leading-none truncate group-hover:text-emeraldDeep-700 transition-colors">
                Property Bank
              </span>
              <span className="text-[10px] sm:text-xs font-bold text-brassGold-600 tracking-wide uppercase truncate mt-1">
                Citi Housing Specialist
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav aria-label="Main Navigation" className="hidden lg:flex items-center gap-1 text-sm font-semibold text-emeraldDeep-900">
            <Link href="/" prefetch={false} className="px-3 py-2 rounded-xl hover:bg-stoneCream-100 transition-colors">
              Home
            </Link>

            {/* Listings Dropdown (always in SSR DOM for crawler discovery, shown via CSS hover/focus or click) */}
            <div
              className="relative group"
              onMouseEnter={() => setOpenDropdown('listings')}
              onMouseLeave={() => setOpenDropdown(null)}
            >
              <button
                type="button"
                aria-expanded={openDropdown === 'listings'}
                onClick={() => setOpenDropdown(openDropdown === 'listings' ? null : 'listings')}
                className="flex items-center gap-1 px-3 py-2 rounded-xl hover:bg-stoneCream-100 transition-colors"
              >
                <span>Listings</span>
                <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
              </button>
              <div
                className={`absolute top-full left-0 pt-1 z-50 transition-all duration-150 ${
                  openDropdown === 'listings'
                    ? 'visible opacity-100 pointer-events-auto'
                    : 'invisible opacity-0 pointer-events-none group-hover:visible group-hover:opacity-100 group-hover:pointer-events-auto group-focus-within:visible group-focus-within:opacity-100 group-focus-within:pointer-events-auto'
                }`}
              >
                <div className="w-64 bg-white rounded-2xl shadow-xl border border-stoneCream-200 py-2">
                  <Link href="/plots-for-sale-citi-housing-faisalabad/" prefetch={false} onClick={() => setOpenDropdown(null)} className="block px-4 py-2.5 text-xs font-semibold hover:bg-stoneCream-50 hover:text-emeraldDeep-800">
                    Plots for Sale (5M, 7M, 10M, 1K)
                  </Link>
                  <Link href="/houses-for-sale-citi-housing-faisalabad/" prefetch={false} onClick={() => setOpenDropdown(null)} className="block px-4 py-2.5 text-xs font-semibold hover:bg-stoneCream-50 hover:text-emeraldDeep-800">
                    Houses &amp; Designer Villas
                  </Link>
                  <Link href="/commercial-plots-citi-housing-faisalabad/" prefetch={false} onClick={() => setOpenDropdown(null)} className="block px-4 py-2.5 text-xs font-semibold hover:bg-stoneCream-50 hover:text-emeraldDeep-800">
                    Commercial Plots &amp; Shops
                  </Link>
                  <Link href="/houses-for-rent-citi-housing-faisalabad/" prefetch={false} onClick={() => setOpenDropdown(null)} className="block px-4 py-2.5 text-xs font-semibold hover:bg-stoneCream-50 hover:text-emeraldDeep-800">
                    Houses &amp; Portions for Rent
                  </Link>
                  <Link href="/properties/" prefetch={false} onClick={() => setOpenDropdown(null)} className="block px-4 py-2.5 text-xs font-semibold hover:bg-stoneCream-50 hover:text-emeraldDeep-800">
                    All Properties &amp; Apartments
                  </Link>
                  <Link href="/flash-deals/" prefetch={false} onClick={() => setOpenDropdown(null)} className="block px-4 py-2.5 text-xs font-bold text-brassGold-700 hover:bg-brassGold-50">
                    Flash Deals &amp; Urgent Offers
                  </Link>
                </div>
              </div>
            </div>

            {/* Phase Guides Dropdown */}
            <div
              className="relative group"
              onMouseEnter={() => setOpenDropdown('phases')}
              onMouseLeave={() => setOpenDropdown(null)}
            >
              <button
                type="button"
                aria-expanded={openDropdown === 'phases'}
                onClick={() => setOpenDropdown(openDropdown === 'phases' ? null : 'phases')}
                className="flex items-center gap-1 px-3 py-2 rounded-xl hover:bg-stoneCream-100 transition-colors"
              >
                <span>Phases &amp; Rates</span>
                <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
              </button>
              <div
                className={`absolute top-full left-0 pt-1 z-50 transition-all duration-150 ${
                  openDropdown === 'phases'
                    ? 'visible opacity-100 pointer-events-auto'
                    : 'invisible opacity-0 pointer-events-none group-hover:visible group-hover:opacity-100 group-hover:pointer-events-auto group-focus-within:visible group-focus-within:opacity-100 group-focus-within:pointer-events-auto'
                }`}
              >
                <div className="w-72 bg-white rounded-2xl shadow-xl border border-stoneCream-200 py-2">
                  <Link href="/citi-housing-faisalabad-block-rates/" prefetch={false} onClick={() => setOpenDropdown(null)} className="block px-4 py-2.5 text-xs font-bold text-emeraldDeep-800 hover:bg-stoneCream-50">
                    All Block Rates Index (2026)
                  </Link>
                  <Link href="/samundri-road-plots/" prefetch={false} onClick={() => setOpenDropdown(null)} className="block px-4 py-2 text-xs font-bold hover:bg-stoneCream-50">
                    Samundri Road Plots Hub (A–F, Glow, Sports, Exec)
                  </Link>
                  <Link href="/phase-1-sargodha-road-plots-for-sale/" prefetch={false} onClick={() => setOpenDropdown(null)} className="block px-4 py-2 text-xs font-semibold hover:bg-stoneCream-50">
                    Phase 1 Sargodha Road (Blocks A–G)
                  </Link>
                  <Link href="/phase-2-sargodha-road-file-rates/" prefetch={false} onClick={() => setOpenDropdown(null)} className="block px-4 py-2 text-xs font-semibold hover:bg-stoneCream-50">
                    Phase 2 Sargodha Road (Blocks AA–EE)
                  </Link>
                  <Link href="/samundri-road-glow-park-block/" prefetch={false} onClick={() => setOpenDropdown(null)} className="block px-4 py-2 text-xs font-semibold hover:bg-stoneCream-50">
                    Samundri Rd — Glow Park (B Block Ext)
                  </Link>
                  <Link href="/samundri-road-sports-arena-block/" prefetch={false} onClick={() => setOpenDropdown(null)} className="block px-4 py-2 text-xs font-semibold hover:bg-stoneCream-50">
                    Samundri Rd — Sports Arena (2-Yr Plan)
                  </Link>
                  <Link href="/samundri-road-executive-block/" prefetch={false} onClick={() => setOpenDropdown(null)} className="block px-4 py-2 text-xs font-semibold hover:bg-stoneCream-50">
                    Samundri Rd — Executive Block
                  </Link>
                </div>
              </div>
            </div>

            {/* Services & Tools Dropdown */}
            <div
              className="relative group"
              onMouseEnter={() => setOpenDropdown('services')}
              onMouseLeave={() => setOpenDropdown(null)}
            >
              <button
                type="button"
                aria-expanded={openDropdown === 'services'}
                onClick={() => setOpenDropdown(openDropdown === 'services' ? null : 'services')}
                className="flex items-center gap-1 px-3 py-2 rounded-xl hover:bg-stoneCream-100 transition-colors"
              >
                <span>Services &amp; Tools</span>
                <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
              </button>
              <div
                className={`absolute top-full left-0 pt-1 z-50 transition-all duration-150 ${
                  openDropdown === 'services'
                    ? 'visible opacity-100 pointer-events-auto'
                    : 'invisible opacity-0 pointer-events-none group-hover:visible group-hover:opacity-100 group-hover:pointer-events-auto group-focus-within:visible group-focus-within:opacity-100 group-focus-within:pointer-events-auto'
                }`}
              >
                <div className="w-72 bg-white rounded-2xl shadow-xl border border-stoneCream-200 py-2">
                  <Link href="/services/file-check-transfer/" prefetch={false} onClick={() => setOpenDropdown(null)} className="block px-4 py-2 text-xs font-semibold hover:bg-stoneCream-50">
                    File Check, Transfer &amp; FDA Status
                  </Link>
                  <Link href="/services/how-to-buy-plot-citi-housing/" prefetch={false} onClick={() => setOpenDropdown(null)} className="block px-4 py-2 text-xs font-semibold hover:bg-stoneCream-50">
                    How to Buy a Plot (7 Steps)
                  </Link>
                  <Link href="/services/overseas-desk/" prefetch={false} onClick={() => setOpenDropdown(null)} className="block px-4 py-2 text-xs font-semibold hover:bg-stoneCream-50">
                    Overseas Pakistani Desk
                  </Link>
                  <Link href="/society-maps/" prefetch={false} onClick={() => setOpenDropdown(null)} className="block px-4 py-2 text-xs font-semibold hover:bg-stoneCream-50">
                    Society Master Plans &amp; Maps
                  </Link>
                  <Link href="/plotfinder/" prefetch={false} onClick={() => setOpenDropdown(null)} className="block px-4 py-2 text-xs font-semibold hover:bg-stoneCream-50">
                    Interactive Plot Finder
                  </Link>
                  <Link href="/tools/investment-calculator/" prefetch={false} onClick={() => setOpenDropdown(null)} className="block px-4 py-2 text-xs font-semibold hover:bg-stoneCream-50">
                    Property Investment Calculator
                  </Link>
                  <Link href="/tools/construction-cost-calculator/" prefetch={false} onClick={() => setOpenDropdown(null)} className="block px-4 py-2 text-xs font-semibold hover:bg-stoneCream-50">
                    Construction Cost Calculator
                  </Link>
                  <Link href="/tools/home-loan-calculator/" prefetch={false} onClick={() => setOpenDropdown(null)} className="block px-4 py-2 text-xs font-semibold hover:bg-stoneCream-50">
                    Home Loan EMI Calculator
                  </Link>
                  <Link href="/tools/area-unit-converter/" prefetch={false} onClick={() => setOpenDropdown(null)} className="block px-4 py-2 text-xs font-semibold hover:bg-stoneCream-50">
                    Marla &amp; Kanal Area Converter
                  </Link>
                  <Link href="/tools/land-records/" prefetch={false} onClick={() => setOpenDropdown(null)} className="block px-4 py-2 text-xs font-semibold hover:bg-stoneCream-50">
                    PLRA Arazi &amp; Land Records Guide
                  </Link>
                  <Link href="/best-housing-societies-faisalabad/" prefetch={false} onClick={() => setOpenDropdown(null)} className="block px-4 py-2 text-xs font-semibold hover:bg-stoneCream-50">
                    Faisalabad Societies Comparison
                  </Link>
                </div>
              </div>
            </div>

            <Link href="/faqs/" prefetch={false} className="px-3 py-2 rounded-xl hover:bg-stoneCream-100 transition-colors">
              FAQs
            </Link>
            <Link href="/contact/" prefetch={false} className="px-3 py-2 rounded-xl hover:bg-stoneCream-100 transition-colors">
              Contact
            </Link>
          </nav>

          {/* Right CTAs & Mobile Hamburger */}
          <div className="flex items-center gap-2">
            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackEvent('whatsapp', { id: 'header-desktop', title: 'Header WhatsApp CTA' })}
              className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-gradient-to-r from-brassGold-500 to-brassGold-400 hover:from-brassGold-400 hover:to-brassGold-300 text-emeraldDeep-950 text-xs font-extrabold transition-colors shadow-sm min-h-[44px]"
            >
              <MessageCircle className="w-3.5 h-3.5" />
              <span>WhatsApp Advisor</span>
            </a>
            <a
              href={telHref}
              onClick={() => trackEvent('call', { id: 'header-mobile', title: 'Header Call Button' })}
              aria-label="Call Property Bank at 0302 8658450"
              className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-xl bg-stoneCream-100 text-emeraldDeep-900 border border-stoneCream-200"
            >
              <Phone className="w-4 h-4" />
            </a>
            <button
              type="button"
              onClick={() => onMobileMenuToggle(!mobileMenuOpen)}
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileMenuOpen}
              className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-xl bg-emeraldDeep-800 text-white"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Full Drawer (automatically hides MobileBottomNav via LayoutShell state) */}
      {mobileMenuOpen && (
        <div className="lg:hidden fixed inset-x-0 top-16 sm:top-[72px] bottom-0 z-50 bg-white overflow-y-auto border-t border-stoneCream-200 p-4 space-y-5">
          <p className="text-[11px] font-semibold text-emeraldDeep-800 bg-emeraldDeep-50 border border-emeraldDeep-100 rounded-xl px-3 py-2">
            {BUSINESS_IDENTITY.disclaimer}
          </p>

          <div className="grid grid-cols-2 gap-2 text-xs font-bold">
            <Link href="/" prefetch={false} onClick={() => onMobileMenuToggle(false)} className="p-3 rounded-xl bg-stoneCream-100 text-emeraldDeep-950">
              Home
            </Link>
            <Link href="/plots-for-sale-citi-housing-faisalabad/" prefetch={false} onClick={() => onMobileMenuToggle(false)} className="p-3 rounded-xl bg-stoneCream-100 text-emeraldDeep-950">
              Plots for Sale
            </Link>
            <Link href="/houses-for-sale-citi-housing-faisalabad/" prefetch={false} onClick={() => onMobileMenuToggle(false)} className="p-3 rounded-xl bg-stoneCream-100 text-emeraldDeep-950">
              Houses &amp; Villas
            </Link>
            <Link href="/flash-deals/" prefetch={false} onClick={() => onMobileMenuToggle(false)} className="p-3 rounded-xl bg-brassGold-100 text-brassGold-700">
              Flash Deals
            </Link>
            <Link href="/commercial-plots-citi-housing-faisalabad/" prefetch={false} onClick={() => onMobileMenuToggle(false)} className="p-3 rounded-xl bg-stoneCream-100 text-emeraldDeep-950">
              Commercial
            </Link>
            <Link href="/houses-for-rent-citi-housing-faisalabad/" prefetch={false} onClick={() => onMobileMenuToggle(false)} className="p-3 rounded-xl bg-stoneCream-100 text-emeraldDeep-950">
              Rentals
            </Link>
          </div>

          <div className="space-y-2">
            <div className="text-[11px] font-extrabold uppercase tracking-wider text-slate-500">
              Citi Housing Phases &amp; Rates
            </div>
            <div className="grid grid-cols-1 gap-1.5 text-xs font-semibold">
              <Link href="/citi-housing-faisalabad-block-rates/" prefetch={false} onClick={() => onMobileMenuToggle(false)} className="px-3 py-2.5 rounded-xl border border-stoneCream-200">
                All Block Rates Index 2026
              </Link>
              <Link href="/samundri-road-plots/" prefetch={false} onClick={() => onMobileMenuToggle(false)} className="px-3 py-2.5 rounded-xl border border-stoneCream-200">
                Samundri Road Plots Hub (A–F, Glow, Sports)
              </Link>
              <Link href="/phase-1-sargodha-road-plots-for-sale/" prefetch={false} onClick={() => onMobileMenuToggle(false)} className="px-3 py-2.5 rounded-xl border border-stoneCream-200">
                Phase 1 Sargodha Road (Blocks A–G)
              </Link>
              <Link href="/phase-2-sargodha-road-file-rates/" prefetch={false} onClick={() => onMobileMenuToggle(false)} className="px-3 py-2.5 rounded-xl border border-stoneCream-200">
                Phase 2 Sargodha Road (AA–EE Files)
              </Link>
              <Link href="/samundri-road-glow-park-block/" prefetch={false} onClick={() => onMobileMenuToggle(false)} className="px-3 py-2.5 rounded-xl border border-stoneCream-200">
                Samundri Rd — Glow Park (B Block Ext)
              </Link>
              <Link href="/samundri-road-sports-arena-block/" prefetch={false} onClick={() => onMobileMenuToggle(false)} className="px-3 py-2.5 rounded-xl border border-stoneCream-200">
                Samundri Rd — Sports Arena Block
              </Link>
              <Link href="/samundri-road-executive-block/" prefetch={false} onClick={() => onMobileMenuToggle(false)} className="px-3 py-2.5 rounded-xl border border-stoneCream-200">
                Samundri Rd — Executive Block
              </Link>
            </div>
          </div>

          <div className="space-y-2">
            <div className="text-[11px] font-extrabold uppercase tracking-wider text-slate-500">
              Consultancy, Tools &amp; Maps
            </div>
            <div className="grid grid-cols-2 gap-2 text-xs font-semibold">
              <Link href="/services/file-check-transfer/" prefetch={false} onClick={() => onMobileMenuToggle(false)} className="p-2.5 rounded-xl border border-stoneCream-200">
                File Check &amp; FDA
              </Link>
              <Link href="/services/how-to-buy-plot-citi-housing/" prefetch={false} onClick={() => onMobileMenuToggle(false)} className="p-2.5 rounded-xl border border-stoneCream-200">
                How to Buy Guide
              </Link>
              <Link href="/services/overseas-desk/" prefetch={false} onClick={() => onMobileMenuToggle(false)} className="p-2.5 rounded-xl border border-stoneCream-200">
                Overseas Desk
              </Link>
              <Link href="/society-maps/" prefetch={false} onClick={() => onMobileMenuToggle(false)} className="p-2.5 rounded-xl border border-stoneCream-200">
                Society Maps
              </Link>
              <Link href="/plotfinder/" prefetch={false} onClick={() => onMobileMenuToggle(false)} className="p-2.5 rounded-xl border border-stoneCream-200">
                Plot Finder
              </Link>
              <Link href="/tools/investment-calculator/" prefetch={false} onClick={() => onMobileMenuToggle(false)} className="p-2.5 rounded-xl border border-stoneCream-200">
                ROI Calculator
              </Link>
              <Link href="/tools/construction-cost-calculator/" prefetch={false} onClick={() => onMobileMenuToggle(false)} className="p-2.5 rounded-xl border border-stoneCream-200">
                Construction Cost
              </Link>
              <Link href="/tools/home-loan-calculator/" prefetch={false} onClick={() => onMobileMenuToggle(false)} className="p-2.5 rounded-xl border border-stoneCream-200">
                Home Loan EMI
              </Link>
              <Link href="/tools/area-unit-converter/" prefetch={false} onClick={() => onMobileMenuToggle(false)} className="p-2.5 rounded-xl border border-stoneCream-200">
                Marla Converter
              </Link>
              <Link href="/tools/land-records/" prefetch={false} onClick={() => onMobileMenuToggle(false)} className="p-2.5 rounded-xl border border-stoneCream-200">
                PLRA Land Records
              </Link>
              <Link href="/best-housing-societies-faisalabad/" prefetch={false} onClick={() => onMobileMenuToggle(false)} className="p-2.5 rounded-xl border border-stoneCream-200">
                Society Comparison
              </Link>
              <Link href="/faqs/" prefetch={false} onClick={() => onMobileMenuToggle(false)} className="p-2.5 rounded-xl border border-stoneCream-200">
                FAQs
              </Link>
            </div>
          </div>

          <div className="pt-2 flex flex-col gap-2.5 pb-6">
            <Link
              href="/contact/"
              prefetch={false}
              onClick={() => onMobileMenuToggle(false)}
              className="w-full py-3 rounded-xl bg-emeraldDeep-800 text-white text-xs font-bold text-center"
            >
              Visit Samundri Road Office
            </Link>
            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackEvent('whatsapp', { id: 'mobile-menu', title: 'Mobile Menu WhatsApp' })}
              className="w-full py-3 rounded-xl bg-[#25D366] text-white text-xs font-bold flex items-center justify-center gap-2"
            >
              <MessageCircle className="w-4 h-4" />
              <span>WhatsApp {phone}</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
