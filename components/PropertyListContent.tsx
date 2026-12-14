'use client';

import React, { useState, useEffect, useMemo, useRef } from 'react';
import Link from 'next/link';
import {
  Search,
  SlidersHorizontal,
  X,
  ChevronLeft,
  ChevronRight,
  RotateCcw,
} from 'lucide-react';
import {
  getProperties,
  getCategories,
  getSubcategories,
  getSiteSettings,
  DB_EVENTS,
  PAGE_SIZE,
} from '@/lib/db';
import { Property, Category, Subcategory, SiteSettings } from '@/lib/types';
import { CITI_PHASES, CITI_BLOCKS } from '@/lib/constants';
import { buildFaqPageSchema } from '@/lib/seo-schema';
import PropertyCard from './PropertyCard';
import PropertyCardSkeleton from './PropertyCardSkeleton';
import PropertyAlertBox from './PropertyAlertBox';

export interface CategorySeoContent {
  heading: string;
  paragraphs: string[];
  tableTitle?: string;
  tableHeaders?: string[];
  tableRows?: string[][];
  faqs?: { q: string; a: string }[];
}

interface PropertyListContentProps {
  title: string;
  subtitle: string;
  defaultPurpose?: 'buy' | 'rent' | '';
  defaultType?: string;
  defaultFlashOnly?: boolean;
  defaultPhase?: string;
  defaultBlock?: string;
  initialResult?: {
    data: Property[];
    total: number;
    page: number;
    totalPages: number;
  };
  initialCategories?: Category[];
  initialSubcategories?: Subcategory[];
  initialSettings?: SiteSettings | null;
  seoContent?: CategorySeoContent;
}

interface FilterControlsProps {
  purpose: string;
  setPurpose: (v: string) => void;
  categoryId: string;
  setCategoryId: (v: string) => void;
  subcategoryId: string;
  setSubcategoryId: (v: string) => void;
  setType: (v: string) => void;
  categories: Category[];
  visibleSubcategories: Subcategory[];
  areaSize: string;
  setAreaSize: (v: string) => void;
  phase: string;
  setPhase: (v: string) => void;
  block: string;
  setBlock: (v: string) => void;
  budgetPreset: string;
  setBudgetPreset: (v: string) => void;
  setPage: (v: number) => void;
  onReset: () => void;
}

