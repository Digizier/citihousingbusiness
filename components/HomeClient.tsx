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
  Clock,
} from 'lucide-react';
import {
  getHomeInitialData,
  DB_EVENTS,
} from '@/lib/db';
import { Property, Category, HeroBanner, SiteSettings } from '@/lib/types';
import { BUSINESS_IDENTITY } from '@/lib/constants';
import {
  HOMEPAGE_SECTOR_SNAPSHOT,
  FDA_REGISTRY_ROWS,
  MONTHLY_SERVICE_CHARGES_ROWS,
  RATES_LAST_CHECKED,
} from '@/lib/rates-data';
import { buildWhatsAppHref, formatPKRPrice } from '@/lib/utils';
import { trackEvent } from '@/lib/analytics';
import { buildFaqPageSchema } from '@/lib/seo-schema';
import HeroBannerSlider from '@/components/HeroBannerSlider';

const HOME_FAQS = [
  {
    q: 'How much is a plot in Citi Housing Faisalabad (Dec 2026)?',
    a: 'Location-dependent asking ranges sit around PKR 42.5–85 Lac for 5 Marla, PKR 73.5 Lac–1.25 Crore for 10 Marla, and PKR 1.60–3.00 Crore for 1 Kanal on Samundri Road and Phase 1 Sargodha Road, while Phase 2 Sargodha Road (AA–EE) files start around PKR 20–27 Lac for 5 Marla.',
  },
  {
    q: 'Which Citi Housing Samundri Road blocks offer possession vs installments?',
    a: 'Blocks A, B, C, D, E, F, Executive Block, and Glow Park Block (also referred to as B Block Extension) offer on-ground cash possession, whereas Sports Arena Block is currently under development with 2-year installment options.',
  },
  {
    q: 'Is Citi Housing Faisalabad FDA approved?',
    a: 'On the official fda.gov.pk registry, CITI Housing Scheme Chak 234/RB (Samundri Road) and Chak 4&5/JB (Sargodha Road Phase 1) appear as Approved, while Citi Housing Phase-II Chak 4/JB appears as Under Process.',
  },
  {
    q: 'Are rentals and apartments available in Citi Housing Faisalabad?',
    a: 'Yes, Property Bank handles verified 5 Marla and 10 Marla house rentals as well as residential apartments for both living and rental investment.',
  },
];
import CategoryMarquee from '@/components/CategoryMarquee';
import PartnersMarquee from '@/components/PartnersMarquee';
import PropertyCard from '@/components/PropertyCard';
import PropertyCardSkeleton from '@/components/PropertyCardSkeleton';
import RequirementForm from '@/components/RequirementForm';
import PropertyAlertBox from '@/components/PropertyAlertBox';
import ShimmerImage from '@/components/ShimmerImage';

export interface HomeClientProps {
  initialBanners: HeroBanner[];
  initialCategories: Category[];
  initialLatest: Property[];
  initialFlashDeals: Property[];
  initialWeekPick: Property | null;
  initialSettings: SiteSettings | null;
}

