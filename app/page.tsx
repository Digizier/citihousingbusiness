'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  Search,
  MessageCircle,
  Star,
  ShieldCheck,
  ArrowRight,
  Zap,
  Award,
  FileCheck2,
  MapPin,
  Calculator,
  Phone,
} from 'lucide-react';
import {
  getProperties,
  getCategories,
  getHeroBanners,
  getSiteSettings,
  DB_EVENTS,
} from '@/lib/db';
import { Property, Category, HeroBanner, SiteSettings } from '@/lib/types';
import { BUSINESS_IDENTITY } from '@/lib/constants';
import { buildWhatsAppHref, formatPKRPrice } from '@/lib/utils';
import { trackEvent } from '@/lib/analytics';
import HeroBannerSlider from '@/components/HeroBannerSlider';
import CategoryMarquee from '@/components/CategoryMarquee';
import PartnersMarquee from '@/components/PartnersMarquee';
import PropertyCard from '@/components/PropertyCard';
import PropertyCardSkeleton from '@/components/PropertyCardSkeleton';
import RequirementForm from '@/components/RequirementForm';
import PropertyAlertBox from '@/components/PropertyAlertBox';
import ShimmerImage from '@/components/ShimmerImage';

export default function HomePage() {
  const router = useRouter();

  const [banners, setBanners] = useState<HeroBanner[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [latestProperties, setLatestProperties] = useState<Property[]>([]);
  const [flashDeals, setFlashDeals] = useState<Property[]>([]);
  const [weekPick, setWeekPick] = useState<Property | null>(null);
  const [settings, setSettings] = useState<SiteSettings | null>(null);
  const [loading, setLoading] = useState(true);

  // Search Widget State
  const [purpose, setPurpose] = useState<'buy' | 'rent'>('buy');
  const [phase, setPhase] = useState('');
  const [size, setSize] = useState('');
  const [budget, setBudget] = useState('');
  const [keyword, setKeyword] = useState('');

  const loadHomepage = async () => {
    setLoading(true);
    try {
      const [bRes, cRes, latestRes, flashRes, weekRes, sett] = await Promise.all([
        getHeroBanners(),
        getCategories(true),
        getProperties({ limit: 8 }),
        getProperties({ is_flash_deal: true, limit: 4 }),
        getProperties({ is_week_featured: true, limit: 1 }),
        getSiteSettings(),
      ]);
      setBanners(bRes);
      setCategories(cRes);
      setLatestProperties(latestRes.data);
      setFlashDeals(flashRes.data);
      setWeekPick(weekRes.data[0] || latestRes.data[0] || null);
      setSettings(sett);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadHomepage();
    trackEvent('view', { id: 'site', title: 'Property Bank Homepage' });

    const onSync = () => loadHomepage();
    window.addEventListener(DB_EVENTS.PROPERTIES_UPDATED, onSync);
    window.addEventListener(DB_EVENTS.CATEGORIES_UPDATED, onSync);
    window.addEventListener(DB_EVENTS.BANNERS_UPDATED, onSync);
    window.addEventListener(DB_EVENTS.SETTINGS_UPDATED, onSync);
    return () => {
      window.removeEventListener(DB_EVENTS.PROPERTIES_UPDATED, onSync);
      window.removeEventListener(DB_EVENTS.CATEGORIES_UPDATED, onSync);
      window.removeEventListener(DB_EVENTS.BANNERS_UPDATED, onSync);
      window.removeEventListener(DB_EVENTS.SETTINGS_UPDATED, onSync);
    };
  }, []);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const sp = new URLSearchParams();
    if (purpose) sp.set('purpose', purpose);
    if (phase) sp.set('phase', phase);
    if (size) sp.set('size', size);
    if (budget) sp.set('budget', budget);
    if (keyword.trim()) sp.set('q', keyword.trim());
    router.push(`/plots-for-sale-citi-housing-faisalabad/?${sp.toString()}`);
  };

  const waHref = buildWhatsAppHref(
    'Assalam-o-Alaikum Property Bank (Asif Sadiq), I want live Citi Housing Faisalabad plot rates & file verification.',
    settings?.whatsapp
  );

  return (
    <div className="space-y-8 sm:space-y-12 pb-12">
      {/* 1. IMAGE-ONLY RESPONSIVE WEBSITE BANNER */}
      <section className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 pt-4 sm:pt-6">
        <HeroBannerSlider banners={banners} />
      </section>

      {/* 2. EDITORIAL HERO SUMMARY + HINGLISH SMART SEARCH */}
      <section className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
        <div className="bg-white border border-stoneCream-200 rounded-3xl p-4 sm:p-8 shadow-sm grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-5 space-y-3">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emeraldDeep-50 border border-emeraldDeep-200 text-emeraldDeep-800 text-[11px] font-bold">
              <ShieldCheck className="w-3.5 h-3.5 text-brassGold-600" />
              <span>{BUSINESS_IDENTITY.disclaimer}</span>
            </div>

            <h1
              className="font-serif font-bold text-emeraldDeep-950 leading-tight"
              style={{ fontSize: 'clamp(1.5rem, 3.2vw, 2.5rem)' }}
            >
              Plots, Houses &amp; File Check in Citi Housing Faisalabad
            </h1>

            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              Deal directly with <strong>Property Bank Real Estate (Asif Sadiq)</strong> on Samundri Road. Inspect allotment records, confirm block-wise asking rates, and book site visits across Samundri Road, Phase 1 Sargodha Road, and Phase 2 AA–EE.
            </p>

            {/* Primary Trust + Single Hero WhatsApp CTA */}
            <div className="flex flex-wrap items-center gap-2.5 pt-1">
              <a
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackEvent('whatsapp', { id: 'hero-cta', title: 'Hero WhatsApp' })}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emeraldDeep-800 hover:bg-emeraldDeep-900 text-white text-xs font-extrabold shadow-sm min-h-[44px]"
              >
                <MessageCircle className="w-4 h-4 text-[#25D366]" />
                <span>WhatsApp 0302 8658450</span>
              </a>
              <a
                href={settings?.google_review_url || BUSINESS_IDENTITY.googleReviewUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-stoneCream-100 border border-stoneCream-200 text-xs font-bold text-emeraldDeep-950 min-h-[44px]"
              >
                <Star className="w-3.5 h-3.5 fill-brassGold-500 text-brassGold-500" />
                <span>4.5★ (363 Reviews)</span>
              </a>
            </div>
          </div>

          {/* Smart Search Console */}
          <div className="lg:col-span-7 bg-stoneCream-50 border border-stoneCream-200 rounded-2xl p-4 sm:p-5 space-y-3">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setPurpose('buy')}
                className={`px-4 py-2 rounded-xl text-xs font-extrabold transition-colors ${
                  purpose === 'buy' ? 'bg-emeraldDeep-800 text-white' : 'bg-white text-slate-600 border border-stoneCream-200'
                }`}
              >
                Buy Plot / House
              </button>
              <button
                type="button"
                onClick={() => setPurpose('rent')}
                className={`px-4 py-2 rounded-xl text-xs font-extrabold transition-colors ${
                  purpose === 'rent' ? 'bg-emeraldDeep-800 text-white' : 'bg-white text-slate-600 border border-stoneCream-200'
                }`}
              >
                Rent House
              </button>
            </div>

            <form onSubmit={handleSearch} className="space-y-3">
              <div className="relative">
                <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={keyword}
                  onChange={(e) => setKeyword(e.target.value)}
                  placeholder="Search e.g. 5 marla Glow Park, makaan, dukan, Sports Arena, BB file..."
                  className="w-full pl-10 pr-4 py-3 rounded-xl bg-white border border-stoneCream-200 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-brassGold-500"
                />
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                <select
                  value={phase}
                  onChange={(e) => setPhase(e.target.value)}
                  aria-label="Select Road or Phase"
                  className="rounded-xl bg-white border border-stoneCream-200 px-3 py-2.5 text-xs font-semibold text-emeraldDeep-950"
                >
                  <option value="">All Roads / Phases</option>
                  <option value="Samundri">Samundri Road (Phase 2)</option>
                  <option value="Phase 1">Phase 1 (Sargodha Rd)</option>
                  <option value="Phase 2 (Sargodha">Phase 2 (Sargodha AA–EE)</option>
                  <option value="Glow Park">Glow Park Block</option>
                  <option value="Sports Arena">Sports Arena Block</option>
                  <option value="Executive">Executive Block</option>
                </select>
                <select
                  value={size}
                  onChange={(e) => setSize(e.target.value)}
                  aria-label="Select Plot Size"
                  className="rounded-xl bg-white border border-stoneCream-200 px-3 py-2.5 text-xs font-semibold text-emeraldDeep-950"
                >
                  <option value="">Any Size</option>
                  <option value="5">5 Marla</option>
                  <option value="7">7 Marla</option>
                  <option value="10">10 Marla</option>
                  <option value="1">1 Kanal</option>
                  <option value="4">4 Marla Commercial</option>
                </select>
                <select
                  value={budget}
                  onChange={(e) => setBudget(e.target.value)}
                  aria-label="Select Budget"
                  className="col-span-2 sm:col-span-1 rounded-xl bg-white border border-stoneCream-200 px-3 py-2.5 text-xs font-semibold text-emeraldDeep-950"
                >
                  <option value="">Any Budget</option>
                  <option value="under-50l">Under 50 Lac</option>
                  <option value="50l-1cr">50 Lac – 1 Cr</option>
                  <option value="1cr-3cr">1 Cr – 3 Cr</option>
                  <option value="above-3cr">3 Cr+</option>
                </select>
              </div>
              <button
                type="submit"
                className="w-full py-3 rounded-xl bg-brassGold-500 hover:bg-brassGold-400 text-emeraldDeep-950 font-extrabold text-xs sm:text-sm transition-colors min-h-[44px]"
              >
                Find Verified Listings
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* 3. TOP CATEGORIES (MAIN ONLY, SMART AUTO-SCROLL) */}
      <section className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 space-y-4">
        <div className="flex items-center justify-between gap-2">
          <div>
            <h2 className="font-serif text-lg sm:text-2xl font-bold text-emeraldDeep-950">
              Explore Top Categories
            </h2>
            <p className="text-xs text-slate-600">Browse Citi Housing Faisalabad property types</p>
          </div>
          <Link
            href="/plots-for-sale-citi-housing-faisalabad/"
            prefetch={false}
            className="text-xs font-bold text-emeraldDeep-800 hover:text-brassGold-600 inline-flex items-center gap-1"
          >
            <span>All Inventory</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
        <CategoryMarquee categories={categories} loading={loading} />
      </section>

      {/* 4. FEATURED PROPERTY OF THE WEEK */}
      {weekPick && (
        <section className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-br from-emeraldDeep-900 to-emeraldDeep-950 text-white rounded-3xl overflow-hidden border border-emeraldDeep-700 shadow-lg grid grid-cols-1 md:grid-cols-12">
            <div className="md:col-span-5">
              <ShimmerImage
                src={weekPick.thumbnail_url || weekPick.images?.[0]}
                alt={weekPick.title}
                wrapperClassName="aspect-[16/10] md:h-full w-full"
              />
            </div>
            <div className="md:col-span-7 p-5 sm:p-7 flex flex-col justify-between space-y-4">
              <div className="space-y-2">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brassGold-500 text-emeraldDeep-950 text-[11px] font-extrabold uppercase">
                  <Award className="w-3.5 h-3.5" />
                  <span>Featured Property of the Week</span>
                </span>
                <h2 className="font-serif text-xl sm:text-2xl font-bold text-white leading-snug">
                  {weekPick.title}
                </h2>
                <p className="text-xs text-stoneCream-200/85 flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-brassGold-400" />
                  <span>{weekPick.location}</span>
                </p>
                <p className="text-xs sm:text-sm text-stoneCream-100/90 line-clamp-2">
                  {weekPick.description}
                </p>
              </div>
              <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-emeraldDeep-800">
                <div>
                  <div className="text-[10px] text-brassGold-300 font-bold uppercase">Asking Demand</div>
                  <div className="text-xl sm:text-2xl font-extrabold text-white">
                    PKR {formatPKRPrice(weekPick.price)}
                  </div>
                </div>
                <div className="flex gap-2">
                  <Link
                    href={`/property/${weekPick.slug}/`}
                    prefetch={false}
                    className="px-4 py-2.5 rounded-xl bg-brassGold-500 hover:bg-brassGold-400 text-emeraldDeep-950 text-xs font-extrabold"
                  >
                    Inspect Plot Details
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* 5. FLASH DEALS (TOP 4 ONLY, 2 PER ROW ON MOBILE + FLASH BUTTON) */}
      <section className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 space-y-4">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-brassGold-100 text-brassGold-700 flex items-center justify-center">
              <Zap className="w-4 h-4 fill-brassGold-600" />
            </div>
            <div>
              <h2 className="font-serif text-lg sm:text-2xl font-bold text-emeraldDeep-950">
                Flash Deals &amp; Urgent Offers
              </h2>
              <p className="text-[11px] sm:text-xs text-slate-600">Top 4 direct owner urgent listings</p>
            </div>
          </div>
          <Link
            href="/flash-deals/"
            prefetch={false}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-brassGold-500 hover:bg-brassGold-400 text-emeraldDeep-950 text-xs font-extrabold shadow-sm whitespace-nowrap"
          >
            <Zap className="w-3.5 h-3.5" />
            <span>View Flash Deals</span>
          </Link>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-4">
          {loading
            ? Array.from({ length: 4 }).map((_, i) => <PropertyCardSkeleton key={i} compact />)
            : flashDeals.slice(0, 4).map((p) => (
                <PropertyCard
                  key={p.id}
                  property={p}
                  compact
                  whatsappNumber={settings?.whatsapp}
                />
              ))}
        </div>
      </section>

      {/* 6. LATEST LISTINGS (8 ITEMS ONLY + VIEW ALL BUTTON) */}
      <section className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 space-y-4">
        <div className="flex items-center justify-between gap-2">
          <div>
            <h2 className="font-serif text-lg sm:text-2xl font-bold text-emeraldDeep-950">
              Latest Citi Housing Plots &amp; Houses
            </h2>
            <p className="text-xs text-slate-600">Showing 8 active listings — view full catalog for page-by-page search</p>
          </div>
          <Link
            href="/plots-for-sale-citi-housing-faisalabad/"
            prefetch={false}
            className="inline-flex items-center gap-1 px-3.5 py-2 rounded-xl bg-emeraldDeep-800 text-white text-xs font-bold whitespace-nowrap"
          >
            <span>View All</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2.5 sm:gap-4">
          {loading
            ? Array.from({ length: 8 }).map((_, i) => <PropertyCardSkeleton key={i} compact />)
            : latestProperties.slice(0, 8).map((p) => (
                <PropertyCard
                  key={p.id}
                  property={p}
                  compact
                  whatsappNumber={settings?.whatsapp}
                />
              ))}
        </div>
      </section>

      {/* 7. REQUIREMENT FORM (CLIENT REQUIRED TITLE & WHATSAPP + DB SAVE) */}
      <section className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
        <RequirementForm whatsappNumber={settings?.whatsapp} />
      </section>

      {/* 8. DATED RATES SNAPSHOT + CHAK-WISE FDA APPROVAL TABLE (HTML TEXT, NO PRICE IMAGES) */}
      <section className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 bg-white border border-stoneCream-200 rounded-3xl p-5 sm:p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="font-serif text-lg sm:text-xl font-bold text-emeraldDeep-950">
                Citi Housing Faisalabad Asking Rates Snapshot
              </h2>
              <p className="text-[11px] text-slate-500 font-semibold">
                Checked 3 Dec 2026 — asking ranges only; confirm live rate on WhatsApp 0302 8658450 before paying.
              </p>
            </div>
            <Link href="/citi-housing-faisalabad-block-rates/" prefetch={false} className="text-xs font-bold text-emeraldDeep-800 hover:underline">
              Full Block Table →
            </Link>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="bg-emeraldDeep-900 text-white">
                  <th className="p-2.5 rounded-tl-xl">Sector / Road</th>
                  <th className="p-2.5">5 Marla</th>
                  <th className="p-2.5">10 Marla</th>
                  <th className="p-2.5 rounded-tr-xl">1 Kanal</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stoneCream-200">
                <tr>
                  <td className="p-2.5 font-bold text-emeraldDeep-950">Samundri Rd (Resale / Blocks)</td>
                  <td className="p-2.5">PKR 42.5–60 Lac</td>
                  <td className="p-2.5">PKR 72.5L–1.13 Cr</td>
                  <td className="p-2.5">PKR 1.50–1.73 Cr</td>
                </tr>
                <tr className="bg-stoneCream-50">
                  <td className="p-2.5 font-bold text-emeraldDeep-950">Phase 1 Sargodha Rd (A–G)</td>
                  <td className="p-2.5">PKR 35–60 Lac</td>
                  <td className="p-2.5">PKR 80L–1.25 Cr</td>
                  <td className="p-2.5">PKR 2.25–2.50 Cr</td>
                </tr>
                <tr>
                  <td className="p-2.5 font-bold text-emeraldDeep-950">Phase 2 Sargodha Rd (AA–EE Files)</td>
                  <td className="p-2.5">PKR 20–27 Lac</td>
                  <td className="p-2.5">PKR 50–65 Lac</td>
                  <td className="p-2.5">PKR 85–95 Lac</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* FDA Chak-Wise Status Table */}
        <div className="lg:col-span-5 bg-white border border-stoneCream-200 rounded-3xl p-5 sm:p-6 space-y-4">
          <div className="flex items-center justify-between gap-2">
            <h2 className="font-serif text-lg sm:text-xl font-bold text-emeraldDeep-950">
              FDA Approval Status (Per Chak)
            </h2>
            <Link href="/services/file-check-transfer/" prefetch={false} className="text-xs font-bold text-emeraldDeep-800 hover:underline">
              File Check →
            </Link>
          </div>
          <p className="text-xs text-slate-600">
            Verify your exact plot&apos;s chak number on the Faisalabad Development Authority (FDA) private schemes registry rather than relying on verbal claims:
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="bg-stoneCream-100 text-emeraldDeep-950">
                  <th className="p-2.5">Scheme / Chak</th>
                  <th className="p-2.5">Plots</th>
                  <th className="p-2.5">FDA Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stoneCream-200">
                <tr>
                  <td className="p-2.5 font-semibold">Chak 234/RB (Samundri Rd)</td>
                  <td className="p-2.5">2,157</td>
                  <td className="p-2.5 font-bold text-emerald-700">Approved</td>
                </tr>
                <tr>
                  <td className="p-2.5 font-semibold">Chak 4&amp;5/JB (Sargodha Rd)</td>
                  <td className="p-2.5">2,182</td>
                  <td className="p-2.5 font-bold text-emerald-700">Approved</td>
                </tr>
                <tr>
                  <td className="p-2.5 font-semibold">Phase-II Chak 4/JB</td>
                  <td className="p-2.5">0</td>
                  <td className="p-2.5 font-bold text-amber-700">Under Process</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* 9. DEDICATED PHASE & BLOCK GUIDES + INVESTMENT CALCULATOR TEASER */}
      <section className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-serif text-lg sm:text-2xl font-bold text-emeraldDeep-950">
            Citi Housing Block &amp; Road Guides
          </h2>
          <Link
            href="/tools/investment-calculator/"
            prefetch={false}
            className="inline-flex items-center gap-1.5 text-xs font-bold text-emeraldDeep-800 hover:text-brassGold-600"
          >
            <Calculator className="w-4 h-4" />
            <span>Open Property Investment Calculator</span>
          </Link>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
          {[
            { title: 'Samundri Road — Glow Park Block', desc: '5M, 10M & 1K rates, 40/60 plan & on-ground availability', href: '/samundri-road-glow-park-block/' },
            { title: 'Samundri Road — Sports Arena Block', desc: 'Dedicated 5M, 7M & 10M plot pricing & booking guide', href: '/samundri-road-sports-arena-block/' },
            { title: 'Samundri Road — Executive Block', desc: 'Executive 5M, 10M & 1K possession & street overview', href: '/samundri-road-executive-block/' },
            { title: 'Phase 1 Sargodha Road (A–G)', desc: 'Developed resale blocks near M-4 Motorway interchange', href: '/phase-1-sargodha-road-plots-for-sale/' },
            { title: 'Phase 2 Sargodha Road (AA–EE)', desc: 'Current file rates, ledger checks & development status', href: '/phase-2-sargodha-road-file-rates/' },
            { title: 'B Block Extension New Booking', desc: 'Dedicated 1.5-year installment plan & possession guide', href: '/b-block-extension-new-booking/' },
          ].map((item) => (
            <Link
              key={item.href}
              href={item.href}
              prefetch={false}
              className="bg-white border border-stoneCream-200 hover:border-brassGold-400 rounded-2xl p-4 space-y-1.5 shadow-sm transition-colors"
            >
              <h3 className="font-extrabold text-xs sm:text-sm text-emeraldDeep-950 leading-snug">
                {item.title}
              </h3>
              <p className="text-[11px] sm:text-xs text-slate-600 line-clamp-2">{item.desc}</p>
              <span className="inline-block text-[11px] font-bold text-brassGold-700 pt-1">Read Guide →</span>
            </Link>
          ))}
        </div>
      </section>

      {/* 10. AUTHORIZED LANDMARKS & TRUST MARQUEE */}
      <section className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 space-y-3">
        <h2 className="font-serif text-lg sm:text-xl font-bold text-emeraldDeep-950">
          Citi Housing Amenities &amp; Verification Standards
        </h2>
        <PartnersMarquee />
      </section>

      {/* 11. NEW PROPERTY ALERTS + 4-STEP BUYING PROCESS + VISIBLE FAQS */}
      <section className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 space-y-6">
        <PropertyAlertBox />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-5 bg-white border border-stoneCream-200 rounded-3xl p-5 sm:p-6 space-y-4">
            <div className="flex items-center gap-2">
              <FileCheck2 className="w-5 h-5 text-brassGold-600" />
              <h2 className="font-serif text-lg font-bold text-emeraldDeep-950">
                How Property Bank Verifies Your Deal
              </h2>
            </div>
            <div className="grid grid-cols-2 lg:grid-cols-1 gap-3 text-xs">
              {[
                { step: '1. Live Rate & Plot Check', desc: 'Confirm plot number, street width, and latest owner demand on 0302 8658450.' },
                { step: '2. Society Office Ledger', desc: 'Verify allotment letter, cleared dues, and non-encumbrance status at the society office.' },
                { step: '3. On-Ground Site Visit', desc: 'Physical inspection (or live video walkthrough for overseas Pakistanis).' },
                { step: '4. Biometric Transfer', desc: 'Token receipt, pay-order settlement, and official transfer in buyer name.' },
              ].map((s) => (
                <div key={s.step} className="p-3 rounded-2xl bg-stoneCream-50 border border-stoneCream-200">
                  <div className="font-extrabold text-emeraldDeep-900">{s.step}</div>
                  <p className="text-slate-600 mt-0.5 leading-relaxed">{s.desc}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-7 bg-white border border-stoneCream-200 rounded-3xl p-5 sm:p-6 space-y-3">
            <h2 className="font-serif text-lg sm:text-xl font-bold text-emeraldDeep-950">
              Frequently Asked Questions — Citi Housing Faisalabad
            </h2>
            <div className="space-y-3 text-xs sm:text-sm">
              {[
                {
                  q: 'How much is a 5 Marla plot in Citi Housing Faisalabad?',
                  a: 'Asking prices in Dec 2026 range from PKR 42.5–60 Lac on Samundri Road, PKR 35–60 Lac in Phase 1 Sargodha Road, and PKR 20–27 Lac for Phase 2 Sargodha Road files. Confirm the live owner rate on WhatsApp 0302 8658450 before paying.',
                },
                {
                  q: 'Is Citi Housing Faisalabad FDA approved?',
                  a: 'On the live FDA private schemes registry, CITI Housing Scheme Chak 234/RB (Samundri Road) and Chak 4&5/JB (Sargodha Road) appear as Approved, while Citi Housing Phase-II Chak 4/JB is listed as Under Process. Always verify your exact plot chak & NOC reference in writing.',
                },
                {
                  q: 'Is Property Bank the official developer of Citi Housing?',
                  a: 'No. Property Bank Real Estate (Owner: Asif Sadiq) is an independent property consultancy specializing in Citi Housing Samundri Road, Faisalabad. The society developer is Citi Housing (Pvt) Ltd (citihousing.pk).',
                },
                {
                  q: 'How can overseas Pakistanis buy a plot safely?',
                  a: 'Property Bank arranges live video plot tours, society ledger checks, and guidance on Power of Attorney and bank-to-bank pay orders so you only pay once documents are verified at the society office.',
                },
              ].map((faq) => (
                <div key={faq.q} className="p-3.5 rounded-2xl bg-stoneCream-50 border border-stoneCream-200 space-y-1">
                  <h3 className="font-bold text-emeraldDeep-950">{faq.q}</h3>
                  <p className="text-xs text-slate-600 leading-relaxed">{faq.a}</p>
                </div>
              ))}
            </div>
            <Link href="/faqs/" prefetch={false} className="inline-block text-xs font-bold text-emeraldDeep-800 hover:underline pt-1">
              View All Citi Housing FAQs →
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