function FilterControls({
  purpose,
  setPurpose,
  categoryId,
  setCategoryId,
  subcategoryId,
  setSubcategoryId,
  setType,
  categories,
  visibleSubcategories,
  areaSize,
  setAreaSize,
  phase,
  setPhase,
  block,
  setBlock,
  budgetPreset,
  setBudgetPreset,
  setPage,
  onReset,
}: FilterControlsProps) {
  return (
    <div className="space-y-4">
      <div>
        <div className="text-[11px] font-extrabold uppercase tracking-wider text-slate-500 mb-2">
          Purpose
        </div>
        <div className="grid grid-cols-3 gap-1.5">
          {[
            { val: '', label: 'All' },
            { val: 'buy', label: 'Buy' },
            { val: 'rent', label: 'Rent' },
          ].map((opt) => (
            <button
              key={opt.label}
              type="button"
              onClick={() => {
                setPurpose(opt.val);
                setBudgetPreset('');
                setPage(1);
              }}
              className={`min-h-[44px] py-2 rounded-xl text-xs font-bold border transition-colors ${
                purpose === opt.val
                  ? 'bg-emeraldDeep-800 text-white border-emeraldDeep-800'
                  : 'bg-stoneCream-50 text-emeraldDeep-900 border-stoneCream-200 hover:border-brassGold-400'
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      {/* Categories (Full Visibility — NO max-h-64 scroll trap!) */}
      <div>
        <div className="text-[11px] font-extrabold uppercase tracking-wider text-slate-500 mb-2">
          Main Category
        </div>
        <div className="flex flex-wrap gap-1.5">
          <button
            type="button"
            onClick={() => {
              setCategoryId('');
              setSubcategoryId('');
              setPage(1);
            }}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition-colors ${
              !categoryId
                ? 'bg-emeraldDeep-800 text-white border-emeraldDeep-800'
                : 'bg-stoneCream-50 text-emeraldDeep-900 border-stoneCream-200'
            }`}
          >
            All Categories
          </button>
          {categories.map((c) => (
            <button
              key={c.id}
              type="button"
              onClick={() => {
                setCategoryId(c.id);
                setSubcategoryId('');
                setType('');
                setPage(1);
              }}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition-colors ${
                categoryId === c.id
                  ? 'bg-emeraldDeep-800 text-white border-emeraldDeep-800'
                  : 'bg-stoneCream-50 text-emeraldDeep-900 border-stoneCream-200 hover:border-brassGold-400'
              }`}
            >
              {c.name}
            </button>
          ))}
        </div>
      </div>

      {/* Nested Subcategories */}
      {visibleSubcategories.length > 0 && (
        <div>
          <div className="text-[11px] font-extrabold uppercase tracking-wider text-slate-500 mb-2">
            Sub-Category
          </div>
          <div className="flex flex-wrap gap-1.5">
            {visibleSubcategories.map((sub) => (
              <button
                key={sub.id}
                type="button"
                onClick={() => {
                  setSubcategoryId(subcategoryId === sub.id ? '' : sub.id);
                  setPage(1);
                }}
                className={`px-2.5 py-1.5 rounded-lg text-[11px] font-semibold border transition-colors ${
                  subcategoryId === sub.id
                    ? 'bg-brassGold-500 text-emeraldDeep-950 border-brassGold-500 font-bold'
                    : 'bg-white text-slate-700 border-stoneCream-200 hover:border-brassGold-400'
                }`}
              >
                {sub.name}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Plot Size */}
      <div>
        <div className="text-[11px] font-extrabold uppercase tracking-wider text-slate-500 mb-2">
          Area Size (Marla)
        </div>
        <div className="grid grid-cols-3 gap-1.5">
          {[
            { val: '', label: 'Any' },
            { val: '4', label: '4 Marla' },
            { val: '5', label: '5 Marla' },
            { val: '7', label: '7 Marla' },
            { val: '10', label: '10 Marla' },
            { val: '1', label: '1 Kanal' },
            { val: '2', label: '2 Kanal' },
          ].map((sz) => (
            <button
              key={sz.label}
              type="button"
              onClick={() => {
                setAreaSize(sz.val);
                setPage(1);
              }}
              className={`py-1.5 px-2 rounded-lg text-[11px] font-bold border ${
                areaSize === sz.val
                  ? 'bg-emeraldDeep-800 text-white border-emeraldDeep-800'
                  : 'bg-stoneCream-50 text-emeraldDeep-900 border-stoneCream-200'
              }`}
            >
              {sz.label}
            </button>
          ))}
        </div>
      </div>

      {/* Road / Phase */}
      <div>
        <label htmlFor="filter-phase" className="block text-[11px] font-extrabold uppercase tracking-wider text-slate-500 mb-1.5">
          Road / Phase
        </label>
        <select
          id="filter-phase"
          name="filterPhase"
          value={phase}
          onChange={(e) => {
            setPhase(e.target.value);
            setPage(1);
          }}
          className="w-full min-h-[44px] rounded-xl bg-stoneCream-50 border border-stoneCream-200 px-3 py-2 text-xs font-semibold text-emeraldDeep-950"
        >
          <option value="">All Phases &amp; Roads</option>
          {CITI_PHASES.map((ph) => (
            <option key={ph} value={ph}>
              {ph}
            </option>
          ))}
        </select>
      </div>

      {/* Block */}
      <div>
        <label htmlFor="filter-block" className="block text-[11px] font-extrabold uppercase tracking-wider text-slate-500 mb-1.5">
          Block
        </label>
        <select
          id="filter-block"
          name="filterBlock"
          value={block}
          onChange={(e) => {
            setBlock(e.target.value);
            setPage(1);
          }}
          className="w-full min-h-[44px] rounded-xl bg-stoneCream-50 border border-stoneCream-200 px-3 py-2 text-xs font-semibold text-emeraldDeep-950"
        >
          <option value="">All Blocks</option>
          {CITI_BLOCKS.map((b) => (
            <option key={b} value={b}>
              {b}
            </option>
          ))}
        </select>
      </div>

      {/* Budget */}
      <div>
        <label htmlFor="filter-budget" className="block text-[11px] font-extrabold uppercase tracking-wider text-slate-500 mb-1.5">
          {purpose === 'rent' ? 'Monthly Rent Range' : 'Budget Range'}
        </label>
        <select
          id="filter-budget"
          name="filterBudget"
          value={budgetPreset}
          onChange={(e) => {
            setBudgetPreset(e.target.value);
            setPage(1);
          }}
          className="w-full min-h-[44px] rounded-xl bg-stoneCream-50 border border-stoneCream-200 px-3 py-2 text-xs font-semibold text-emeraldDeep-950"
        >
          <option value="">{purpose === 'rent' ? 'Any Monthly Rent' : 'Any Budget'}</option>
          {purpose === 'rent' ? (
            <>
              <option value="under-70k">Under PKR 70,000 / month</option>
              <option value="70k-120k">PKR 70,000 – 1.20 Lac / month</option>
              <option value="120k-200k">PKR 1.20 – 2.00 Lac / month</option>
              <option value="above-200k">Above PKR 2.00 Lac / month</option>
            </>
          ) : (
            <>
              <option value="under-50l">Under PKR 50 Lac</option>
              <option value="50l-1cr">PKR 50 Lac – 1 Crore</option>
              <option value="1cr-3cr">PKR 1 Crore – 3 Crore</option>
              <option value="above-3cr">Above PKR 3 Crore</option>
            </>
          )}
        </select>
      </div>

      <button
        type="button"
        onClick={onReset}
        className="w-full min-h-[44px] inline-flex items-center justify-center gap-1.5 py-2 rounded-xl border border-stoneCream-200 text-xs font-bold text-slate-600 hover:bg-stoneCream-100"
      >
        <RotateCcw className="w-3.5 h-3.5" />
        <span>Reset All Filters</span>
      </button>
    </div>
  );
}

export default function PropertyListContent({
  title,
  subtitle,
  defaultPurpose = '',
  defaultType = '',
  defaultFlashOnly = false,
  defaultPhase = '',
  defaultBlock = '',
  initialResult,
  initialCategories,
  initialSubcategories,
  initialSettings = null,
  seoContent,
}: PropertyListContentProps) {
  const [properties, setProperties] = useState<Property[]>(initialResult?.data || []);
  const [total, setTotal] = useState(initialResult?.total || 0);
  const [totalPages, setTotalPages] = useState(initialResult?.totalPages || 1);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(!initialResult);

  const [categories, setCategories] = useState<Category[]>(initialCategories || []);
  const [subcategories, setSubcategories] = useState<Subcategory[]>(initialSubcategories || []);
  const [settings, setSettings] = useState<SiteSettings | null>(initialSettings);

  // Filter States
  const [purpose, setPurpose] = useState<string>(defaultPurpose);
  const [type, setType] = useState<string>(defaultType);
  const [phase, setPhase] = useState<string>(defaultPhase);
  const [block, setBlock] = useState<string>(defaultBlock);
  const [categoryId, setCategoryId] = useState<string>('');
  const [subcategoryId, setSubcategoryId] = useState<string>('');
  const [areaSize, setAreaSize] = useState<string>('');
  const [budgetPreset, setBudgetPreset] = useState<string>('');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [flashOnly, setFlashOnly] = useState<boolean>(defaultFlashOnly);

  // Mobile Filter Drawer (pure button selection; closes only on Done)
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);

  // Hydrate initial URL query params once on mount
  const [urlHydrated, setUrlHydrated] = useState(false);
  const hasInteractedRef = useRef(false);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const sp = new URLSearchParams(window.location.search);
      const qParam = sp.get('q');
      const pParam = sp.get('purpose');
      const tParam = sp.get('type');
      const phParam = sp.get('phase');
      const bParam = sp.get('block');
      const sParam = sp.get('size');
      const catParam = sp.get('category');
      const budParam = sp.get('budget');
      if (qParam || pParam || tParam || phParam || bParam || sParam || catParam || budParam) {
        hasInteractedRef.current = true;
      }
      if (qParam) {
        setSearchQuery(qParam);
        if (!tParam) setType('');
      }
      if (pParam) setPurpose(pParam);
      if (tParam) setType(tParam);
      if (phParam) setPhase(phParam);
      if (bParam) setBlock(bParam);
      if (sParam) setAreaSize(sParam);
      if (budParam) setBudgetPreset(budParam);
      if (catParam) {
        setType('');
        const matchLocal = categories.find((c) => c.slug === catParam || c.id === catParam);
        if (matchLocal) {
          setCategoryId(matchLocal.id);
        } else {
          getCategories().then((cats) => {
            const found = cats.find((c) => c.slug === catParam || c.id === catParam);
            if (found) setCategoryId(found.id);
          });
        }
      }
    }
    setUrlHydrated(true);
  }, []);

  useEffect(() => {
    if (categories.length > 0 && subcategories.length > 0 && settings) return;
    Promise.all([getCategories(), getSubcategories(), getSiteSettings()]).then(
      ([cats, subs, sett]) => {
        if (cats.length > 0) setCategories((prev) => (JSON.stringify(prev) === JSON.stringify(cats) ? prev : cats));
        if (subs.length > 0) setSubcategories((prev) => (JSON.stringify(prev) === JSON.stringify(subs) ? prev : subs));
        if (sett) setSettings((prev) => (JSON.stringify(prev) === JSON.stringify(sett) ? prev : sett));
      }
    );
  }, []);

  const priceBounds = useMemo(() => {
    switch (budgetPreset) {
      case 'under-70k':
        return { minPrice: 0, maxPrice: 70000 };
      case '70k-120k':
        return { minPrice: 70000, maxPrice: 120000 };
      case '120k-200k':
        return { minPrice: 120000, maxPrice: 200000 };
      case 'above-200k':
        return { minPrice: 200000, maxPrice: 0 };
      case 'under-50l':
        return { minPrice: 0, maxPrice: 5000000 };
      case '50l-1cr':
        return { minPrice: 5000000, maxPrice: 10000000 };
      case '1cr-3cr':
        return { minPrice: 10000000, maxPrice: 30000000 };
      case 'above-3cr':
        return { minPrice: 30000000, maxPrice: 0 };
      default:
        return { minPrice: 0, maxPrice: 0 };
    }
  }, [budgetPreset]);

  const fetchList = async (targetPage = page, silent = false) => {
    if (!silent) setLoading(true);
    try {
      const res = await getProperties({
        purpose: purpose || undefined,
        type: type || undefined,
        society_phase: phase || undefined,
        block_name: block || undefined,
        category_id: categoryId || undefined,
        subcategory_id: subcategoryId || undefined,
        area_size: areaSize ? Number(areaSize) : undefined,
        minPrice: priceBounds.minPrice || undefined,
        maxPrice: priceBounds.maxPrice || undefined,
        searchQuery: searchQuery || undefined,
        is_flash_deal: flashOnly ? true : undefined,
        page: targetPage,
        limit: PAGE_SIZE,
      });
      setProperties((prev) => (JSON.stringify(prev) === JSON.stringify(res.data) ? prev : res.data));
      setTotal(res.total);
      setTotalPages(res.totalPages);
    } finally {
      setLoading(false);
    }
  };

  const fetchLatestRef = useRef<(targetPage?: number, silent?: boolean) => Promise<void>>(async () => {});
  fetchLatestRef.current = fetchList;

  useEffect(() => {
    if (!urlHydrated) return;
    const isInitialDefaultState =
      Boolean(initialResult) &&
      !hasInteractedRef.current &&
      page === 1 &&
      purpose === defaultPurpose &&
      type === defaultType &&
      phase === defaultPhase &&
      block === defaultBlock &&
      !categoryId &&
      !subcategoryId &&
      !areaSize &&
      !budgetPreset &&
      !searchQuery &&
      flashOnly === defaultFlashOnly;
    if (isInitialDefaultState) {
      fetchList(1, true);
      return;
    }
    hasInteractedRef.current = true;
    fetchList(page, false);
  }, [urlHydrated, page, purpose, type, phase, block, categoryId, subcategoryId, areaSize, budgetPreset, flashOnly, searchQuery]);

  useEffect(() => {
    const sync = () => fetchLatestRef.current(page, true);
    const syncCats = () => {
      getCategories().then((cats) => setCategories(cats));
      getSubcategories().then((subs) => setSubcategories(subs));
    };
    const syncSettings = () => {
      getSiteSettings().then((sett) => setSettings(sett));
    };
    window.addEventListener(DB_EVENTS.PROPERTIES_UPDATED, sync);
    window.addEventListener(DB_EVENTS.CATEGORIES_UPDATED, syncCats);
    window.addEventListener(DB_EVENTS.SETTINGS_UPDATED, syncSettings);
    return () => {
      window.removeEventListener(DB_EVENTS.PROPERTIES_UPDATED, sync);
      window.removeEventListener(DB_EVENTS.CATEGORIES_UPDATED, syncCats);
      window.removeEventListener(DB_EVENTS.SETTINGS_UPDATED, syncSettings);
    };
  }, [page]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    hasInteractedRef.current = true;
    setPage(1);
    fetchList(1);
  };

  const handleReset = () => {
    hasInteractedRef.current = true;
    setPurpose(defaultPurpose);
    setType(defaultType);
    setPhase(defaultPhase);
    setBlock(defaultBlock);
    setCategoryId('');
    setSubcategoryId('');
    setAreaSize('');
    setBudgetPreset('');
    setSearchQuery('');
    setFlashOnly(defaultFlashOnly);
    setPage(1);
    if (typeof window !== 'undefined' && window.location.search) {
      window.history.replaceState(null, '', window.location.pathname);
    }
  };

  const visibleSubcategories = useMemo(() => {
    if (!categoryId) return subcategories;
    return subcategories.filter((s) => s.category_id === categoryId);
  }, [categoryId, subcategories]);

  const filterControlProps: FilterControlsProps = {
    purpose,
    setPurpose: (v) => { hasInteractedRef.current = true; setPurpose(v); },
    categoryId,
    setCategoryId: (v) => { hasInteractedRef.current = true; setCategoryId(v); },
    subcategoryId,
    setSubcategoryId: (v) => { hasInteractedRef.current = true; setSubcategoryId(v); },
    setType: (v) => { hasInteractedRef.current = true; setType(v); },
    categories,
    visibleSubcategories,
    areaSize,
    setAreaSize: (v) => { hasInteractedRef.current = true; setAreaSize(v); },
    phase,
    setPhase: (v) => { hasInteractedRef.current = true; setPhase(v); },
    block,
    setBlock: (v) => { hasInteractedRef.current = true; setBlock(v); },
    budgetPreset,
    setBudgetPreset: (v) => { hasInteractedRef.current = true; setBudgetPreset(v); },
    setPage,
    onReset: handleReset,
  };

  return (
    <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-6 sm:py-10 space-y-6">
      {seoContent?.faqs && seoContent.faqs.length > 0 && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(buildFaqPageSchema(seoContent.faqs)).replace(/</g, '\\u003c'),
          }}
        />
      )}

      {/* Visible Breadcrumb */}
      <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs text-slate-500 font-semibold flex-wrap">
        <Link href="/" prefetch={false} className="hover:text-emeraldDeep-800">Home</Link>
        <ChevronRight className="w-3.5 h-3.5" />
        <span className="text-emeraldDeep-950 font-bold">{title}</span>
      </nav>

      {/* Page Header + Live Search */}
      <div className="bg-white border border-stoneCream-200 rounded-3xl p-4 sm:p-6 shadow-sm space-y-4">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-3">
          <div>
            <h1 className="font-serif text-2xl sm:text-3xl font-bold text-emeraldDeep-950">
              {title}
            </h1>
            <p className="text-xs sm:text-sm text-slate-600 mt-1">{subtitle}</p>
          </div>
          <div className="text-xs font-extrabold px-3 py-2 rounded-xl bg-emeraldDeep-50 text-emeraldDeep-800 border border-emeraldDeep-100 self-start">
            {`${total} Verified Listing${total === 1 ? '' : 's'} Found`}
          </div>
        </div>

        <form onSubmit={handleSearchSubmit} className="flex flex-col sm:flex-row gap-2.5">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              id="catalog-search-input"
              name="searchQuery"
              aria-label="Search listings by block, size, or keyword"
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search Hinglish or English: e.g. 5 marla plot, makaan, Glow Park, file, dukan..."
              className="w-full min-h-[44px] pl-10 pr-4 py-2.5 rounded-xl bg-stoneCream-50 border border-stoneCream-200 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-brassGold-500"
            />
          </div>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => setMobileFilterOpen(true)}
              className="lg:hidden flex-1 sm:flex-none inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl border border-emeraldDeep-800 text-emeraldDeep-900 font-bold text-xs min-h-[42px]"
            >
              <SlidersHorizontal className="w-4 h-4" />
              <span>Filters</span>
            </button>
            <button
              type="submit"
              className="flex-1 sm:flex-none px-5 py-2.5 rounded-xl bg-emeraldDeep-800 hover:bg-emeraldDeep-900 text-white font-bold text-xs min-h-[42px]"
            >
              Search
            </button>
          </div>
        </form>
      </div>

      {/* Main Content Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Desktop Sidebar */}
        <aside className="hidden lg:block lg:col-span-3 bg-white border border-stoneCream-200 rounded-3xl p-5 shadow-sm sticky top-24">
          <h2 className="font-extrabold text-sm text-emeraldDeep-950 mb-4 flex items-center gap-2">
            <SlidersHorizontal className="w-4 h-4 text-brassGold-600" />
            <span>Filter Inventory</span>
          </h2>
          <FilterControls {...filterControlProps} />
        </aside>

        {/* Results Grid (Strictly 8 per page + Numbered Pagination) */}
        <div className="lg:col-span-9 space-y-6">
          <div className="flex items-center justify-between gap-2">
            <h2 className="font-serif text-lg sm:text-xl font-bold text-emeraldDeep-950">
              {loading ? 'Loading Verified Listings...' : `${total} Active Listing${total === 1 ? '' : 's'} in Citi Housing Faisalabad`}
            </h2>
          </div>

          {loading ? (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-2 xl:grid-cols-4 gap-3 sm:gap-4">
              {Array.from({ length: 8 }).map((_, i) => (
                <PropertyCardSkeleton key={i} compact />
              ))}
            </div>
          ) : properties.length === 0 ? (
            <div className="bg-white border border-stoneCream-200 rounded-3xl p-8 text-center space-y-3">
              <h3 className="font-bold text-lg text-emeraldDeep-950">
                {purpose === 'rent' ? 'No rental houses or apartments match your filter yet' : 'No exact match in current filter'}
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 max-w-md mx-auto">
                {purpose === 'rent'
                  ? 'Try resetting filters or message Property Bank on WhatsApp 0302 8658450 for 5 Marla, 10 Marla house & apartment rental options.'
                  : 'Try resetting filters or contact Property Bank directly on WhatsApp 0302 8658450 for off-market plots & houses.'}
              </p>
              <button
                type="button"
                onClick={handleReset}
                className="min-h-[44px] px-5 py-2.5 rounded-xl bg-emeraldDeep-800 text-white text-xs font-bold"
              >
                Show All Properties
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-2 xl:grid-cols-4 gap-2.5 sm:gap-4">
              {properties.map((p) => (
                <PropertyCard
                  key={p.id}
                  property={p}
                  compact
                  whatsappNumber={settings?.whatsapp}
                />
              ))}
            </div>
          )}

          {/* Numbered Pagination (1, 2, 3, 4...) */}
          {totalPages > 1 && (
            <div className="flex flex-wrap items-center justify-center gap-2 pt-2">
              <button
                type="button"
                disabled={page <= 1}
                onClick={() => {
                  setPage((p) => Math.max(1, p - 1));
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="inline-flex items-center gap-1 px-3 py-2 rounded-xl border border-stoneCream-200 bg-white text-xs font-bold disabled:opacity-40"
              >
                <ChevronLeft className="w-4 h-4" />
                <span>Prev</span>
              </button>

              {Array.from({ length: totalPages }, (_, idx) => idx + 1).map((num) => (
                <button
                  key={num}
                  type="button"
                  onClick={() => {
                    setPage(num);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className={`min-w-[44px] min-h-[44px] px-3 rounded-xl text-xs font-extrabold transition-colors ${
                    page === num
                      ? 'bg-emeraldDeep-800 text-white shadow'
                      : 'bg-white border border-stoneCream-200 text-emeraldDeep-900 hover:bg-stoneCream-100'
                  }`}
                >
                  {num}
                </button>
              ))}

              <button
                type="button"
                disabled={page >= totalPages}
                onClick={() => {
                  setPage((p) => Math.min(totalPages, p + 1));
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="inline-flex items-center gap-1 px-3 py-2 rounded-xl border border-stoneCream-200 bg-white text-xs font-bold disabled:opacity-40"
              >
                <span>Next</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          )}

          <PropertyAlertBox purpose={purpose === 'rent' ? 'rent' : 'buy'} />

          {seoContent && (
            <section className="bg-white border border-stoneCream-200 rounded-3xl p-5 sm:p-7 space-y-5 shadow-sm">
              <h2 className="font-serif text-lg sm:text-xl font-bold text-emeraldDeep-950">
                {seoContent.heading}
              </h2>
              <div className="space-y-3 text-xs sm:text-sm text-slate-700 leading-relaxed">
                {seoContent.paragraphs.map((p, idx) => (
                  <p key={idx}>{p}</p>
                ))}
              </div>
              {seoContent.tableTitle && seoContent.tableHeaders && seoContent.tableRows && (
                <div className="space-y-2 pt-2">
                  <h3 className="font-extrabold text-sm text-emeraldDeep-950">{seoContent.tableTitle}</h3>
                  <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse text-xs">
                      <thead>
                        <tr className="bg-emeraldDeep-900 text-white">
                          {seoContent.tableHeaders.map((h) => (
                            <th key={h} className="p-2.5 whitespace-nowrap">{h}</th>
                          ))}
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-stoneCream-200">
                        {seoContent.tableRows.map((row, idx) => (
                          <tr key={idx} className={idx % 2 === 1 ? 'bg-stoneCream-50' : ''}>
                            {row.map((cell, ci) => (
                              <td key={ci} className={ci === 0 ? 'p-2.5 font-bold text-emeraldDeep-950' : 'p-2.5 text-slate-700'}>
                                {cell}
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}
              {seoContent.faqs && seoContent.faqs.length > 0 && (
                <div className="space-y-2.5 pt-2">
                  <h3 className="font-extrabold text-sm text-emeraldDeep-950">Common Buyer Questions</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {seoContent.faqs.map((f) => (
                      <div key={f.q} className="p-3.5 rounded-2xl bg-stoneCream-50 border border-stoneCream-200 space-y-1">
                        <h4 className="font-bold text-xs sm:text-sm text-emeraldDeep-950">{f.q}</h4>
                        <p className="text-xs text-slate-600 leading-relaxed">{f.a}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </section>
          )}
        </div>
      </div>

      {/* Mobile Filter Drawer (Does NOT close on tap — closes ONLY on Done button) */}
      {mobileFilterOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-end sm:items-center justify-center">
          <div className="bg-white w-full max-w-lg rounded-t-3xl sm:rounded-3xl max-h-[85vh] flex flex-col overflow-hidden">
            <div className="p-4 border-b border-stoneCream-200 flex items-center justify-between">
              <h2 className="font-extrabold text-sm text-emeraldDeep-950">Filter Properties</h2>
              <button
                type="button"
                onClick={() => setMobileFilterOpen(false)}
                aria-label="Close filter drawer"
                className="p-1.5 rounded-lg bg-stoneCream-100"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="p-4 overflow-y-auto flex-1">
              <FilterControls {...filterControlProps} />
            </div>
            <div className="p-4 border-t border-stoneCream-200 bg-stoneCream-50">
              <button
                type="button"
                onClick={() => setMobileFilterOpen(false)}
                className="w-full py-3 rounded-xl bg-emeraldDeep-800 text-white text-xs font-extrabold"
              >
                Done ({total} Properties)
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