export default function HomeClient({
  initialBanners,
  initialCategories,
  initialLatest,
  initialFlashDeals,
  initialWeekPick,
  initialSettings,
}: HomeClientProps) {
  const router = useRouter();

  const [banners, setBanners] = useState<HeroBanner[]>(initialBanners);
  const [categories, setCategories] = useState<Category[]>(initialCategories);
  const [latestProperties, setLatestProperties] = useState<Property[]>(initialLatest);
  const [flashDeals, setFlashDeals] = useState<Property[]>(initialFlashDeals);
  const [weekPick, setWeekPick] = useState<Property | null>(initialWeekPick);
  const [settings, setSettings] = useState<SiteSettings | null>(initialSettings);
  const [loading, setLoading] = useState(initialLatest.length === 0);

  // Search Widget State
  const [purpose, setPurpose] = useState<'buy' | 'rent'>('buy');
  const [phase, setPhase] = useState('');
  const [size, setSize] = useState('');
  const [budget, setBudget] = useState('');
  const [keyword, setKeyword] = useState('');

  const loadHomepage = async (silent = false) => {
    if (!silent) setLoading(true);
    try {
      const fresh = await getHomeInitialData();
      if (fresh.banners.length > 0) {
        setBanners((prev) => (JSON.stringify(prev) === JSON.stringify(fresh.banners) ? prev : fresh.banners));
      }
      if (fresh.categories.length > 0) {
        setCategories((prev) => (JSON.stringify(prev) === JSON.stringify(fresh.categories) ? prev : fresh.categories));
      }
      if (fresh.latestProperties.length > 0) {
        setLatestProperties((prev) =>
          JSON.stringify(prev) === JSON.stringify(fresh.latestProperties) ? prev : fresh.latestProperties
        );
      }
      if (fresh.flashDeals.length > 0) {
        setFlashDeals((prev) =>
          JSON.stringify(prev) === JSON.stringify(fresh.flashDeals) ? prev : fresh.flashDeals
        );
      }
      if (fresh.weekPick) {
        setWeekPick((prev) => (JSON.stringify(prev) === JSON.stringify(fresh.weekPick) ? prev : fresh.weekPick));
      }
      if (fresh.settings) {
        setSettings((prev) => (JSON.stringify(prev) === JSON.stringify(fresh.settings) ? prev : fresh.settings));
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadHomepage(initialLatest.length > 0);
    trackEvent('view', { id: 'site', title: 'Property Bank Homepage' });

    const onSync = () => loadHomepage(true);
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
    const targetRoute =
      purpose === 'rent'
        ? '/houses-for-rent-citi-housing-faisalabad/'
        : '/plots-for-sale-citi-housing-faisalabad/';
    router.push(`${targetRoute}?${sp.toString()}`);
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
              <ShieldCheck className="w-3.5 h-3.5 text-brassGold-600 flex-shrink-0" />
              <span>{BUSINESS_IDENTITY.disclaimer}</span>
            </div>

            <h1
              className="font-serif font-bold text-emeraldDeep-950 leading-tight"
              style={{ fontSize: 'clamp(1.5rem, 3.2vw, 2.5rem)' }}
            >
              Plots, Houses &amp; File Check in Citi Housing Faisalabad
            </h1>

            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              Looking for a verified plot, family home, or honest file rate without dealer guesswork? Meet <strong>Asif Sadiq</strong> at <strong>Property Bank Real Estate (Est. 2017)</strong>, right inside <strong>Office 11 AA Commercial, Main Commercial Market, Citi Housing Samundri Road</strong>. We walk you through live block pricing, check society ledgers in person, and arrange same-day street visits across Samundri Road and Sargodha Road.
            </p>

            <div className="flex flex-wrap items-center gap-2 text-[11px] font-semibold text-emeraldDeep-800 bg-brassGold-50 border border-brassGold-200 rounded-xl px-3 py-2">
              <Clock className="w-3.5 h-3.5 text-brassGold-600 flex-shrink-0" />
              <span>{BUSINESS_IDENTITY.officeHours}</span>
            </div>

            {/* Primary Trust + Gold Hero WhatsApp CTA */}
            <div className="flex flex-wrap items-center gap-2.5 pt-1">
              <a
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackEvent('whatsapp', { id: 'hero-cta', title: 'Hero WhatsApp' })}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-brassGold-500 to-brassGold-400 hover:from-brassGold-400 hover:to-brassGold-300 text-emeraldDeep-950 text-xs font-extrabold shadow-sm min-h-[48px]"
              >
                <MessageCircle className="w-4 h-4 text-emeraldDeep-950" />
                <span>24/7 WhatsApp {BUSINESS_IDENTITY.phoneDisplay}</span>
              </a>
              <a
                href={settings?.google_review_url || BUSINESS_IDENTITY.googleReviewUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-stoneCream-100 border border-stoneCream-200 text-xs font-bold text-emeraldDeep-950 min-h-[48px]"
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
                onClick={() => {
                  setPurpose('buy');
                  setBudget('');
                }}
                className={`min-h-[44px] px-4 py-2 rounded-xl text-xs font-extrabold transition-colors ${
                  purpose === 'buy' ? 'bg-emeraldDeep-800 text-white' : 'bg-white text-slate-600 border border-stoneCream-200'
                }`}
              >
                Buy Plot / House
              </button>
              <button
                type="button"
                onClick={() => {
                  setPurpose('rent');
                  setBudget('');
                }}
                className={`min-h-[44px] px-4 py-2 rounded-xl text-xs font-extrabold transition-colors ${
                  purpose === 'rent' ? 'bg-emeraldDeep-800 text-white' : 'bg-white text-slate-600 border border-stoneCream-200'
                }`}
              >
                Rent House / Flat
              </button>
            </div>

            <form onSubmit={handleSearch} className="space-y-3">
              <div className="relative">
                <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  id="home-search-input"
                  name="q"
                  aria-label="Search Citi Housing Faisalabad listings"
                  type="text"
                  value={keyword}
                  onChange={(e) => setKeyword(e.target.value)}
                  placeholder="Search e.g. 5 marla Glow Park, makaan, dukan, Sports Arena, BB file..."
                  className="w-full min-h-[46px] pl-10 pr-4 py-3 rounded-xl bg-white border border-stoneCream-200 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-brassGold-500"
                />
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                <select
                  id="home-phase-select"
                  name="phase"
                  value={phase}
                  onChange={(e) => setPhase(e.target.value)}
                  aria-label="Select Road or Phase"
                  className="min-h-[44px] rounded-xl bg-white border border-stoneCream-200 px-3 py-2.5 text-xs font-semibold text-emeraldDeep-950"
                >
                  <option value="">All Roads / Phases</option>
                  <option value="Samundri">Samundri Road (Blocks A–F)</option>
                  <option value="Glow Park">Glow Park (B Block Ext)</option>
                  <option value="Sports Arena">Sports Arena (2-Yr Plan)</option>
                  <option value="Executive">Executive Block</option>
                  <option value="Phase 1">Phase 1 (Sargodha Road)</option>
                  <option value="Phase 2 (Sargodha">Phase 2 (Sargodha AA–EE)</option>
                </select>
                <select
                  id="home-size-select"
                  name="size"
                  value={size}
                  onChange={(e) => setSize(e.target.value)}
                  aria-label="Select Plot Size"
                  className="min-h-[44px] rounded-xl bg-white border border-stoneCream-200 px-3 py-2.5 text-xs font-semibold text-emeraldDeep-950"
                >
                  <option value="">Any Size</option>
                  <option value="5">5 Marla</option>
                  <option value="7">7 Marla</option>
                  <option value="10">10 Marla</option>
                  <option value="1">1 Kanal</option>
                  <option value="4">4 Marla Commercial</option>
                </select>
                <select
                  id="home-budget-select"
                  name="budget"
                  value={budget}
                  onChange={(e) => setBudget(e.target.value)}
                  aria-label="Select Budget"
                  className="col-span-2 sm:col-span-1 min-h-[44px] rounded-xl bg-white border border-stoneCream-200 px-3 py-2.5 text-xs font-semibold text-emeraldDeep-950"
                >
                  <option value="">{purpose === 'rent' ? 'Any Monthly Rent' : 'Any Budget'}</option>
                  {purpose === 'rent' ? (
                    <>
                      <option value="under-70k">Under 70k / month</option>
                      <option value="70k-120k">70k – 1.20 Lac / month</option>
                      <option value="120k-200k">1.20 – 2.00 Lac / month</option>
                    </>
                  ) : (
                    <>
                      <option value="under-50l">Under 50 Lac</option>
                      <option value="50l-1cr">50 Lac – 1 Cr</option>
                      <option value="1cr-3cr">1 Cr – 3 Cr</option>
                      <option value="above-3cr">3 Cr+</option>
                    </>
                  )}
                </select>
              </div>
              <button
                type="submit"
                className="w-full py-3 rounded-xl bg-brassGold-500 hover:bg-brassGold-400 text-emeraldDeep-950 font-extrabold text-xs sm:text-sm transition-colors min-h-[48px]"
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
            className="min-h-[44px] px-3 text-xs font-bold text-emeraldDeep-800 hover:text-brassGold-600 inline-flex items-center gap-1"
          >
            <span>All Inventory</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
        <CategoryMarquee categories={categories} loading={false} />
      </section>

      {/* 4. FEATURED PROPERTY OF THE WEEK */}
      {weekPick && (
        <section className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-br from-emeraldDeep-900 to-emeraldDeep-950 text-white rounded-3xl overflow-hidden border border-emeraldDeep-700 shadow-lg grid grid-cols-1 md:grid-cols-12">
            <div className="md:col-span-5">
              <ShimmerImage
                src={weekPick.thumbnail_url || weekPick.images?.[0]}
                alt={`${weekPick.title} — ${weekPick.location}`}
                width={800}
                height={500}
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
                    className="min-h-[44px] inline-flex items-center px-4 py-2.5 rounded-xl bg-brassGold-500 hover:bg-brassGold-400 text-emeraldDeep-950 text-xs font-extrabold"
                  >
                    Inspect Plot Details
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* 5. FLASH DEALS */}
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
            className="min-h-[44px] inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-brassGold-500 hover:bg-brassGold-400 text-emeraldDeep-950 text-xs font-extrabold shadow-sm whitespace-nowrap"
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

      {/* 6. LATEST LISTINGS */}
      <section className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 space-y-4">
        <div className="flex items-center justify-between gap-2">
          <div>
            <h2 className="font-serif text-lg sm:text-2xl font-bold text-emeraldDeep-950">
              Latest Citi Housing Plots &amp; Houses
            </h2>
            <p className="text-xs text-slate-600">
              Verified active sale &amp; rent listings across Samundri Road and Sargodha Road
            </p>
          </div>
          <Link
            href="/plots-for-sale-citi-housing-faisalabad/"
            prefetch={false}
            className="min-h-[44px] inline-flex items-center gap-1 px-3.5 py-2 rounded-xl bg-emeraldDeep-800 text-white text-xs font-bold whitespace-nowrap"
          >
            <span>View All Citi Housing Plots</span>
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

      {/* 7. REQUIREMENT FORM */}
      <section className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
        <RequirementForm whatsappNumber={settings?.whatsapp} />
      </section>

      {/* 8. CANONICAL DATED RATES SNAPSHOT + CHAK-WISE FDA APPROVAL TABLE */}
      <section className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 bg-white border border-stoneCream-200 rounded-3xl p-5 sm:p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="font-serif text-lg sm:text-xl font-bold text-emeraldDeep-950">
                Citi Housing Faisalabad Asking Rates Snapshot
              </h2>
              <p className="text-[11px] text-slate-500 font-semibold">
                Checked {RATES_LAST_CHECKED} (Property Bank Desk) — rates depend on location; confirm live demand on WhatsApp {BUSINESS_IDENTITY.phoneDisplay}.
              </p>
            </div>
            <Link href="/citi-housing-faisalabad-block-rates/" prefetch={false} className="py-2 text-xs font-bold text-emeraldDeep-800 hover:underline">
              Full Block Table →
            </Link>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="bg-emeraldDeep-900 text-white">
                  <th className="p-2.5 rounded-tl-xl">Sector / Block</th>
                  <th className="p-2.5">5 Marla</th>
                  <th className="p-2.5">10 Marla</th>
                  <th className="p-2.5">1 Kanal</th>
                  <th className="p-2.5 rounded-tr-xl">Status &amp; Payment</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stoneCream-200">
                {HOMEPAGE_SECTOR_SNAPSHOT.map((row, idx) => (
                  <tr key={row.sector} className={idx % 2 === 1 ? 'bg-stoneCream-50' : ''}>
                    <td className="p-2.5 font-bold text-emeraldDeep-950">{row.sector}</td>
                    <td className="p-2.5 whitespace-nowrap">{row.m5}</td>
                    <td className="p-2.5 whitespace-nowrap">{row.m10}</td>
                    <td className="p-2.5 whitespace-nowrap">{row.k1}</td>
                    <td className="p-2.5 text-slate-600">{row.note}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* FDA Chak-Wise Status + Monthly Service Charges */}
        <div className="lg:col-span-5 bg-white border border-stoneCream-200 rounded-3xl p-5 sm:p-6 space-y-4">
          <div className="flex items-center justify-between gap-2">
            <h2 className="font-serif text-lg sm:text-xl font-bold text-emeraldDeep-950">
              FDA Status &amp; Monthly Charges
            </h2>
            <Link href="/services/file-check-transfer/" prefetch={false} className="py-2 text-xs font-bold text-emeraldDeep-800 hover:underline">
              File Check →
            </Link>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="bg-stoneCream-100 text-emeraldDeep-950">
                  <th className="p-2">Scheme / Chak</th>
                  <th className="p-2">Official Status (fda.gov.pk)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stoneCream-200">
                {FDA_REGISTRY_ROWS.map((row) => (
                  <tr key={row[0]}>
                    <td className="p-2 font-semibold">{row[0]}</td>
                    <td className={`p-2 font-bold ${row[3].includes('Under') ? 'text-amber-700' : 'text-emerald-700'}`}>
                      {row[3]}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="pt-2 border-t border-stoneCream-200 space-y-2">
            <h3 className="text-xs font-extrabold uppercase text-emeraldDeep-900">
              Society Monthly Utility / Maintenance Charges
            </h3>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="bg-stoneCream-100 text-emeraldDeep-950">
                    <th className="p-2">Size</th>
                    <th className="p-2">Plot / Month</th>
                    <th className="p-2">Constructed Home (2x)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-stoneCream-200">
                  {MONTHLY_SERVICE_CHARGES_ROWS.map((r) => (
                    <tr key={r[0]}>
                      <td className="p-2 font-bold">{r[0]}</td>
                      <td className="p-2">{r[1]}</td>
                      <td className="p-2 text-emeraldDeep-800 font-semibold">{r[2]}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* 9. DEDICATED PHASE & BLOCK GUIDES */}
      <section className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-serif text-lg sm:text-2xl font-bold text-emeraldDeep-950">
            Citi Housing Block &amp; Road Guides
          </h2>
          <Link
            href="/tools/investment-calculator/"
            prefetch={false}
            className="min-h-[44px] inline-flex items-center gap-1.5 text-xs font-bold text-emeraldDeep-800 hover:text-brassGold-600"
          >
            <Calculator className="w-4 h-4" />
            <span>Open Property Investment Calculator</span>
          </Link>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
          {[
            { title: 'Samundri Road Plots & Blocks Hub', desc: 'Blocks A–F, Glow Park (= B Block Ext), Sports Arena & Executive overview', href: '/samundri-road-plots/' },
            { title: 'Glow Park Block (B Block Extension)', desc: 'On-ground cash possession 5M, 10M & 1K rates near Glow Park', href: '/samundri-road-glow-park-block/' },
            { title: 'Sports Arena Block (2-Yr Installment)', desc: 'Under-development 5M, 7M, 10M & 1K installment & resale options', href: '/samundri-road-sports-arena-block/' },
            { title: 'Executive Block Samundri Road', desc: 'Prime cash-possession 5M, 10M & 1K plots and designer villas', href: '/samundri-road-executive-block/' },
            { title: 'Phase 1 Sargodha Road (Blocks A–G)', desc: 'Settled cash resale blocks & verified allotment ledger guide', href: '/phase-1-sargodha-road-plots-for-sale/' },
            { title: 'Phase 2 Sargodha Road (Files AA–EE)', desc: 'Affordable file rates, ledger checks & Chak 4/JB FDA clarity', href: '/phase-2-sargodha-road-file-rates/' },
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
                { step: '1. Live Rate & Plot Check', desc: 'Confirm plot number, street width, and latest owner demand 24/7 on 0302 8658450.' },
                { step: '2. Society Office Ledger', desc: 'Verify allotment letter, cleared utility dues, and NDC status at the transfer branch.' },
                { step: '3. On-Ground Site Visit', desc: 'Physical demarcation walkthrough (or live WhatsApp video for overseas Pakistanis).' },
                { step: '4. Biometric Transfer', desc: 'Token biana receipt, pay-order settlement, and official transfer in buyer name.' },
              ].map((s) => (
                <div key={s.step} className="p-3 rounded-2xl bg-stoneCream-50 border border-stoneCream-200">
                  <div className="font-extrabold text-emeraldDeep-900">{s.step}</div>
                  <p className="text-slate-600 mt-0.5 leading-relaxed">{s.desc}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-7 bg-white border border-stoneCream-200 rounded-3xl p-5 sm:p-6 space-y-3">
            <script
              type="application/ld+json"
              dangerouslySetInnerHTML={{
                __html: JSON.stringify(buildFaqPageSchema(HOME_FAQS)).replace(/</g, '\\u003c'),
              }}
            />
            <h2 className="font-serif text-lg sm:text-xl font-bold text-emeraldDeep-950">
              Frequently Asked Questions — Citi Housing Faisalabad
            </h2>
            <div className="space-y-3 text-xs sm:text-sm">
              {HOME_FAQS.map((faq) => (
                <div key={faq.q} className="p-3.5 rounded-2xl bg-stoneCream-50 border border-stoneCream-200 space-y-1">
                  <h3 className="font-bold text-emeraldDeep-950">{faq.q}</h3>
                  <p className="text-xs text-slate-600 leading-relaxed">{faq.a}</p>
                </div>
              ))}
            </div>
            <Link href="/faqs/" prefetch={false} className="inline-block py-2 text-xs font-bold text-emeraldDeep-800 hover:underline pt-1">
              View All 16 Citi Housing FAQs →
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
