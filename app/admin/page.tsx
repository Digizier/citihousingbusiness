'use client';

import React, { useState, useEffect, useMemo } from 'react';
import Link from 'next/link';
import {
  LayoutDashboard,
  Building,
  Image as ImageIcon,
  MessageSquare,
  Settings,
  Plus,
  Trash2,
  Edit3,
  Search,
  Upload,
  CheckCircle2,
  AlertCircle,
  X,
  ExternalLink,
  Eye,
  EyeOff,
  LogOut,
  RefreshCw,
  FileText,
  Download,
  Printer,
  BarChart3,
  Briefcase,
  ChevronDown,
  ChevronRight,
  FolderTree,
  BellRing,
  Menu,
  Star,
  Copy,
  Share2,
  MapPin,
  Sparkles,
  Phone,
  MessageCircle,
  TrendingUp,
  Activity,
  MousePointerClick,
} from 'lucide-react';
import SearchableSelect from '@/components/SearchableSelect';
import SharePropertyButton from '@/components/SharePropertyButton';
import {
  verifyAdminPassword,
  checkAdminSessionValid,
  setAdminSessionToken,
  adminLogout,
  adminLoadDashboardBundle,
  adminSaveProperty,
  adminDeleteProperty,
  adminSaveCategory,
  adminDeleteCategory,
  adminSaveSubcategory,
  adminDeleteSubcategory,
  adminSaveBanner,
  adminDeleteBanner,
  adminSaveSociety,
  adminDeleteSociety,
  adminUpdateInquiry,
  adminDeleteInquiry,
  adminClearAllInquiries,
  adminDeleteAlert,
  adminSaveSiteSettings,
  getAdminPaymentProofSignedUrl,
  exportPropertiesToCsv,
} from '@/lib/db';
import { uploadWebpImageToBucket, uploadPdfToStorage } from '@/lib/image-compressor';
import { downloadInquiryInvoice } from '@/lib/invoice-generator';
import { getAnalyticsData, adminResetAnalytics } from '@/lib/analytics';
import { parsePropertySpecs, serializePropertyFeatures, CustomSpecification } from '@/lib/specs-helper';
import {
  CITI_PHASES,
  CITI_BLOCKS,
  PAKISTAN_CITIES,
  PROPERTY_TYPES,
  AREA_UNITS,
  DEFAULT_AMENITIES,
  BUSINESS_IDENTITY,
} from '@/lib/constants';
import { formatPKRPrice, slugify, buildWhatsAppHref } from '@/lib/utils';
import AdminCrmSuite, { CrmSubTab } from '@/components/AdminCrmSuite';
import {
  Property,
  Category,
  Subcategory,
  HeroBanner,
  Inquiry,
  PropertyAlert,
  SiteSettings,
  Society,
  CrmInventoryItem,
  AnalyticsSummary,
} from '@/lib/types';

type AdminTab =
  | 'overview'
  | 'crm'
  | 'properties'
  | 'categories'
  | 'banners'
  | 'societies'
  | 'inquiries'
  | 'alerts'
  | 'analytics'
  | 'settings';

export default function AdminPage() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [checkingSession, setCheckingSession] = useState(true);
  const [passwordInput, setPasswordInput] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loginError, setLoginError] = useState<string | false>(false);
  const [loggingIn, setLoggingIn] = useState(false);

  const [activeTab, setActiveTab] = useState<AdminTab>('overview');
  const [crmSubTab, setCrmSubTab] = useState<CrmSubTab>('crm-dashboard');
  const [crmMenuOpen, setCrmMenuOpen] = useState(true);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  // Live Database States (ZERO localStorage)
  const [properties, setProperties] = useState<Property[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [subcategories, setSubcategories] = useState<Subcategory[]>([]);
  const [banners, setBanners] = useState<HeroBanner[]>([]);
  const [societies, setSocieties] = useState<Society[]>([]);
  const [inquiries, setInquiries] = useState<Inquiry[]>([]);
  const [crmInventory, setCrmInventory] = useState<CrmInventoryItem[]>([]);
  const [alerts, setAlerts] = useState<PropertyAlert[]>([]);
  const [settings, setSettings] = useState<SiteSettings | null>(null);
  const [loading, setLoading] = useState(false);
  const [lastSyncedAt, setLastSyncedAt] = useState<string>('');

  // Analytics
  const [analyticsRange, setAnalyticsRange] = useState<'today' | 'week' | 'month'>('month');
  const [analyticsData, setAnalyticsData] = useState<AnalyticsSummary | null>(null);

  // Toast & Custom Delete Modal (NO browser localhost confirm/alert)
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'error' } | null>(null);
  const showToast = (message: string, type: 'success' | 'error' = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3500);
  };

  const [deleteConfirm, setDeleteConfirm] = useState<{
    isOpen: boolean;
    title: string;
    description: string;
    onConfirm: () => Promise<void> | void;
  }>({ isOpen: false, title: '', description: '', onConfirm: () => {} });

  // Property Modal
  const [propertyModalOpen, setPropertyModalOpen] = useState(false);
  const [editingProperty, setEditingProperty] = useState<Partial<Property> | null>(null);
  const [showBedrooms, setShowBedrooms] = useState(false);
  const [showBathrooms, setShowBathrooms] = useState(false);
  const [customSpecs, setCustomSpecs] = useState<CustomSpecification[]>([]);
  const [newAmenity, setNewAmenity] = useState('');
  const [customImageUrl, setCustomImageUrl] = useState('');
  const [uploadingPropImg, setUploadingPropImg] = useState(false);
  const [savingProp, setSavingProp] = useState(false);
  const [propertySearch, setPropertySearch] = useState('');

  // Category & Subcategory State
  const [catModalOpen, setCatModalOpen] = useState(false);
  const [editingCat, setEditingCat] = useState<Partial<Category> | null>(null);
  const [uploadingCatImg, setUploadingCatImg] = useState(false);
  const [subModalOpen, setSubModalOpen] = useState(false);
  const [editingSub, setEditingSub] = useState<Partial<Subcategory> | null>(null);

  // Image-Only Banner State
  const [bannerModalOpen, setBannerModalOpen] = useState(false);
  const [editingBanner, setEditingBanner] = useState<Partial<HeroBanner> | null>(null);
  const [uploadingBannerImg, setUploadingBannerImg] = useState(false);

  // Society Map State
  const [editingSociety, setEditingSociety] = useState<Partial<Society> | null>(null);
  const [societySearch, setSocietySearch] = useState('');
  const [uploadingPdf, setUploadingPdf] = useState(false);
  const [uploadingSocImg, setUploadingSocImg] = useState(false);
  const [pdfPreview, setPdfPreview] = useState<{ open: boolean; url: string; title: string }>({ open: false, url: '', title: '' });

  // Inquiry & Payment Proof Eye Modal
  const [inquirySearch, setInquirySearch] = useState('');
  const [inquiryStatusFilter, setInquiryStatusFilter] = useState('all');
  const [proofModal, setProofModal] = useState<{ open: boolean; url: string; title: string }>({ open: false, url: '', title: '' });

  // Analytics Loading
  const [analyticsLoading, setAnalyticsLoading] = useState(false);

  // Settings Password Update
  const [newAdminPassword, setNewAdminPassword] = useState('');
  const [showNewPass, setShowNewPass] = useState(false);

  useEffect(() => {
    checkAdminSessionValid().then((valid) => {
      setIsAuthenticated(valid);
      setCheckingSession(false);
    });
  }, []);

  const loadData = async (quiet = false) => {
    if (!quiet) setLoading(true);
    try {
      const bundle = await adminLoadDashboardBundle();
      setProperties(bundle.properties);
      setCategories(bundle.categories);
      setSubcategories(bundle.subcategories);
      setBanners(bundle.banners);
      setSocieties(bundle.societies);
      setInquiries(bundle.inquiries);
      setCrmInventory(bundle.crm_inventory);
      setAlerts(bundle.alerts);
      setSettings(bundle.settings);
      setLastSyncedAt(new Date().toLocaleTimeString('en-PK', { hour: '2-digit', minute: '2-digit', second: '2-digit' }));
    } catch (err: any) {
      if (!quiet) showToast(err.message || 'Could not sync database', 'error');
    } finally {
      if (!quiet) setLoading(false);
    }
  };

  useEffect(() => {
    if (!isAuthenticated) return;
    loadData();
  }, [isAuthenticated]);

  // Quiet 30-second background data auto-sync (NEVER reloads page or disrupts open modals)
  useEffect(() => {
    if (!isAuthenticated) return;
    const isModalBusy =
      propertyModalOpen || catModalOpen || subModalOpen || bannerModalOpen || Boolean(editingSociety) || deleteConfirm.isOpen;
    if (isModalBusy) return;

    const timer = setInterval(() => {
      loadData(true);
    }, 30000);
    return () => clearInterval(timer);
  }, [isAuthenticated, propertyModalOpen, catModalOpen, subModalOpen, bannerModalOpen, editingSociety, deleteConfirm.isOpen]);

  const refreshAnalytics = async (range = analyticsRange) => {
    setAnalyticsLoading(true);
    try {
      const data = await getAnalyticsData(range);
      setAnalyticsData(data);
    } finally {
      setAnalyticsLoading(false);
    }
  };

  useEffect(() => {
    if (isAuthenticated && activeTab === 'analytics') {
      refreshAnalytics(analyticsRange);
    }
  }, [isAuthenticated, activeTab, analyticsRange]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoggingIn(true);
    setLoginError(false);
    try {
      const res = await verifyAdminPassword(passwordInput);
      if (res.valid) {
        setIsAuthenticated(true);
        setPasswordInput('');
        showToast('Control Center Unlocked');
      } else if (res.locked) {
        setLoginError('Too many failed attempts. Please wait 15 minutes before trying again.');
      } else {
        setLoginError('Invalid administrative password. Please re-enter.');
      }
    } finally {
      setLoggingIn(false);
    }
  };

  const handleLogout = async () => {
    await adminLogout();
    setIsAuthenticated(false);
  };

  /* ---------------- PROPERTY CRUD ---------------- */
  const syncCategoryForType = (typeVal: string): string => {
    const t = typeVal.toLowerCase();
    if (t.includes('home') || t.includes('house') || t.includes('villa') || t.includes('portion')) {
      return categories.find((c) => c.id === 'cat-homes' || c.slug.includes('home'))?.id || 'cat-homes';
    }
    if (t.includes('commercial') || t.includes('shop') || t.includes('plaza')) {
      return categories.find((c) => c.id === 'cat-commercial' || c.slug.includes('commercial'))?.id || 'cat-commercial';
    }
    if (t.includes('flat') || t.includes('apart')) {
      return categories.find((c) => c.id === 'cat-flats' || c.slug.includes('flat'))?.id || 'cat-flats';
    }
    return categories.find((c) => c.id === 'cat-plots' || c.slug.includes('plot'))?.id || categories[0]?.id || 'cat-plots';
  };

  const syncTypeForCategory = (catId: string): string => {
    const c = categories.find((x) => x.id === catId);
    const key = `${catId} ${c?.slug || ''} ${c?.name || ''}`.toLowerCase();
    if (key.includes('home') || key.includes('house') || key.includes('villa')) return 'Homes';
    if (key.includes('commercial') || key.includes('shop')) return 'Commercial';
    if (key.includes('flat') || key.includes('apart')) return 'Flats';
    return 'Plots';
  };

  const openNewPropertyModal = () => {
    setShowBedrooms(false);
    setShowBathrooms(false);
    setCustomSpecs([]);
    setNewAmenity('');
    setCustomImageUrl('');
    setEditingProperty({
      title: '',
      slug: '',
      purpose: 'buy',
      type: 'Plots',
      category_id: categories[0]?.id || 'cat-plots',
      subcategory_id: '',
      society_phase: CITI_PHASES[0],
      block_name: CITI_BLOCKS[0],
      plot_number: '',
      price: 0,
      city: 'Faisalabad',
      location: 'Citi Housing Samundri Road, Faisalabad',
      area_size: 5,
      area_unit: 'Marla',
      bedrooms: 0,
      bathrooms: 0,
      description: '',
      features: ['Underground Electricity', '24/7 Gated Security'],
      thumbnail_url: '',
      images: [],
      youtube_url: '',
      map_url: '',
      possession_status: 'On-Ground Possession',
      fda_status: 'Chak 234/RB Approved',
      agent_name: BUSINESS_IDENTITY.shortName,
      agent_phone: BUSINESS_IDENTITY.phoneDisplay,
      agent_whatsapp: BUSINESS_IDENTITY.whatsappNumber,
      is_featured: true,
      is_week_featured: false,
      is_flash_deal: false,
      is_active: true,
    });
    setPropertyModalOpen(true);
  };

  const openEditPropertyModal = (p: Property) => {
    const parsed = parsePropertySpecs(p.features, p.bedrooms, p.bathrooms);
    setShowBedrooms(parsed.show_bedrooms);
    setShowBathrooms(parsed.show_bathrooms);
    setCustomSpecs(parsed.custom_specs);
    setNewAmenity('');
    setCustomImageUrl('');
    setEditingProperty({
      ...p,
      features: parsed.amenities,
      images: Array.isArray(p.images) && p.images.length > 0 ? p.images : p.thumbnail_url ? [p.thumbnail_url] : [],
      agent_name: p.agent_name || BUSINESS_IDENTITY.shortName,
      agent_phone: p.agent_phone || BUSINESS_IDENTITY.phoneDisplay,
      agent_whatsapp: p.agent_whatsapp || BUSINESS_IDENTITY.whatsappNumber,
    });
    setPropertyModalOpen(true);
  };

  const handlePropertyImagesUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;
    setUploadingPropImg(true);
    try {
      const urls = await Promise.all(
        Array.from(files).map((f) => uploadWebpImageToBucket(f, 'property-images', { maxWidth: 1400, maxSizeKb: 170 }))
      );
      setEditingProperty((prev) => {
        if (!prev) return prev;
        const nextImgs = [...(prev.images || []), ...urls];
        return {
          ...prev,
          thumbnail_url: prev.thumbnail_url || urls[0] || '',
          images: nextImgs,
        };
      });
      showToast(`${urls.length} WebP image(s) compressed & uploaded`);
    } catch (err: any) {
      showToast(err.message || 'Upload failed', 'error');
    } finally {
      e.target.value = '';
      setUploadingPropImg(false);
    }
  };

  const handleSaveProperty = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingProperty?.title?.trim()) return showToast('Property title required', 'error');
    setSavingProp(true);
    try {
      const cleanAmenities = (editingProperty.features || []).filter((f) => !f.startsWith('__'));
      const serialized = serializePropertyFeatures(cleanAmenities, showBedrooms, showBathrooms, customSpecs);
      const rawSlug = editingProperty.slug?.trim() || editingProperty.title;
      const finalSlug = slugify(rawSlug) || `${slugify(editingProperty.title)}-${Date.now().toString().slice(-4)}`;

      await adminSaveProperty({
        ...editingProperty,
        slug: finalSlug,
        price: Number(editingProperty.price || 0),
        bedrooms: showBedrooms ? Number(editingProperty.bedrooms || 0) : 0,
        bathrooms: showBathrooms ? Number(editingProperty.bathrooms || 0) : 0,
        features: serialized,
        thumbnail_url: editingProperty.thumbnail_url || editingProperty.images?.[0] || '/images/cat-plots.webp',
        images: editingProperty.images?.length ? editingProperty.images : [editingProperty.thumbnail_url || '/images/cat-plots.webp'],
      });
      setPropertyModalOpen(false);
      showToast('Property saved to live database');
      await loadData(true);
    } catch (err: any) {
      showToast(err.message || 'Save failed', 'error');
    } finally {
      setSavingProp(false);
    }
  };

  const handlePublishCrmPlot = (plot: CrmInventoryItem) => {
    const propType = plot.category.includes('House')
      ? 'Homes'
      : plot.category.includes('Commercial')
      ? 'Commercial'
      : 'Plots';
    setShowBedrooms(propType === 'Homes');
    setShowBathrooms(propType === 'Homes');
    setCustomSpecs([]);
    setNewAmenity('');
    setCustomImageUrl('');
    setEditingProperty({
      title: `${plot.size_value} ${plot.size_unit} ${plot.category} #${plot.plot_number.replace(/^#+/, '')} in ${plot.block} — ${plot.society_phase}`,
      slug: `${slugify(`${plot.size_value}-${plot.size_unit}-${plot.block}-plot-${plot.plot_number}`)}-${Date.now().toString().slice(-4)}`,
      purpose: plot.category === 'Rental' ? 'rent' : 'buy',
      type: propType,
      category_id: syncCategoryForType(propType),
      subcategory_id: '',
      society_phase: plot.society_phase,
      block_name: plot.block,
      plot_number: plot.plot_number.replace(/^#+/, ''),
      price: plot.demand_price || 0,
      city: 'Faisalabad',
      location: `${plot.block}, ${plot.society_phase}, Faisalabad`,
      area_size: plot.size_value,
      area_unit: plot.size_unit,
      bedrooms: propType === 'Homes' ? 3 : 0,
      bathrooms: propType === 'Homes' ? 3 : 0,
      description: `${plot.size_value} ${plot.size_unit} ${plot.category} in ${plot.block}. Road width: ${plot.road_width || 'Standard'}. ${plot.plot_features || ''}`.trim(),
      features: ['Underground Electricity', '24/7 Gated Security'],
      thumbnail_url: '/images/cat-plots.webp',
      images: ['/images/cat-plots.webp'],
      agent_name: BUSINESS_IDENTITY.shortName,
      agent_phone: BUSINESS_IDENTITY.phoneDisplay,
      agent_whatsapp: BUSINESS_IDENTITY.whatsappNumber,
      is_featured: true,
      is_active: true,
    });
    setActiveTab('properties');
    setPropertyModalOpen(true);
    showToast(`Loaded Plot #${plot.plot_number} into Listing Editor`);
  };

  const availableTypes = useMemo(() => {
    const fromProps = properties.map((p) => p.type).filter(Boolean);
    return Array.from(new Set([...PROPERTY_TYPES, ...fromProps]));
  }, [properties]);

  const availableCities = useMemo(() => {
    const fromProps = properties.map((p) => p.city).filter(Boolean);
    const fromSocs = societies.map((s) => s.city).filter(Boolean);
    return Array.from(new Set([...PAKISTAN_CITIES, ...fromProps, ...fromSocs]));
  }, [properties, societies]);

  const availableUnits = useMemo(() => {
    const fromProps = properties.map((p) => p.area_unit).filter(Boolean);
    return Array.from(new Set([...AREA_UNITS, ...fromProps]));
  }, [properties]);

  /* ---------------- RENDER LOGIN GATE ---------------- */
  if (checkingSession) {
    return (
      <div className="min-h-screen bg-slate-950 flex items-center justify-center p-6">
        <div className="w-64 h-12 rounded-2xl shimmer-flash" />
      </div>
    );
  }

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-slate-950 flex items-center justify-center p-4">
        <div className="w-full max-w-md bg-slate-900 border border-slate-800 rounded-3xl p-7 text-center space-y-5 shadow-2xl">
          <img src="/logo.webp" alt="Property Bank Real Estate" className="w-16 h-16 mx-auto object-contain" />
          <div>
            <h1 className="text-lg font-extrabold text-white">Property Bank Control Center</h1>
            <p className="text-xs text-slate-400 mt-1">
              Enter your administrative security password to manage CitiHousingBusiness.com
            </p>
          </div>
          <form onSubmit={handleLogin} className="space-y-4">
            <div className="relative">
              <input
                id="admin-pin-input"
                name="adminPin"
                aria-label="Master Security Password"
                autoComplete="current-password"
                type={showPassword ? 'text' : 'password'}
                value={passwordInput}
                onChange={(e) => {
                  setPasswordInput(e.target.value);
                  setLoginError(false);
                }}
                placeholder="Enter Master Password"
                className="w-full rounded-2xl bg-slate-950 border border-slate-700 py-3 pl-4 pr-11 text-sm text-white focus:outline-none focus:ring-2 focus:ring-brassGold-500"
              />
              <button
                type="button"
                onClick={() => setShowPassword((p) => !p)}
                aria-label={showPassword ? 'Hide password' : 'Show password'}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white p-1"
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
            {loginError && (
              <p className="text-xs text-red-400 font-semibold">
                {loginError}
              </p>
            )}
            <button
              type="submit"
              disabled={loggingIn}
              className="w-full py-3 rounded-2xl bg-brassGold-500 hover:bg-brassGold-400 text-slate-950 font-extrabold text-xs uppercase tracking-wider"
            >
              {loggingIn ? 'Verifying...' : 'Unlock Control Center'}
            </button>
          </form>
          <Link href="/" prefetch={false} className="inline-block text-xs text-slate-400 hover:text-white">
            ← Return to Public Website
          </Link>
        </div>
      </div>
    );
  }

  const filteredProps = properties.filter((p) =>
    `${p.title} ${p.location} ${p.city} ${p.block_name || ''} ${p.society_phase || ''}`.toLowerCase().includes(propertySearch.toLowerCase())
  );

  const filteredSocieties = societies.filter((s) =>
    `${s.name} ${s.city} ${s.location || ''}`.toLowerCase().includes(societySearch.toLowerCase())
  );

  const filteredInquiries = inquiries.filter((i) => {
    const q = inquirySearch.toLowerCase().trim();
    const matchesQ = !q || `${i.name} ${i.phone} ${i.property_title || ''} ${i.message || ''}`.toLowerCase().includes(q);
    const matchesStatus = inquiryStatusFilter === 'all' || (i.status || 'New').toLowerCase() === inquiryStatusFilter.toLowerCase();
    return matchesQ && matchesStatus;
  });

  return (
    <div className="min-h-screen md:h-screen md:overflow-hidden bg-slate-950 text-slate-100 flex flex-col md:flex-row">
      {/* Toast (bottom-right so it never covers Sync Now or modal close buttons) */}
      {toast && (
        <div className={`fixed bottom-5 right-5 z-[70] px-4 py-3 rounded-2xl text-xs font-bold flex items-center gap-2 shadow-2xl border ${
          toast.type === 'success' ? 'bg-emerald-950 text-emerald-300 border-emerald-700' : 'bg-red-950 text-red-300 border-red-700'
        }`}>
          {toast.type === 'success' ? <CheckCircle2 className="w-4 h-4" /> : <AlertCircle className="w-4 h-4" />}
          <span>{toast.message}</span>
        </div>
      )}

      {/* Custom Delete Modal */}
      {deleteConfirm.isOpen && (
        <div className="fixed inset-0 z-[60] bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 max-w-md w-full text-center space-y-4">
            <AlertCircle className="w-10 h-10 text-red-500 mx-auto" />
            <h3 className="text-base font-bold text-white">{deleteConfirm.title}</h3>
            <p className="text-xs text-slate-400">{deleteConfirm.description}</p>
            <div className="flex gap-3 pt-2">
              <button type="button" onClick={() => setDeleteConfirm((p) => ({ ...p, isOpen: false }))} className="flex-1 py-2.5 rounded-xl bg-slate-800 text-xs font-bold text-slate-300">
                Cancel
              </button>
              <button
                type="button"
                onClick={async () => {
                  try {
                    await deleteConfirm.onConfirm();
                  } catch (err: any) {
                    showToast(err.message || 'Delete failed', 'error');
                  } finally {
                    setDeleteConfirm((p) => ({ ...p, isOpen: false }));
                  }
                }}
                className="flex-1 py-2.5 rounded-xl bg-red-600 text-xs font-bold text-white"
              >
                Confirm Delete
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Mobile Top Bar for Admin */}
      <div className="md:hidden bg-slate-900 border-b border-slate-800 px-4 py-3 flex items-center justify-between sticky top-0 z-40">
        <div className="flex items-center gap-2.5">
          <img src="/logo.webp" alt="Property Bank" className="w-9 h-9 object-contain" />
          <div className="font-extrabold text-xs text-white">Property Bank Control</div>
        </div>
        <button type="button" onClick={() => setMobileNavOpen((p) => !p)} className="p-2 rounded-xl bg-slate-800 text-white">
          {mobileNavOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Fixed Independent Left Sidebar */}
      <aside
        className={`${
          mobileNavOpen ? 'flex' : 'hidden'
        } md:flex w-full md:w-64 bg-slate-900 border-b md:border-b-0 md:border-r border-slate-800 flex-shrink-0 flex-col justify-between p-4 md:h-screen md:sticky md:top-0 md:overflow-y-auto`}
      >
        <div className="space-y-4">
          <div className="hidden md:flex items-center gap-3 pb-4 border-b border-slate-800">
            <img src="/logo.webp" alt="Property Bank" className="w-10 h-10 object-contain" />
            <div>
              <div className="font-extrabold text-xs text-white leading-tight">Property Bank</div>
              <div className="text-[10px] font-bold text-brassGold-400">Control Center</div>
            </div>
          </div>

          <nav className="space-y-1 text-xs font-bold">
            {[
              { id: 'overview', label: 'Overview', icon: LayoutDashboard },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => { setActiveTab(item.id as AdminTab); setMobileNavOpen(false); }}
                  className={`w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl transition-colors ${
                    activeTab === item.id ? 'bg-brassGold-500 text-slate-950 font-extrabold' : 'text-slate-300 hover:bg-slate-800'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{item.label}</span>
                </button>
              );
            })}

            {/* CRM Suite Collapsible */}
            <div className="space-y-1">
              <button
                type="button"
                onClick={() => {
                  if (activeTab === 'crm') setCrmMenuOpen((p) => !p);
                  else { setActiveTab('crm'); setCrmMenuOpen(true); }
                }}
                className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl ${
                  activeTab === 'crm' ? 'bg-brassGold-500/20 text-brassGold-300 border border-brassGold-500/30' : 'text-slate-300 hover:bg-slate-800'
                }`}
              >
                <span className="flex items-center gap-2.5"><Briefcase className="w-4 h-4" />CRM Suite</span>
                {crmMenuOpen ? <ChevronDown className="w-3.5 h-3.5" /> : <ChevronRight className="w-3.5 h-3.5" />}
              </button>
              {crmMenuOpen && (
                <div className="pl-4 space-y-1 border-l border-slate-800 ml-3">
                  {[
                    { id: 'crm-dashboard', label: 'CRM Dashboard' },
                    { id: 'crm-inventory', label: 'Plot Inventory' },
                    { id: 'crm-leads', label: 'Leads Pipeline' },
                    { id: 'crm-deals', label: 'Due Follow-ups' },
                  ].map((s) => (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => { setActiveTab('crm'); setCrmSubTab(s.id as CrmSubTab); setMobileNavOpen(false); }}
                      className={`w-full text-left px-3 py-1.5 rounded-lg text-[11px] ${
                        activeTab === 'crm' && crmSubTab === s.id ? 'bg-brassGold-500 text-slate-950 font-extrabold' : 'text-slate-400 hover:text-white'
                      }`}
                    >
                      {s.label}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {[
              { id: 'properties', label: `Properties (${properties.length})`, icon: Building },
              { id: 'categories', label: 'Categories & Trees', icon: FolderTree },
              { id: 'banners', label: 'Banners Hub', icon: ImageIcon },
              { id: 'societies', label: 'Society Maps & PDFs', icon: FileText },
              { id: 'inquiries', label: `Inquiries & Proofs (${inquiries.length})`, icon: MessageSquare },
              { id: 'alerts', label: `Property Alerts (${alerts.length})`, icon: BellRing },
              { id: 'analytics', label: 'Analytics & Insights', icon: BarChart3 },
              { id: 'settings', label: 'Company Settings', icon: Settings },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => { setActiveTab(item.id as AdminTab); setMobileNavOpen(false); }}
                  className={`w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl transition-colors ${
                    activeTab === item.id ? 'bg-brassGold-500 text-slate-950 font-extrabold' : 'text-slate-300 hover:bg-slate-800'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span className="truncate">{item.label}</span>
                </button>
              );
            })}
          </nav>
        </div>

        <div className="pt-4 border-t border-slate-800 space-y-2">
          <Link href="/" target="_blank" prefetch={false} className="w-full flex items-center justify-center gap-2 py-2 rounded-xl bg-slate-800 text-xs font-bold text-slate-200 hover:bg-slate-700">
            <ExternalLink className="w-3.5 h-3.5" />
            <span>Open Public Site</span>
          </Link>
          <button type="button" onClick={handleLogout} className="w-full flex items-center justify-center gap-2 py-2 rounded-xl text-red-400 hover:bg-red-950/50 text-xs font-bold">
            <LogOut className="w-3.5 h-3.5" />
            <span>Lock Control Center</span>
          </button>
        </div>
      </aside>

      {/* Independently Scrollable Right Content Area */}
      <main className="flex-1 p-4 sm:p-6 lg:p-8 overflow-y-auto md:h-screen space-y-6">
        {/* Top Live Sync Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 bg-slate-900 border border-slate-800 rounded-2xl px-4 py-2.5 text-xs">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="font-bold text-emerald-300">Cloud Database Live • 30s Auto-Sync</span>
            {lastSyncedAt && <span className="text-slate-400">({lastSyncedAt})</span>}
          </div>
          <button
            type="button"
            onClick={() => loadData(false)}
            disabled={loading}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-white font-bold"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
            <span>Sync Now</span>
          </button>
        </div>

        {/* OVERVIEW TAB */}
        {activeTab === 'overview' && (
          <div className="space-y-6">
            <div className="grid grid-cols-2 lg:grid-cols-5 gap-3 sm:gap-4">
              <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4">
                <div className="text-[11px] font-bold text-slate-400 uppercase">Website Listings</div>
                <div className="text-2xl font-black text-white mt-1">{properties.length}</div>
                <div className="text-[10px] text-emerald-400 font-bold mt-0.5">{properties.filter((p) => p.is_active !== false).length} Live</div>
              </div>
              <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4">
                <div className="text-[11px] font-bold text-slate-400 uppercase">CRM Plots</div>
                <div className="text-2xl font-black text-brassGold-400 mt-1">{crmInventory.length}</div>
                <div className="text-[10px] text-slate-400 mt-0.5">{societies.length} Master Plans</div>
              </div>
              <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4">
                <div className="text-[11px] font-bold text-slate-400 uppercase">New / Total Inquiries</div>
                <div className="text-2xl font-black text-amber-400 mt-1">
                  {inquiries.filter((i) => i.status === 'New').length} / {inquiries.length}
                </div>
                <div className="text-[10px] text-slate-400 mt-0.5">Awaiting follow-up</div>
              </div>
              <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4">
                <div className="text-[11px] font-bold text-slate-400 uppercase">Active Banners</div>
                <div className="text-2xl font-black text-white mt-1">{banners.length}</div>
                <div className="text-[10px] text-emerald-400 mt-0.5">Live on homepage</div>
              </div>
              <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4">
                <div className="text-[11px] font-bold text-slate-400 uppercase">Property Alerts</div>
                <div className="text-2xl font-black text-emerald-400 mt-1">{alerts.length}</div>
                <div className="text-[10px] text-slate-400 mt-0.5">Subscriber alerts</div>
              </div>
            </div>

            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 space-y-3">
              <h3 className="text-sm font-bold text-white">Quick Administrative Actions</h3>
              <div className="flex flex-wrap gap-3">
                <button type="button" onClick={openNewPropertyModal} className="px-4 py-2.5 rounded-xl bg-brassGold-500 text-slate-950 font-extrabold text-xs flex items-center gap-1.5">
                  <Plus className="w-4 h-4" /> Add New Property
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setActiveTab('societies');
                    setEditingSociety({ name: '', city: 'Faisalabad', location: '', description: '', master_plan_pdf_url: '', master_plan_image_url: '', is_active: true, is_featured: false });
                  }}
                  className="px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-bold text-xs flex items-center gap-1.5"
                >
                  <FileText className="w-4 h-4 text-brassGold-400" /> Upload Master Plan PDF
                </button>
                <button type="button" onClick={() => setActiveTab('banners')} className="px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-bold text-xs flex items-center gap-1.5">
                  <ImageIcon className="w-4 h-4" /> Banners Hub
                </button>
                <button type="button" onClick={() => setActiveTab('analytics')} className="px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-bold text-xs flex items-center gap-1.5">
                  <BarChart3 className="w-4 h-4 text-brassGold-400" /> View Analytics &amp; Insights
                </button>
                <button type="button" onClick={() => { setActiveTab('crm'); setCrmSubTab('crm-inventory'); }} className="px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-brassGold-300 font-bold text-xs flex items-center gap-1.5 border border-brassGold-500/30">
                  <Briefcase className="w-4 h-4 text-brassGold-400" /> Open CRM Plot Sheet
                </button>
              </div>
            </div>
          </div>
        )}

        {/* CRM TAB */}
        {activeTab === 'crm' && (
          <AdminCrmSuite
            activeSubTab={crmSubTab}
            onSelectSubTab={setCrmSubTab}
            properties={properties}
            inquiries={inquiries}
            inventory={crmInventory}
            settings={settings}
            onRefreshData={() => loadData(true)}
            onShowToast={showToast}
            onPublishPlotToWebsite={handlePublishCrmPlot}
            onEditWebsiteProperty={openEditPropertyModal}
            onDeleteConfirm={(opts) => setDeleteConfirm({ isOpen: true, ...opts })}
          />
        )}

        {/* PROPERTIES MANAGER TAB (TABLE + MOBILE CARDS + LIVE LINK + CSV EXPORT) */}
        {activeTab === 'properties' && (
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="relative flex-1 min-w-[200px]">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input type="text" value={propertySearch} onChange={(e) => setPropertySearch(e.target.value)} placeholder="Search listings by title, city, block, or phase..." className="w-full pl-9 pr-3 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-xs text-white" />
              </div>
              <div className="flex flex-wrap gap-2">
                <button type="button" onClick={() => exportPropertiesToCsv(properties, categories, subcategories)} className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-emerald-300 text-xs font-bold">
                  <Download className="w-4 h-4" /> Download All CSV
                </button>
                <button type="button" onClick={openNewPropertyModal} className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-brassGold-500 text-slate-950 text-xs font-extrabold">
                  <Plus className="w-4 h-4" /> Add Listing
                </button>
              </div>
            </div>

            {/* Desktop Table View */}
            <div className="hidden lg:block bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="bg-slate-950 text-slate-400 font-bold uppercase tracking-wider border-b border-slate-800">
                    <tr>
                      <th className="p-4">Property</th>
                      <th className="p-4">Type / Purpose</th>
                      <th className="p-4">Demand Price</th>
                      <th className="p-4">Location / Block</th>
                      <th className="p-4">Status</th>
                      <th className="p-4 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800/70">
                    {filteredProps.length > 0 ? (
                      filteredProps.map((prop) => (
                        <tr key={prop.id} className="hover:bg-slate-800/40 transition-colors">
                          <td className="p-4">
                            <div className="flex items-center gap-3">
                              <a
                                href={`/property/${prop.slug || prop.id}/`}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="w-12 h-12 rounded-xl overflow-hidden bg-slate-800 flex-shrink-0 block hover:opacity-80"
                                title="View Live on Website"
                              >
                                <img src={prop.thumbnail_url || '/images/cat-plots.webp'} alt={prop.title} className="w-full h-full object-cover" />
                              </a>
                              <div className="min-w-0 max-w-xs">
                                <a
                                  href={`/property/${prop.slug || prop.id}/`}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="font-bold text-white line-clamp-1 hover:text-brassGold-400 transition-colors"
                                >
                                  {prop.title}
                                </a>
                                <div className="text-[11px] text-slate-400 mt-0.5 flex flex-wrap gap-1.5">
                                  <span>{prop.area_size} {prop.area_unit}</span>
                                  {prop.is_week_featured && <span className="px-1.5 py-0.2 rounded bg-brassGold-500 text-slate-950 text-[10px] font-extrabold">Week Pick</span>}
                                  {prop.is_flash_deal && <span className="px-1.5 py-0.2 rounded bg-amber-500/20 text-amber-300 text-[10px] font-bold">Flash Deal</span>}
                                </div>
                              </div>
                            </div>
                          </td>
                          <td className="p-4">
                            <span className="font-semibold text-white">{prop.type}</span>
                            <div className="text-[10px] uppercase font-bold text-emerald-400">
                              {prop.purpose === 'buy' ? 'For Sale' : 'For Rent'}
                            </div>
                          </td>
                          <td className="p-4 font-black text-brassGold-400">
                            {prop.price > 0 ? `PKR ${formatPKRPrice(prop.price)}` : 'Call for Price'}
                          </td>
                          <td className="p-4 text-slate-300 max-w-[220px]">
                            <div className="truncate font-semibold text-white">{prop.block_name || prop.city}</div>
                            <div className="text-[11px] text-slate-400 truncate">{prop.location}</div>
                          </td>
                          <td className="p-4">
                            <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${prop.is_active !== false ? 'bg-emerald-950 text-emerald-300 border border-emerald-800' : 'bg-red-950 text-red-300 border border-red-800'}`}>
                              {prop.is_active !== false ? 'Active' : 'Hidden'}
                            </span>
                          </td>
                          <td className="p-4 text-right">
                            <div className="inline-flex items-center gap-1.5">
                              <SharePropertyButton property={prop} settings={settings} variant="icon" />
                              <a
                                href={`/property/${prop.slug || prop.id}/`}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="p-1.5 rounded-lg text-brassGold-400 hover:bg-slate-800"
                                title="View Live Listing"
                              >
                                <ExternalLink className="w-4 h-4" />
                              </a>
                              <button type="button" onClick={() => openEditPropertyModal(prop)} className="p-1.5 rounded-lg text-slate-300 hover:text-white hover:bg-slate-800" title="Edit">
                                <Edit3 className="w-4 h-4" />
                              </button>
                              <button
                                type="button"
                                onClick={() =>
                                  setDeleteConfirm({
                                    isOpen: true,
                                    title: 'Delete Property?',
                                    description: `Delete "${prop.title}" permanently from Cloud Database & Storage?`,
                                    onConfirm: async () => {
                                      await adminDeleteProperty(prop.id);
                                      showToast('Property & photos permanently deleted');
                                      await loadData(true);
                                    },
                                  })
                                }
                                className="p-1.5 rounded-lg text-red-400 hover:bg-red-950/60"
                                title="Delete"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td colSpan={6} className="p-8 text-center text-slate-500">No properties found matching your search.</td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Mobile Card View */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 lg:hidden">
              {filteredProps.map((prop) => (
                <div key={prop.id} className="bg-slate-900 border border-slate-800 rounded-2xl p-4 flex gap-3.5 items-start">
                  <img src={prop.thumbnail_url || '/images/cat-plots.webp'} alt={prop.title} className="w-24 h-20 rounded-xl object-cover flex-shrink-0 bg-slate-800" />
                  <div className="flex-1 min-w-0 space-y-1">
                    <div className="flex flex-wrap gap-1 text-[10px] font-bold">
                      <span className="px-2 py-0.5 rounded bg-slate-800 text-white uppercase">{prop.purpose}</span>
                      {prop.is_week_featured && <span className="px-2 py-0.5 rounded bg-brassGold-500 text-slate-950">Week Pick</span>}
                      {prop.is_flash_deal && <span className="px-2 py-0.5 rounded bg-amber-500/20 text-amber-300">Flash Deal</span>}
                      {prop.is_active === false && <span className="px-2 py-0.5 rounded bg-red-500/20 text-red-300">Hidden</span>}
                    </div>
                    <h3 className="font-bold text-xs sm:text-sm text-white line-clamp-1">{prop.title}</h3>
                    <div className="text-xs font-extrabold text-emerald-400">
                      {prop.price > 0 ? `PKR ${formatPKRPrice(prop.price)}` : 'Call'} • {prop.area_size} {prop.area_unit}
                    </div>
                    <div className="flex flex-wrap gap-2 pt-1">
                      <SharePropertyButton
                        property={prop}
                        settings={settings}
                        variant="badge"
                        className="px-2.5 py-1 !rounded-lg !bg-blue-950/60 hover:!bg-blue-900/70 !text-blue-200 border border-blue-800/70"
                      />
                      <a href={`/property/${prop.slug || prop.id}/`} target="_blank" rel="noopener noreferrer" className="px-2.5 py-1 rounded-lg bg-slate-800 text-xs font-bold text-brassGold-300 inline-flex items-center gap-1">
                        <ExternalLink className="w-3 h-3" /> Live
                      </a>
                      <button type="button" onClick={() => openEditPropertyModal(prop)} className="px-3 py-1 rounded-lg bg-slate-800 text-xs font-bold text-white hover:bg-slate-700 inline-flex items-center gap-1">
                        <Edit3 className="w-3 h-3" /> Edit
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          setDeleteConfirm({
                            isOpen: true,
                            title: 'Delete Property?',
                            description: `Delete "${prop.title}" permanently from Cloud Database & Storage?`,
                            onConfirm: async () => {
                              await adminDeleteProperty(prop.id);
                              showToast('Property & photos permanently deleted');
                              await loadData(true);
                            },
                          })
                        }
                        className="px-3 py-1 rounded-lg bg-red-950/60 text-xs font-bold text-red-400 hover:bg-red-600 hover:text-white inline-flex items-center gap-1"
                      >
                        <Trash2 className="w-3 h-3" /> Delete
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* DARAZ-STYLE CATEGORIES & NESTED SUBCATEGORIES MANAGER */}
        {activeTab === 'categories' && (
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h2 className="text-lg font-extrabold text-white">Categories &amp; Multi-Level Sub-Categories</h2>
                <p className="text-xs text-slate-400">Main categories carry compressed WebP images and &quot;Top Categories&quot; toggle; sub-categories support multi-level Daraz-style nesting with zero image upload needed.</p>
              </div>
              <button
                type="button"
                onClick={() => { setEditingCat({ name: '', slug: '', image_url: '/images/cat-plots.webp', show_in_top_categories: true, sort_order: categories.length + 1 }); setCatModalOpen(true); }}
                className="px-4 py-2.5 rounded-xl bg-brassGold-500 text-slate-950 font-extrabold text-xs flex items-center gap-1.5"
              >
                <Plus className="w-4 h-4" /> Add Main Category
              </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              {categories.map((cat) => {
                const catSubs = subcategories.filter((s) => s.category_id === cat.id);
                const topSubs = catSubs.filter((s) => !s.parent_subcategory_id);

                return (
                  <div key={cat.id} className="bg-slate-900 border border-slate-800 rounded-2xl p-4 space-y-3">
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex items-center gap-3 min-w-0">
                        <img src={cat.image_url || '/images/cat-plots.webp'} alt={cat.name} className="w-14 h-12 rounded-xl object-cover flex-shrink-0" />
                        <div className="min-w-0">
                          <div className="font-extrabold text-sm text-white truncate">{cat.name}</div>
                          <div className="text-[11px] text-slate-400">
                            {cat.show_in_top_categories !== false ? 'Shown in Top Categories' : 'Hidden from Top Categories'}
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-1.5 flex-shrink-0">
                        <button type="button" onClick={() => { setEditingSub({ category_id: cat.id, parent_subcategory_id: null, name: '', sort_order: catSubs.length + 1 }); setSubModalOpen(true); }} className="px-2.5 py-1.5 rounded-lg bg-emerald-600/20 text-emerald-300 text-[11px] font-bold">
                          + Sub
                        </button>
                        <button type="button" onClick={() => { setEditingCat(cat); setCatModalOpen(true); }} className="p-1.5 rounded-lg bg-slate-800 text-slate-300">
                          <Edit3 className="w-3.5 h-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            setDeleteConfirm({
                              isOpen: true,
                              title: 'Delete Category?',
                              description: `Delete "${cat.name}" and all nested subcategories?`,
                              onConfirm: async () => {
                                await adminDeleteCategory(cat.id);
                                showToast('Category deleted');
                                await loadData(true);
                              },
                            })
                          }
                          className="p-1.5 rounded-lg bg-red-950/60 text-red-400"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>

                    {/* Multi-level Nested Subcategories Tree */}
                    <div className="space-y-1.5 pl-3 border-l border-slate-800">
                      {topSubs.map((sub) => {
                        const children = catSubs.filter((c) => c.parent_subcategory_id === sub.id);
                        return (
                          <div key={sub.id} className="space-y-1">
                            <div className="flex items-center justify-between bg-slate-950/70 px-3 py-1.5 rounded-lg text-xs">
                              <span className="font-semibold text-slate-200">{sub.name}</span>
                              <div className="flex items-center gap-1.5">
                                <button type="button" onClick={() => { setEditingSub({ category_id: cat.id, parent_subcategory_id: sub.id, name: '', sort_order: children.length + 1 }); setSubModalOpen(true); }} className="text-[10px] font-bold text-brassGold-300 hover:underline">
                                  + Child
                                </button>
                                <button type="button" onClick={() => { setEditingSub(sub); setSubModalOpen(true); }} className="text-slate-400 hover:text-white"><Edit3 className="w-3 h-3" /></button>
                                <button
                                  type="button"
                                  onClick={() => setDeleteConfirm({ isOpen: true, title: 'Delete Sub-Category?', description: `Remove "${sub.name}"?`, onConfirm: async () => { await adminDeleteSubcategory(sub.id); showToast('Deleted'); await loadData(true); } })}
                                  className="text-red-400"
                                >
                                  <Trash2 className="w-3 h-3" />
                                </button>
                              </div>
                            </div>
                            {children.map((ch) => (
                              <div key={ch.id} className="ml-4 flex items-center justify-between bg-slate-950/40 px-3 py-1 rounded-lg text-[11px] text-slate-400">
                                <span>↳ {ch.name}</span>
                                <div className="flex items-center gap-1.5">
                                  <button type="button" onClick={() => { setEditingSub(ch); setSubModalOpen(true); }} className="hover:text-white"><Edit3 className="w-3 h-3" /></button>
                                  <button type="button" onClick={() => setDeleteConfirm({ isOpen: true, title: 'Delete Sub-Category?', description: `Remove "${ch.name}"?`, onConfirm: async () => { await adminDeleteSubcategory(ch.id); showToast('Deleted'); await loadData(true); } })} className="text-red-400"><Trash2 className="w-3 h-3" /></button>
                                </div>
                              </div>
                            ))}
                          </div>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* BANNERS HUB (IMAGE-ONLY, EXACT RECOMMENDED SIZE, ZERO TEXT/BUTTON OVERLAY FIELDS) */}
        {activeTab === 'banners' && (
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h2 className="text-lg font-extrabold text-white">Banners Hub (Image-Only Responsive Banners)</h2>
                <p className="text-xs text-slate-400">
                  Recommended Size: <strong className="text-brassGold-300">1280 × 480 px</strong> (16:6 landscape, centered subject for full mobile &amp; desktop visibility). Automatically compressed to lightweight WebP.
                </p>
              </div>
              <button
                type="button"
                onClick={() => { setEditingBanner({ image_url: '', is_active: true, sort_order: banners.length + 1 }); setBannerModalOpen(true); }}
                className="px-4 py-2.5 rounded-xl bg-brassGold-500 text-slate-950 font-extrabold text-xs flex items-center gap-1.5"
              >
                <Plus className="w-4 h-4" /> Upload New Banner
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {banners.map((b, idx) => (
                <div key={b.id} className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden">
                  <div className="aspect-[16/7] bg-slate-950">
                    <img src={b.image_url} alt={`Website Banner ${idx + 1}`} className="w-full h-full object-cover" />
                  </div>
                  <div className="p-3 flex items-center justify-between text-xs">
                    <span className="font-bold text-slate-300">
                      Order #{b.sort_order} • {b.is_active ? 'Active' : 'Hidden'}
                    </span>
                    <div className="flex gap-2">
                      <button type="button" onClick={() => { setEditingBanner(b); setBannerModalOpen(true); }} className="p-1.5 rounded-lg bg-slate-800 text-white"><Edit3 className="w-3.5 h-3.5" /></button>
                      <button
                        type="button"
                        onClick={() =>
                          setDeleteConfirm({
                            isOpen: true,
                            title: 'Delete Banner?',
                            description: 'Remove this banner permanently from database and cloud storage?',
                            onConfirm: async () => {
                              await adminDeleteBanner(b.id);
                              showToast('Banner deleted from database & storage');
                              await loadData(true);
                            },
                          })
                        }
                        className="p-1.5 rounded-lg bg-red-950/60 text-red-400"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* SOCIETY MAPS & PDFS */}
        {activeTab === 'societies' && (
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="text-lg font-extrabold text-white">Plot &amp; Society Master Plans (PDF + WebP)</h2>
                <p className="text-xs text-slate-400">Upload, manage, and share high-definition printable PDF layout maps</p>
              </div>
              <button
                type="button"
                onClick={() =>
                  setEditingSociety({
                    name: '',
                    city: 'Faisalabad',
                    location: '',
                    description: '',
                    master_plan_pdf_url: '',
                    master_plan_image_url: '',
                    is_active: true,
                    is_featured: false,
                  })
                }
                className="px-4 py-2.5 rounded-xl bg-brassGold-500 text-slate-950 font-extrabold text-xs flex items-center gap-1.5"
              >
                <Plus className="w-4 h-4" /> Add Master Plan
              </button>
            </div>

            <div className="relative max-w-md">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={societySearch}
                onChange={(e) => setSocietySearch(e.target.value)}
                placeholder="Search master plans by society, city, or location..."
                className="w-full pl-9 pr-3 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-xs text-white"
              />
            </div>

            <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden">
              {filteredSocieties.length === 0 ? (
                <div className="p-8 text-center text-xs text-slate-500">No Society Master Plans found.</div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse text-xs">
                    <thead>
                      <tr className="border-b border-slate-800 bg-slate-950/60 text-slate-400 font-bold uppercase text-[10px]">
                        <th className="p-3.5">Map #</th>
                        <th className="p-3.5">Society / Title</th>
                        <th className="p-3.5">City &amp; Location</th>
                        <th className="p-3.5">Attached PDF</th>
                        <th className="p-3.5">Status</th>
                        <th className="p-3.5 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-800">
                      {filteredSocieties.map((s, idx) => (
                        <tr key={s.id} className="hover:bg-slate-800/40">
                          <td className="p-3.5">
                            <span className="px-2 py-1 rounded-lg bg-brassGold-500/15 text-brassGold-300 font-extrabold text-[11px] border border-brassGold-500/30">
                              PDF #{idx + 1}
                            </span>
                          </td>
                          <td className="p-3.5">
                            <div className="flex items-center gap-3">
                              <img src={s.master_plan_image_url || s.image_url || '/images/cat-plots.webp'} alt={s.name} className="w-12 h-10 rounded-xl object-cover bg-slate-950 flex-shrink-0" />
                              <div className="min-w-0 max-w-xs">
                                <div className="font-bold text-white truncate">{s.name}</div>
                                <div className="text-[11px] text-slate-400 truncate">{s.description || 'Master plan blueprint'}</div>
                              </div>
                            </div>
                          </td>
                          <td className="p-3.5">
                            <div className="font-bold text-slate-200">{s.city || 'Faisalabad'}</div>
                            <div className="text-[11px] text-slate-400 truncate max-w-[200px]">{s.location}</div>
                          </td>
                          <td className="p-3.5 font-mono text-[11px]">
                            {s.master_plan_pdf_url ? (
                              <span className="text-brassGold-300 truncate block max-w-[180px]">{s.master_plan_pdf_url}</span>
                            ) : (
                              <span className="text-slate-500">No PDF Attached</span>
                            )}
                          </td>
                          <td className="p-3.5">
                            <div className="flex flex-col gap-1">
                              <span className={`px-2 py-0.5 rounded text-[10px] font-bold w-fit ${s.is_active !== false ? 'bg-emerald-500/20 text-emerald-300' : 'bg-red-500/20 text-red-300'}`}>
                                {s.is_active !== false ? 'Active' : 'Disabled'}
                              </span>
                              {s.is_featured && (
                                <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-brassGold-500/20 text-brassGold-300 w-fit">★ Featured</span>
                              )}
                            </div>
                          </td>
                          <td className="p-3.5 text-right">
                            <div className="inline-flex items-center gap-1.5">
                              {s.master_plan_pdf_url && (
                                <>
                                  <button type="button" onClick={() => setPdfPreview({ open: true, url: s.master_plan_pdf_url!, title: s.name })} className="p-1.5 rounded-lg bg-slate-800 text-brassGold-300" title="Preview PDF">
                                    <Eye className="w-3.5 h-3.5" />
                                  </button>
                                  <a href={s.master_plan_pdf_url} download target="_blank" rel="noopener noreferrer" className="p-1.5 rounded-lg bg-slate-800 text-emerald-400" title="Download PDF">
                                    <Download className="w-3.5 h-3.5" />
                                  </a>
                                </>
                              )}
                              <button
                                type="button"
                                onClick={async () => {
                                  const shareUrl = `${window.location.origin}/society-maps/?map=${s.slug || slugify(s.name)}&view=1`;
                                  try {
                                    await navigator.clipboard.writeText(shareUrl);
                                    showToast(`Share link for "${s.name}" copied!`);
                                  } catch {
                                    showToast(`Link: ${shareUrl}`);
                                  }
                                }}
                                className="p-1.5 rounded-lg bg-slate-800 text-brassGold-300"
                                title="Copy Public Share Link"
                              >
                                <Share2 className="w-3.5 h-3.5" />
                              </button>
                              <button type="button" onClick={() => setEditingSociety(s)} className="p-1.5 rounded-lg bg-slate-800 text-white" title="Edit">
                                <Edit3 className="w-3.5 h-3.5" />
                              </button>
                              <button
                                type="button"
                                onClick={() => setDeleteConfirm({ isOpen: true, title: 'Delete Master Plan?', description: `Remove "${s.name}" permanently?`, onConfirm: async () => { await adminDeleteSociety(s.id); showToast('Master plan deleted'); await loadData(true); } })}
                                className="p-1.5 rounded-lg bg-red-950/60 text-red-400"
                                title="Delete"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </div>
        )}

        {/* INQUIRIES, SUBMISSIONS & PAYMENT PROOF VIEWER */}
        {activeTab === 'inquiries' && (
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-2 flex-1">
                <div className="relative flex-1 min-w-[200px]">
                  <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input type="text" value={inquirySearch} onChange={(e) => setInquirySearch(e.target.value)} placeholder="Search inquiries, submissions, payment proofs..." className="w-full pl-9 pr-3 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-xs text-white" />
                </div>
                <select
                  value={inquiryStatusFilter}
                  onChange={(e) => setInquiryStatusFilter(e.target.value)}
                  className="rounded-xl bg-slate-900 border border-slate-800 px-3 py-2.5 text-xs font-bold text-white"
                >
                  <option value="all">All Statuses ({inquiries.length})</option>
                  <option value="new">New</option>
                  <option value="contacted">Contacted</option>
                  <option value="confirmed">Confirmed</option>
                  <option value="approved">Approved</option>
                  <option value="closed">Closed</option>
                </select>
                <span className="px-3 py-2 rounded-xl bg-slate-900 border border-slate-800 text-xs font-bold text-slate-300">
                  {filteredInquiries.length} {filteredInquiries.length === 1 ? 'Lead' : 'Leads'}
                </span>
              </div>
              {inquiries.length > 0 && (
                <button
                  type="button"
                  onClick={() => setDeleteConfirm({ isOpen: true, title: 'Clear All Inquiries?', description: 'Permanently delete ALL inquiries and uploaded customer photos?', onConfirm: async () => { await adminClearAllInquiries(); showToast('All inquiries cleared'); await loadData(true); } })}
                  className="px-4 py-2.5 rounded-xl bg-red-950/60 border border-red-800 text-red-300 text-xs font-bold"
                >
                  Clear All
                </button>
              )}
            </div>

            <div className="space-y-3">
              {filteredInquiries.length > 0 ? (
                filteredInquiries.map((inq) => (
                  <div key={inq.id} className="bg-slate-900 border border-slate-800 rounded-2xl p-4 space-y-2.5">
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="font-extrabold text-sm text-white">{inq.name}</span>
                          <a href={buildWhatsAppHref(`Assalam-o-Alaikum ${inq.name}, regarding your inquiry with Property Bank...`, inq.phone)} target="_blank" rel="noopener noreferrer" className="text-xs font-bold text-emerald-400 hover:underline inline-flex items-center gap-1">
                            <Phone className="w-3 h-3" /> {inq.phone}
                          </a>
                          <span className="px-2 py-0.5 rounded bg-slate-800 text-[10px] font-bold text-slate-300">{inq.type || 'Direct Inquiry'}</span>
                        </div>
                        {inq.property_title && <div className="text-xs text-emerald-300 font-semibold mt-0.5">{inq.property_title}</div>}
                      </div>

                      <div className="flex flex-wrap items-center gap-2">
                        {inq.payment_proof_url && (
                          <button
                            type="button"
                            onClick={async () => {
                              try {
                                const signed = await getAdminPaymentProofSignedUrl(inq.payment_proof_url!);
                                setProofModal({ open: true, url: signed, title: `${inq.name} — ${inq.payment_method || 'Payment Proof'}` });
                              } catch (err: any) {
                                showToast(err.message || 'Could not load payment proof', 'error');
                              }
                            }}
                            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-emerald-600 text-white text-xs font-extrabold"
                          >
                            <Eye className="w-3.5 h-3.5" />
                            <span>View Proof</span>
                          </button>
                        )}
                        <select
                          value={inq.status || 'New'}
                          onChange={async (e) => {
                            try {
                              await adminUpdateInquiry(inq.id, { status: e.target.value });
                              showToast('Status updated');
                              await loadData(true);
                            } catch (err: any) {
                              showToast(err.message || 'Status update failed', 'error');
                            }
                          }}
                          className="rounded-lg bg-slate-950 border border-slate-700 px-2.5 py-1.5 text-xs font-bold text-white"
                        >
                          <option value="New">New</option>
                          <option value="Contacted">Contacted</option>
                          <option value="Confirmed">Confirmed</option>
                          <option value="Approved">Approved</option>
                          <option value="Closed">Closed</option>
                        </select>
                        <button type="button" onClick={() => downloadInquiryInvoice(inq, settings)} className="px-2.5 py-1.5 rounded-lg bg-slate-800 text-white text-xs font-bold inline-flex items-center gap-1">
                          <Printer className="w-3.5 h-3.5" /> Slip
                        </button>
                        <a
                          href={buildWhatsAppHref(`Assalam-o-Alaikum ${inq.name}, regarding your Citi Housing inquiry with Property Bank...`, inq.phone)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="px-2.5 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold inline-flex items-center gap-1"
                        >
                          <MessageCircle className="w-3.5 h-3.5" /> WhatsApp
                        </a>
                        <button
                          type="button"
                          onClick={() => setDeleteConfirm({ isOpen: true, title: 'Delete Inquiry?', description: `Remove inquiry from ${inq.name}?`, onConfirm: async () => { await adminDeleteInquiry(inq.id); showToast('Inquiry deleted'); await loadData(true); } })}
                          className="p-1.5 rounded-lg bg-red-950/60 text-red-400"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                    {inq.message && <p className="text-xs text-slate-300 bg-slate-950/60 p-2.5 rounded-xl whitespace-pre-line">{inq.message}</p>}
                    {inq.listing_data && (
                      <div className="flex flex-wrap items-center justify-between gap-2 bg-slate-950/60 p-2.5 rounded-xl text-xs">
                        <span className="text-slate-300">Client Listing Submission: {inq.listing_data.title} — PKR {formatPKRPrice(Number(inq.listing_data.price || 0))}</span>
                        <button
                          type="button"
                          onClick={() => {
                            const d = inq.listing_data || {};
                            const parsed = parsePropertySpecs(d.features, d.bedrooms ?? 0, d.bathrooms ?? 0);
                            setShowBedrooms(parsed.show_bedrooms);
                            setShowBathrooms(parsed.show_bathrooms);
                            setCustomSpecs(parsed.custom_specs);
                            setNewAmenity('');
                            setCustomImageUrl('');
                            const propType = d.type || 'Plots';
                            setEditingProperty({
                              title: d.title || inq.property_title || 'Property in Citi Housing Faisalabad',
                              slug: slugify(d.slug || d.title || `property-${Date.now()}`),
                              purpose: d.purpose || 'buy',
                              type: propType,
                              category_id: d.category_id || syncCategoryForType(propType),
                              subcategory_id: d.subcategory_id || '',
                              society_phase: d.society_phase || CITI_PHASES[0],
                              block_name: d.block_name || CITI_BLOCKS[0],
                              price: Number(d.price || 0),
                              city: d.city || 'Faisalabad',
                              location: d.location || 'Citi Housing, Faisalabad',
                              area_size: d.area_size || 5,
                              area_unit: d.area_unit || 'Marla',
                              bedrooms: d.bedrooms ?? 0,
                              bathrooms: d.bathrooms ?? 0,
                              description: d.description || inq.message || '',
                              features: parsed.amenities.length > 0 ? parsed.amenities : ['Underground Electricity', '24/7 Gated Security'],
                              thumbnail_url: d.thumbnail_url || (Array.isArray(d.images) && d.images[0]) || '',
                              images: Array.isArray(d.images) ? d.images : d.thumbnail_url ? [d.thumbnail_url] : [],
                              youtube_url: d.youtube_url || '',
                              map_url: d.map_url || '',
                              agent_name: d.agent_name || inq.name || BUSINESS_IDENTITY.shortName,
                              agent_phone: d.agent_phone || inq.phone || BUSINESS_IDENTITY.phoneDisplay,
                              agent_whatsapp: d.agent_whatsapp || BUSINESS_IDENTITY.whatsappNumber,
                              is_featured: false,
                              is_active: true,
                            });
                            setPropertyModalOpen(true);
                            showToast('Loaded client submission into Listing Editor for review');
                          }}
                          className="px-3 py-1 rounded-lg bg-brassGold-500 text-slate-950 font-extrabold"
                        >
                          Approve &amp; Edit
                        </button>
                      </div>
                    )}
                  </div>
                ))
              ) : (
                <div className="bg-slate-900 border border-slate-800 rounded-2xl p-8 text-center text-xs text-slate-500">
                  No matching inquiries found.
                </div>
              )}
            </div>
          </div>
        )}

        {/* PROPERTY ALERTS TAB */}
        {activeTab === 'alerts' && (
          <div className="space-y-4">
            <h2 className="text-lg font-extrabold text-white">New Property Alert Subscribers</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {alerts.map((al) => (
                <div key={al.id} className="bg-slate-900 border border-slate-800 rounded-2xl p-4 flex items-center justify-between gap-3">
                  <div className="text-xs space-y-1">
                    <div className="font-extrabold text-white text-sm">{al.name} — <span className="text-brassGold-300">{al.phone}</span></div>
                    <div className="text-slate-400">{al.preferred_size} • {al.preferred_block} {al.max_budget ? `• Max ${al.max_budget}` : ''}</div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setDeleteConfirm({ isOpen: true, title: 'Delete Alert?', description: `Remove subscriber ${al.name}?`, onConfirm: async () => { await adminDeleteAlert(al.id); showToast('Alert deleted'); await loadData(true); } })}
                    className="p-2 rounded-lg bg-red-950/60 text-red-400"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ANALYTICS TAB (KPI CARDS + DAILY CHART + PERFORMANCE TABLE) */}
        {activeTab === 'analytics' && (
          <div className="space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <div className="flex items-center gap-2">
                  <h2 className="text-lg font-extrabold text-white">Analytics &amp; Customer Insights</h2>
                  <span className="px-2 py-0.5 rounded-full text-[10px] font-black uppercase bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                    Live Data
                  </span>
                </div>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <div className="bg-slate-900 border border-slate-800 p-1 rounded-xl flex gap-1 text-xs font-bold">
                  {[
                    { id: 'today', label: 'Today' },
                    { id: 'week', label: 'Last 7 Days' },
                    { id: 'month', label: 'Full Month (Day 1-31)' },
                  ].map((r) => (
                    <button
                      key={r.id}
                      type="button"
                      onClick={() => setAnalyticsRange(r.id as 'today' | 'week' | 'month')}
                      className={`px-3 py-1.5 rounded-lg ${analyticsRange === r.id ? 'bg-brassGold-500 text-slate-950 font-extrabold' : 'text-slate-300 hover:text-white'}`}
                    >
                      {r.label}
                    </button>
                  ))}
                </div>
                <button
                  type="button"
                  onClick={() => refreshAnalytics(analyticsRange)}
                  disabled={analyticsLoading}
                  className="p-2.5 rounded-xl bg-slate-900 border border-slate-800 text-slate-300 hover:text-white"
                  title="Refresh Analytics"
                >
                  <RefreshCw className={`w-4 h-4 ${analyticsLoading ? 'animate-spin text-brassGold-400' : ''}`} />
                </button>
                <button
                  type="button"
                  onClick={() => setDeleteConfirm({ isOpen: true, title: 'Reset Analytics?', description: 'Clear current month analytics records?', onConfirm: async () => { await adminResetAnalytics(); await refreshAnalytics(analyticsRange); showToast('Analytics reset'); } })}
                  className="px-3 py-2 rounded-xl bg-red-950/60 text-red-300 text-xs font-bold"
                >
                  Reset Month Data
                </button>
              </div>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4">
                <div className="flex items-center justify-between text-xs text-slate-400 font-bold">
                  <span>Total Views</span>
                  <Eye className="w-4 h-4 text-brassGold-400" />
                </div>
                <div className="text-2xl font-black text-white mt-1">{analyticsLoading ? '...' : (analyticsData?.totalViews || 0).toLocaleString()}</div>
              </div>
              <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4">
                <div className="flex items-center justify-between text-xs text-slate-400 font-bold">
                  <span>WhatsApp Clicks</span>
                  <MessageCircle className="w-4 h-4 text-emerald-400" />
                </div>
                <div className="text-2xl font-black text-emerald-400 mt-1">{analyticsLoading ? '...' : (analyticsData?.totalWhatsApp || 0).toLocaleString()}</div>
              </div>
              <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4">
                <div className="flex items-center justify-between text-xs text-slate-400 font-bold">
                  <span>Phone Calls</span>
                  <Phone className="w-4 h-4 text-sky-400" />
                </div>
                <div className="text-2xl font-black text-sky-400 mt-1">{analyticsLoading ? '...' : (analyticsData?.totalCalls || 0).toLocaleString()}</div>
              </div>
              <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4">
                <div className="flex items-center justify-between text-xs text-slate-400 font-bold">
                  <span>Total Leads</span>
                  <TrendingUp className="w-4 h-4 text-purple-400" />
                </div>
                <div className="text-2xl font-black text-purple-400 mt-1">
                  {analyticsLoading ? '...' : ((analyticsData?.totalWhatsApp || 0) + (analyticsData?.totalCalls || 0)).toLocaleString()}
                </div>
              </div>
            </div>

            {/* Daily Trend Chart (Day 1 to 31) */}
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h3 className="text-sm font-bold text-white flex items-center gap-2">
                    <Activity className="w-4 h-4 text-brassGold-400" />
                    <span>Daily Activity Trend (Day 1 to 31)</span>
                  </h3>
                  <p className="text-xs text-slate-400">Day-by-day distribution of visits, WhatsApp clicks, and calls</p>
                </div>
                <div className="flex items-center gap-3 text-xs font-semibold">
                  <span className="inline-flex items-center gap-1"><span className="w-2.5 h-2.5 rounded bg-brassGold-500" /> Views</span>
                  <span className="inline-flex items-center gap-1"><span className="w-2.5 h-2.5 rounded bg-emerald-500" /> WhatsApp</span>
                  <span className="inline-flex items-center gap-1"><span className="w-2.5 h-2.5 rounded bg-sky-500" /> Calls</span>
                </div>
              </div>
              {analyticsData && analyticsData.dailyChart.length > 0 ? (() => {
                const maxVal = Math.max(...analyticsData.dailyChart.map((d) => Math.max(d.views, d.whatsapp, d.calls)), 5);
                const todayNum = new Date().getDate();
                return (
                  <div className="overflow-x-auto pt-4">
                    <div className="min-w-[680px] flex items-end gap-1.5 h-44 pb-6 border-b border-slate-800">
                      {analyticsData.dailyChart.map((d) => {
                        const tot = d.views + d.whatsapp + d.calls;
                        const vh = Math.round((d.views / maxVal) * 100);
                        const wh = Math.round((d.whatsapp / maxVal) * 100);
                        const ch = Math.round((d.calls / maxVal) * 100);
                        return (
                          <div key={d.day} className="flex-1 flex flex-col items-center justify-end h-full group relative">
                            <div className="opacity-0 group-hover:opacity-100 pointer-events-none absolute -top-11 z-20 bg-slate-950 border border-slate-700 text-white rounded-lg px-2 py-1 text-[10px] whitespace-nowrap">
                              Day {d.day}: {d.views}V / {d.whatsapp}W / {d.calls}C
                            </div>
                            <div className="w-full max-w-[16px] flex items-end gap-0.5 h-full justify-center">
                              <div style={{ height: `${Math.max(vh, tot > 0 ? 6 : 2)}%` }} className={`w-1.5 rounded-t ${d.views > 0 ? 'bg-brassGold-500' : 'bg-slate-800/40'}`} />
                              <div style={{ height: `${Math.max(wh, d.whatsapp > 0 ? 6 : 2)}%` }} className={`w-1.5 rounded-t ${d.whatsapp > 0 ? 'bg-emerald-500' : 'bg-slate-800/40'}`} />
                              <div style={{ height: `${Math.max(ch, d.calls > 0 ? 6 : 2)}%` }} className={`w-1.5 rounded-t ${d.calls > 0 ? 'bg-sky-500' : 'bg-slate-800/40'}`} />
                            </div>
                            <span className={`text-[10px] mt-1.5 font-bold ${d.day === todayNum ? 'text-brassGold-400 underline' : 'text-slate-500'}`}>
                              {d.day}
                            </span>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                );
              })() : (
                <div className="h-24 flex items-center justify-center text-xs text-slate-500">No daily activity yet.</div>
              )}
            </div>

            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 space-y-3">
              <h3 className="text-sm font-bold text-white flex items-center gap-2">
                <MousePointerClick className="w-4 h-4 text-brassGold-400" />
                <span>Top Engaged Pages &amp; Listings</span>
              </h3>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs border-collapse">
                  <thead>
                    <tr className="border-b border-slate-800 text-[10px] font-bold text-slate-400 uppercase">
                      <th className="py-2.5 px-2">Listing / Page</th>
                      <th className="py-2.5 px-2 text-center">Type</th>
                      <th className="py-2.5 px-2 text-center">Views</th>
                      <th className="py-2.5 px-2 text-center">WhatsApp</th>
                      <th className="py-2.5 px-2 text-center">Calls</th>
                      <th className="py-2.5 px-2 text-center">Score</th>
                      <th className="py-2.5 px-2 text-right">Link</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800">
                    {(analyticsData?.topProperties || []).map((tp) => (
                      <tr key={tp.property_id} className="hover:bg-slate-800/40">
                        <td className="py-2.5 px-2 font-bold text-white max-w-xs truncate">{tp.property_title}</td>
                        <td className="py-2.5 px-2 text-center text-[10px] text-slate-300">{tp.property_type || 'General'}</td>
                        <td className="py-2.5 px-2 text-center font-bold">{tp.views}</td>
                        <td className="py-2.5 px-2 text-center font-bold text-emerald-400">{tp.whatsapp}</td>
                        <td className="py-2.5 px-2 text-center font-bold text-sky-400">{tp.calls}</td>
                        <td className="py-2.5 px-2 text-center font-black text-brassGold-400">{tp.totalEngagement} pts</td>
                        <td className="py-2.5 px-2 text-right">
                          {tp.property_id !== 'site' && tp.property_slug ? (
                            <a href={`/property/${tp.property_slug}/`} target="_blank" rel="noopener noreferrer" className="inline-flex p-1 rounded bg-slate-800 text-brassGold-300">
                              <ExternalLink className="w-3.5 h-3.5" />
                            </a>
                          ) : null}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* COMPANY SETTINGS TAB */}
        {activeTab === 'settings' && settings && (
          <form
            onSubmit={async (e) => {
              e.preventDefault();
              try {
                await adminSaveSiteSettings({ ...settings, new_admin_pin: newAdminPassword.trim() });
                setNewAdminPassword('');
                showToast('Settings saved & synced across website');
                await loadData(true);
              } catch (err: any) {
                showToast(err.message || 'Failed saving settings', 'error');
              }
            }}
            className="bg-slate-900 border border-slate-800 rounded-3xl p-5 sm:p-6 space-y-5 max-w-4xl"
          >
            <h2 className="text-lg font-extrabold text-white">Company, NAP, Payment &amp; Security Settings</h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <div><label className="block text-slate-400 font-bold mb-1">Business Name</label><input type="text" value={settings.site_name} onChange={(e) => setSettings({ ...settings, site_name: e.target.value })} className="w-full rounded-xl bg-slate-950 border border-slate-700 p-2.5 text-white" /></div>
              <div><label className="block text-slate-400 font-bold mb-1">Sole Phone Number</label><input type="text" value={settings.phones} onChange={(e) => setSettings({ ...settings, phones: e.target.value })} className="w-full rounded-xl bg-slate-950 border border-slate-700 p-2.5 text-white" /></div>
              <div><label className="block text-slate-400 font-bold mb-1">WhatsApp Number (92...)</label><input type="text" value={settings.whatsapp} onChange={(e) => setSettings({ ...settings, whatsapp: e.target.value })} className="w-full rounded-xl bg-slate-950 border border-slate-700 p-2.5 text-white" /></div>
              <div><label className="block text-slate-400 font-bold mb-1">Official Email</label><input type="email" value={settings.email} onChange={(e) => setSettings({ ...settings, email: e.target.value })} className="w-full rounded-xl bg-slate-950 border border-slate-700 p-2.5 text-white" /></div>
              <div className="sm:col-span-2"><label className="block text-slate-400 font-bold mb-1">Tagline / Consultancy Note</label><input type="text" value={settings.tagline || ''} onChange={(e) => setSettings({ ...settings, tagline: e.target.value })} className="w-full rounded-xl bg-slate-950 border border-slate-700 p-2.5 text-white" /></div>
              <div><label className="block text-slate-400 font-bold mb-1">Office Address (Exact GBP NAP)</label><input type="text" value={settings.address} onChange={(e) => setSettings({ ...settings, address: e.target.value })} className="w-full rounded-xl bg-slate-950 border border-slate-700 p-2.5 text-white" /></div>
              <div><label className="block text-slate-400 font-bold mb-1">Office Hours</label><input type="text" value={settings.office_hours || ''} onChange={(e) => setSettings({ ...settings, office_hours: e.target.value })} className="w-full rounded-xl bg-slate-950 border border-slate-700 p-2.5 text-white" /></div>
              <div><label className="block text-slate-400 font-bold mb-1">Google Maps URL</label><input type="text" value={settings.google_maps_url} onChange={(e) => setSettings({ ...settings, google_maps_url: e.target.value })} className="w-full rounded-xl bg-slate-950 border border-slate-700 p-2.5 text-white" /></div>
              <div><label className="block text-slate-400 font-bold mb-1">Google Review URL</label><input type="text" value={settings.google_review_url} onChange={(e) => setSettings({ ...settings, google_review_url: e.target.value })} className="w-full rounded-xl bg-slate-950 border border-slate-700 p-2.5 text-white" /></div>
              <div><label className="block text-slate-400 font-bold mb-1">Facebook Page URL <span className="text-[10px] font-normal text-blue-300">(used for Share &rarr; Post to FB Page)</span></label><input type="url" value={settings.facebook_url} onChange={(e) => setSettings({ ...settings, facebook_url: e.target.value })} placeholder="https://www.facebook.com/YourPage" className="w-full rounded-xl bg-slate-950 border border-slate-700 p-2.5 text-white" /></div>
              <div><label className="block text-slate-400 font-bold mb-1">Zameen Profile URL</label><input type="text" value={settings.zameen_url || ''} onChange={(e) => setSettings({ ...settings, zameen_url: e.target.value })} className="w-full rounded-xl bg-slate-950 border border-slate-700 p-2.5 text-white" /></div>
              <div><label className="block text-slate-400 font-bold mb-1">Bank Name</label><input type="text" value={settings.bank_name || ''} onChange={(e) => setSettings({ ...settings, bank_name: e.target.value })} className="w-full rounded-xl bg-slate-950 border border-slate-700 p-2.5 text-white" /></div>
              <div><label className="block text-slate-400 font-bold mb-1">Bank Account Title</label><input type="text" value={settings.bank_account_title || ''} onChange={(e) => setSettings({ ...settings, bank_account_title: e.target.value })} className="w-full rounded-xl bg-slate-950 border border-slate-700 p-2.5 text-white" /></div>
              <div className="sm:col-span-2"><label className="block text-slate-400 font-bold mb-1">Bank Account Number / IBAN</label><input type="text" value={settings.bank_account_number || ''} onChange={(e) => setSettings({ ...settings, bank_account_number: e.target.value })} className="w-full rounded-xl bg-slate-950 border border-slate-700 p-2.5 text-white" /></div>
              <div><label className="block text-slate-400 font-bold mb-1">JazzCash Title</label><input type="text" value={settings.jazzcash_title || ''} onChange={(e) => setSettings({ ...settings, jazzcash_title: e.target.value })} className="w-full rounded-xl bg-slate-950 border border-slate-700 p-2.5 text-white" /></div>
              <div><label className="block text-slate-400 font-bold mb-1">JazzCash Number</label><input type="text" value={settings.jazzcash_number || ''} onChange={(e) => setSettings({ ...settings, jazzcash_number: e.target.value })} className="w-full rounded-xl bg-slate-950 border border-slate-700 p-2.5 text-white" /></div>
              <div><label className="block text-slate-400 font-bold mb-1">EasyPaisa Title</label><input type="text" value={settings.easypaisa_title || ''} onChange={(e) => setSettings({ ...settings, easypaisa_title: e.target.value })} className="w-full rounded-xl bg-slate-950 border border-slate-700 p-2.5 text-white" /></div>
              <div><label className="block text-slate-400 font-bold mb-1">EasyPaisa Number</label><input type="text" value={settings.easypaisa_number || ''} onChange={(e) => setSettings({ ...settings, easypaisa_number: e.target.value })} className="w-full rounded-xl bg-slate-950 border border-slate-700 p-2.5 text-white" /></div>
              <div><label className="block text-slate-400 font-bold mb-1">Google Analytics 4 ID (G-...)</label><input type="text" value={settings.ga_measurement_id || ''} onChange={(e) => setSettings({ ...settings, ga_measurement_id: e.target.value })} placeholder="G-XXXXXXXXXX" className="w-full rounded-xl bg-slate-950 border border-slate-700 p-2.5 text-white" /></div>
              <div><label className="block text-slate-400 font-bold mb-1">Google Search Console Code</label><input type="text" value={settings.gsc_verification_code || ''} onChange={(e) => setSettings({ ...settings, gsc_verification_code: e.target.value })} placeholder="Optional meta code" className="w-full rounded-xl bg-slate-950 border border-slate-700 p-2.5 text-white" /></div>
              <div className="sm:col-span-2">
                <label className="block text-slate-400 font-bold mb-1">Update Admin Password (leave blank to keep current)</label>
                <div className="relative">
                  <input type={showNewPass ? 'text' : 'password'} value={newAdminPassword} onChange={(e) => setNewAdminPassword(e.target.value)} placeholder="Enter new strong password..." className="w-full rounded-xl bg-slate-950 border border-slate-700 p-2.5 pr-10 text-white" />
                  <button type="button" onClick={() => setShowNewPass((p) => !p)} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400">
                    {showNewPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>
            </div>

            <button type="submit" className="px-6 py-3 rounded-xl bg-brassGold-500 text-slate-950 font-extrabold text-xs">
              Save All Company Settings
            </button>
          </form>
        )}
      </main>

      {/* PROPERTY ADD/EDIT MODAL (ALL CITISPROPERTY-STYLE FEATURES + CITIHOUSING FIELDS) */}
      {propertyModalOpen && editingProperty && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-3 sm:p-5">
          <form onSubmit={handleSaveProperty} className="bg-slate-900 border border-slate-800 rounded-3xl p-5 sm:p-6 max-w-3xl w-full max-h-[92vh] overflow-y-auto space-y-4">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <h3 className="font-extrabold text-sm text-white">
                {editingProperty.id ? 'Edit Property Listing' : 'Add New Property Listing'}
              </h3>
              <button type="button" onClick={() => setPropertyModalOpen(false)}>
                <X className="w-5 h-5 text-slate-400" />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div className="sm:col-span-2">
                <label className="block text-slate-400 font-bold mb-1">Listing Title *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. 5 Marla Possession Plot in Glow Park Block Samundri Road"
                  value={editingProperty.title || ''}
                  onChange={(e) => {
                    const nextTitle = e.target.value;
                    setEditingProperty((prev) =>
                      prev
                        ? {
                            ...prev,
                            title: nextTitle,
                            slug: prev.id ? prev.slug : slugify(nextTitle),
                          }
                        : prev
                    );
                  }}
                  className="w-full rounded-xl bg-slate-950 border border-slate-700 p-2.5 text-white"
                />
              </div>

              <div>
                <label className="block text-slate-400 font-bold mb-1">SEO URL Slug (auto-formatted)</label>
                <input
                  type="text"
                  placeholder="auto-generated-from-title"
                  value={editingProperty.slug || ''}
                  onChange={(e) => setEditingProperty({ ...editingProperty, slug: e.target.value })}
                  className="w-full rounded-xl bg-slate-950 border border-slate-700 p-2.5 text-white font-mono"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-slate-400 font-bold mb-1">Purpose</label>
                  <select
                    value={editingProperty.purpose || 'buy'}
                    onChange={(e) => setEditingProperty({ ...editingProperty, purpose: e.target.value })}
                    className="w-full rounded-xl bg-slate-950 border border-slate-700 p-2.5 text-white"
                  >
                    <option value="buy">For Sale</option>
                    <option value="rent">For Rent</option>
                  </select>
                </div>
                <div>
                  <label className="block text-slate-400 font-bold mb-1">Type *</label>
                  <SearchableSelect
                    value={editingProperty.type || 'Plots'}
                    onChange={(val) =>
                      setEditingProperty({
                        ...editingProperty,
                        type: val,
                        category_id: syncCategoryForType(val),
                        subcategory_id: '',
                      })
                    }
                    options={availableTypes}
                    placeholder="Select type..."
                    searchPlaceholder="Search type..."
                    allowCustom={true}
                    dark={true}
                  />
                </div>
              </div>

              <div>
                <label className="block text-slate-400 font-bold mb-1">Main Category</label>
                <select
                  value={editingProperty.category_id || ''}
                  onChange={(e) => {
                    const nextCatId = e.target.value;
                    setEditingProperty({
                      ...editingProperty,
                      category_id: nextCatId,
                      subcategory_id: '',
                      type: syncTypeForCategory(nextCatId),
                    });
                  }}
                  className="w-full rounded-xl bg-slate-950 border border-slate-700 p-2.5 text-white"
                >
                  {categories.map((c) => (
                    <option key={c.id} value={c.id}>{c.name}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-slate-400 font-bold mb-1">Nested Sub-Category</label>
                <select
                  value={editingProperty.subcategory_id || ''}
                  onChange={(e) => setEditingProperty({ ...editingProperty, subcategory_id: e.target.value })}
                  className="w-full rounded-xl bg-slate-950 border border-slate-700 p-2.5 text-white"
                >
                  <option value="">None / General</option>
                  {subcategories
                    .filter((s) => s.category_id === editingProperty.category_id)
                    .map((s) => (
                      <option key={s.id} value={s.id}>{s.name}</option>
                    ))}
                </select>
              </div>

              <div>
                <label className="block text-slate-400 font-bold mb-1">Society Road / Phase</label>
                <select
                  value={editingProperty.society_phase || ''}
                  onChange={(e) => setEditingProperty({ ...editingProperty, society_phase: e.target.value })}
                  className="w-full rounded-xl bg-slate-950 border border-slate-700 p-2.5 text-white"
                >
                  {CITI_PHASES.map((ph) => (
                    <option key={ph} value={ph}>{ph}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-slate-400 font-bold mb-1">Block</label>
                <select
                  value={editingProperty.block_name || ''}
                  onChange={(e) => setEditingProperty({ ...editingProperty, block_name: e.target.value })}
                  className="w-full rounded-xl bg-slate-950 border border-slate-700 p-2.5 text-white"
                >
                  {CITI_BLOCKS.map((b) => (
                    <option key={b} value={b}>{b}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-slate-400 font-bold mb-1">Demand Price (PKR numeric)</label>
                <input
                  type="number"
                  min={0}
                  placeholder="e.g. 4850000 (0 = Call for Price)"
                  value={editingProperty.price ?? 0}
                  onChange={(e) => setEditingProperty({ ...editingProperty, price: Number(e.target.value) })}
                  className="w-full rounded-xl bg-slate-950 border border-slate-700 p-2.5 text-white"
                />
                <span className="text-[11px] text-brassGold-400 font-bold block mt-1">
                  Preview: {Number(editingProperty.price) > 0 ? `PKR ${formatPKRPrice(Number(editingProperty.price))}` : 'Call for Price'}
                </span>
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-slate-400 font-bold mb-1">Area Size</label>
                  <input
                    type="number"
                    step={0.5}
                    value={editingProperty.area_size ?? 5}
                    onChange={(e) => setEditingProperty({ ...editingProperty, area_size: Number(e.target.value) })}
                    className="w-full rounded-xl bg-slate-950 border border-slate-700 p-2.5 text-white"
                  />
                </div>
                <div>
                  <label className="block text-slate-400 font-bold mb-1">Unit</label>
                  <SearchableSelect
                    value={editingProperty.area_unit || 'Marla'}
                    onChange={(val) => setEditingProperty({ ...editingProperty, area_unit: val })}
                    options={availableUnits}
                    placeholder="Select unit..."
                    searchPlaceholder="Search unit..."
                    allowCustom={true}
                    dark={true}
                  />
                </div>
              </div>

              <div>
                <label className="block text-slate-400 font-bold mb-1">City *</label>
                <SearchableSelect
                  value={editingProperty.city || 'Faisalabad'}
                  onChange={(val) => setEditingProperty({ ...editingProperty, city: val })}
                  options={availableCities}
                  placeholder="Select city..."
                  searchPlaceholder="Search city..."
                  allowCustom={true}
                  dark={true}
                />
              </div>
              <div>
                <label className="block text-slate-400 font-bold mb-1">Plot Number (optional)</label>
                <input
                  type="text"
                  placeholder="e.g. 142"
                  value={editingProperty.plot_number || ''}
                  onChange={(e) => setEditingProperty({ ...editingProperty, plot_number: e.target.value })}
                  className="w-full rounded-xl bg-slate-950 border border-slate-700 p-2.5 text-white"
                />
              </div>

              <div>
                <label className="block text-slate-400 font-bold mb-1">Possession Status</label>
                <input
                  type="text"
                  value={editingProperty.possession_status || ''}
                  onChange={(e) => setEditingProperty({ ...editingProperty, possession_status: e.target.value })}
                  className="w-full rounded-xl bg-slate-950 border border-slate-700 p-2.5 text-white"
                />
              </div>
              <div>
                <label className="block text-slate-400 font-bold mb-1">FDA Chak Status</label>
                <input
                  type="text"
                  value={editingProperty.fda_status || ''}
                  onChange={(e) => setEditingProperty({ ...editingProperty, fda_status: e.target.value })}
                  className="w-full rounded-xl bg-slate-950 border border-slate-700 p-2.5 text-white"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block text-slate-400 font-bold mb-1">Full Address / Location *</label>
                <input
                  type="text"
                  required
                  value={editingProperty.location || ''}
                  onChange={(e) => setEditingProperty({ ...editingProperty, location: e.target.value })}
                  className="w-full rounded-xl bg-slate-950 border border-slate-700 p-2.5 text-white"
                />
              </div>

              <div>
                <label className="block text-slate-400 font-bold mb-1">YouTube Video Tour URL (optional)</label>
                <input
                  type="url"
                  placeholder="https://www.youtube.com/watch?v=..."
                  value={editingProperty.youtube_url || ''}
                  onChange={(e) => setEditingProperty({ ...editingProperty, youtube_url: e.target.value })}
                  className="w-full rounded-xl bg-slate-950 border border-slate-700 p-2.5 text-white font-mono"
                />
              </div>
              <div>
                <label className="block text-slate-400 font-bold mb-1">Google Maps Pin URL or GPS (optional)</label>
                <input
                  type="text"
                  placeholder="https://maps.google.com/... or 31.3321, 73.0799"
                  value={editingProperty.map_url || ''}
                  onChange={(e) => setEditingProperty({ ...editingProperty, map_url: e.target.value })}
                  className="w-full rounded-xl bg-slate-950 border border-slate-700 p-2.5 text-white font-mono"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block text-slate-400 font-bold mb-1">Description</label>
                <textarea
                  rows={3}
                  value={editingProperty.description || ''}
                  onChange={(e) => setEditingProperty({ ...editingProperty, description: e.target.value })}
                  className="w-full rounded-xl bg-slate-950 border border-slate-700 p-2.5 text-white"
                />
              </div>

              {/* Bedrooms / Bathrooms with ON/OFF Toggles */}
              <div className="bg-slate-950 p-3 rounded-xl border border-slate-800 space-y-1.5">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-slate-300">Bedrooms</span>
                  <button
                    type="button"
                    onClick={() => {
                      const next = !showBedrooms;
                      setShowBedrooms(next);
                      if (!next) setEditingProperty({ ...editingProperty, bedrooms: 0 });
                    }}
                    className={`px-2 py-0.5 rounded-full text-[10px] font-black uppercase flex items-center gap-1 ${
                      showBedrooms ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/40' : 'bg-rose-500/20 text-rose-400 border border-rose-500/30'
                    }`}
                  >
                    <span className={`w-1.5 h-1.5 rounded-full ${showBedrooms ? 'bg-emerald-400' : 'bg-rose-400'}`} />
                    {showBedrooms ? 'ON' : 'OFF'}
                  </button>
                </div>
                <input
                  type="number"
                  min={0}
                  disabled={!showBedrooms}
                  value={showBedrooms ? editingProperty.bedrooms || 0 : 0}
                  onChange={(e) => setEditingProperty({ ...editingProperty, bedrooms: Number(e.target.value) })}
                  className="w-full rounded-lg bg-slate-900 border border-slate-700 px-2.5 py-1.5 text-white disabled:opacity-50"
                />
              </div>

              <div className="bg-slate-950 p-3 rounded-xl border border-slate-800 space-y-1.5">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-slate-300">Bathrooms</span>
                  <button
                    type="button"
                    onClick={() => {
                      const next = !showBathrooms;
                      setShowBathrooms(next);
                      if (!next) setEditingProperty({ ...editingProperty, bathrooms: 0 });
                    }}
                    className={`px-2 py-0.5 rounded-full text-[10px] font-black uppercase flex items-center gap-1 ${
                      showBathrooms ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/40' : 'bg-rose-500/20 text-rose-400 border border-rose-500/30'
                    }`}
                  >
                    <span className={`w-1.5 h-1.5 rounded-full ${showBathrooms ? 'bg-emerald-400' : 'bg-rose-400'}`} />
                    {showBathrooms ? 'ON' : 'OFF'}
                  </button>
                </div>
                <input
                  type="number"
                  min={0}
                  disabled={!showBathrooms}
                  value={showBathrooms ? editingProperty.bathrooms || 0 : 0}
                  onChange={(e) => setEditingProperty({ ...editingProperty, bathrooms: Number(e.target.value) })}
                  className="w-full rounded-lg bg-slate-900 border border-slate-700 px-2.5 py-1.5 text-white disabled:opacity-50"
                />
              </div>

              {/* Visibility Flags */}
              <div className="sm:col-span-2 flex flex-wrap gap-4 bg-slate-950 p-3 rounded-xl border border-slate-800">
                <label className="flex items-center gap-1.5 font-bold">
                  <input type="checkbox" checked={editingProperty.is_active !== false} onChange={(e) => setEditingProperty({ ...editingProperty, is_active: e.target.checked })} /> Active Public
                </label>
                <label className="flex items-center gap-1.5 font-bold">
                  <input type="checkbox" checked={Boolean(editingProperty.is_featured)} onChange={(e) => setEditingProperty({ ...editingProperty, is_featured: e.target.checked })} /> Featured
                </label>
                <label className="flex items-center gap-1.5 font-bold text-brassGold-300">
                  <input type="checkbox" checked={Boolean(editingProperty.is_week_featured)} onChange={(e) => setEditingProperty({ ...editingProperty, is_week_featured: e.target.checked })} /> Property of Week
                </label>
                <label className="flex items-center gap-1.5 font-bold text-amber-300">
                  <input type="checkbox" checked={Boolean(editingProperty.is_flash_deal)} onChange={(e) => setEditingProperty({ ...editingProperty, is_flash_deal: e.target.checked })} /> Flash Deal
                </label>
              </div>

              {/* Multi-Image Upload + Optional Direct Image URL */}
              <div className="sm:col-span-2 space-y-2">
                <label className="flex items-center justify-center gap-2 py-3 px-4 rounded-xl border-2 border-dashed border-brassGold-500/40 bg-slate-950 cursor-pointer hover:bg-slate-800">
                  <Upload className="w-4 h-4 text-brassGold-400" />
                  <span className="font-bold text-brassGold-300">
                    {uploadingPropImg ? 'Compressing to WebP & Uploading...' : 'Upload Property Photos (Auto WebP Compression)'}
                  </span>
                  <input type="file" multiple accept="image/*" onChange={handlePropertyImagesUpload} className="hidden" />
                </label>

                <div className="flex gap-2">
                  <input
                    type="url"
                    placeholder="Or paste direct image URL..."
                    value={customImageUrl}
                    onChange={(e) => setCustomImageUrl(e.target.value)}
                    className="flex-1 rounded-xl bg-slate-950 border border-slate-700 px-3 py-2 text-white"
                  />
                  <button
                    type="button"
                    onClick={() => {
                      if (!customImageUrl.trim()) return;
                      const nextImgs = [...(editingProperty.images || []), customImageUrl.trim()];
                      setEditingProperty({
                        ...editingProperty,
                        thumbnail_url: editingProperty.thumbnail_url || customImageUrl.trim(),
                        images: nextImgs,
                      });
                      setCustomImageUrl('');
                    }}
                    className="px-3 py-2 rounded-xl bg-slate-800 text-white font-bold"
                  >
                    + Add URL
                  </button>
                </div>

                {Array.isArray(editingProperty.images) && editingProperty.images.length > 0 && (
                  <div className="grid grid-cols-4 sm:grid-cols-6 gap-2">
                    {editingProperty.images.map((img, i) => (
                      <div key={`${img}-${i}`} className={`relative rounded-xl overflow-hidden border-2 ${editingProperty.thumbnail_url === img ? 'border-brassGold-400' : 'border-slate-700'}`}>
                        <img src={img} alt={`Upload ${i + 1}`} className="w-full h-16 object-cover" />
                        <button type="button" onClick={() => setEditingProperty({ ...editingProperty, thumbnail_url: img })} title="Set Cover" className="absolute bottom-0.5 left-0.5 px-1 py-0.5 bg-black/70 text-[9px] text-brassGold-300 rounded">
                          {editingProperty.thumbnail_url === img ? 'Cover' : 'Set'}
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            const nextImgs = (editingProperty.images || []).filter((_, idx) => idx !== i);
                            const nextThumb =
                              editingProperty.thumbnail_url === img ? nextImgs[0] || '' : editingProperty.thumbnail_url;
                            setEditingProperty({ ...editingProperty, images: nextImgs, thumbnail_url: nextThumb });
                          }}
                          className="absolute top-0.5 right-0.5 p-0.5 bg-red-600 text-white rounded"
                        >
                          <X className="w-3 h-3" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Amenities */}
              <div className="sm:col-span-2 space-y-2">
                <div className="font-bold text-slate-400">Amenities</div>
                <div className="flex flex-wrap gap-1.5">
                  {DEFAULT_AMENITIES.map((am) => {
                    const active = editingProperty.features?.includes(am);
                    return (
                      <button
                        key={am}
                        type="button"
                        onClick={() => {
                          const cur = editingProperty.features || [];
                          setEditingProperty({
                            ...editingProperty,
                            features: active ? cur.filter((x) => x !== am) : [...cur, am],
                          });
                        }}
                        className={`px-2.5 py-1 rounded-lg text-[11px] font-bold ${active ? 'bg-emerald-600 text-white' : 'bg-slate-950 border border-slate-700 text-slate-300'}`}
                      >
                        {am}
                      </button>
                    );
                  })}
                </div>
                <div className="flex gap-2">
                  <input type="text" placeholder="Add custom amenity..." value={newAmenity} onChange={(e) => setNewAmenity(e.target.value)} className="flex-1 rounded-lg bg-slate-950 border border-slate-700 px-3 py-1.5 text-white" />
                  <button
                    type="button"
                    onClick={() => {
                      if (!newAmenity.trim()) return;
                      setEditingProperty({ ...editingProperty, features: [...(editingProperty.features || []), newAmenity.trim()] });
                      setNewAmenity('');
                    }}
                    className="px-3 py-1.5 rounded-lg bg-slate-800 text-white font-bold"
                  >
                    + Add
                  </button>
                </div>
              </div>

              {/* Custom Key-Value Specs with Quick Presets & ON/OFF Toggles */}
              <div className="sm:col-span-2 p-3.5 bg-slate-950 rounded-2xl border border-slate-800 space-y-2.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="font-bold text-brassGold-400 flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>Custom Details &amp; Specifications (with ON/OFF Toggles)</span>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      setCustomSpecs((p) => [...p, { id: `spec-${Date.now()}`, key: '', value: '', enabled: true }])
                    }
                    className="px-2.5 py-1 rounded-lg bg-brassGold-500/20 text-brassGold-300 border border-brassGold-500/40 font-bold"
                  >
                    + Add Custom Detail
                  </button>
                </div>
                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="text-[10px] text-slate-500 font-bold uppercase mr-1">Quick Presets:</span>
                  {[
                    { key: 'Floors', value: '2 Story' },
                    { key: 'Facing', value: 'Park Facing' },
                    { key: 'Dimension', value: '30x60' },
                    { key: 'Road Width', value: '40 Ft' },
                    { key: 'Kitchens', value: '2' },
                    { key: 'Corner Plot', value: 'Yes' },
                  ].map((preset) => {
                    const exists = customSpecs.some((s) => s.key.toLowerCase() === preset.key.toLowerCase());
                    return (
                      <button
                        key={preset.key}
                        type="button"
                        disabled={exists}
                        onClick={() =>
                          setCustomSpecs((p) => [
                            ...p,
                            { id: `spec-${Date.now()}`, key: preset.key, value: preset.value, enabled: true },
                          ])
                        }
                        className={`text-[10px] font-bold px-2 py-0.5 rounded-lg border ${
                          exists ? 'bg-slate-900 text-slate-600 border-slate-800 opacity-50' : 'bg-slate-900 hover:bg-slate-800 text-slate-300 border-slate-700'
                        }`}
                      >
                        + {preset.key}
                      </button>
                    );
                  })}
                </div>
                {customSpecs.map((sp, idx) => (
                  <div key={sp.id || idx} className="grid grid-cols-12 gap-2 items-center bg-slate-900 p-2 rounded-xl border border-slate-800">
                    <input
                      type="text"
                      placeholder="Label (e.g. Facing)"
                      value={sp.key}
                      onChange={(e) => {
                        const next = [...customSpecs];
                        next[idx] = { ...next[idx], key: e.target.value };
                        setCustomSpecs(next);
                      }}
                      className="col-span-4 rounded-lg bg-slate-950 border border-slate-700 px-2 py-1 text-white"
                    />
                    <input
                      type="text"
                      placeholder="Value (e.g. East)"
                      value={sp.value}
                      onChange={(e) => {
                        const next = [...customSpecs];
                        next[idx] = { ...next[idx], value: e.target.value };
                        setCustomSpecs(next);
                      }}
                      className="col-span-5 rounded-lg bg-slate-950 border border-slate-700 px-2 py-1 text-white"
                    />
                    <button
                      type="button"
                      onClick={() => {
                        const next = [...customSpecs];
                        next[idx] = { ...next[idx], enabled: !next[idx].enabled };
                        setCustomSpecs(next);
                      }}
                      className={`col-span-2 py-1 rounded-lg text-[10px] font-bold ${
                        sp.enabled ? 'bg-emerald-500/20 text-emerald-300' : 'bg-rose-500/20 text-rose-300'
                      }`}
                    >
                      {sp.enabled ? 'ON' : 'OFF'}
                    </button>
                    <button
                      type="button"
                      onClick={() => setCustomSpecs((p) => p.filter((_, i) => i !== idx))}
                      className="col-span-1 flex justify-center text-red-400"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))}
              </div>

              {/* Dealer / Agent Contact Info */}
              <div className="sm:col-span-2 grid grid-cols-1 sm:grid-cols-3 gap-2 p-3 bg-slate-950 rounded-2xl border border-slate-800">
                <div>
                  <label className="block text-[10px] text-slate-400 font-bold mb-1">Dealer Name</label>
                  <input
                    type="text"
                    value={editingProperty.agent_name || ''}
                    onChange={(e) => setEditingProperty({ ...editingProperty, agent_name: e.target.value })}
                    className="w-full rounded-lg bg-slate-900 border border-slate-700 px-2.5 py-1.5 text-white"
                  />
                </div>
                <div>
                  <label className="block text-[10px] text-slate-400 font-bold mb-1">Dealer Phone</label>
                  <input
                    type="tel"
                    value={editingProperty.agent_phone || ''}
                    onChange={(e) => setEditingProperty({ ...editingProperty, agent_phone: e.target.value })}
                    className="w-full rounded-lg bg-slate-900 border border-slate-700 px-2.5 py-1.5 text-white"
                  />
                </div>
                <div>
                  <label className="block text-[10px] text-slate-400 font-bold mb-1">WhatsApp (92...)</label>
                  <input
                    type="tel"
                    value={editingProperty.agent_whatsapp || ''}
                    onChange={(e) => setEditingProperty({ ...editingProperty, agent_whatsapp: e.target.value })}
                    className="w-full rounded-lg bg-slate-900 border border-slate-700 px-2.5 py-1.5 text-white"
                  />
                </div>
              </div>
            </div>

            <button type="submit" disabled={uploadingPropImg || savingProp} className="w-full py-3 rounded-xl bg-brassGold-500 text-slate-950 font-extrabold text-xs disabled:opacity-50">
              {savingProp ? 'Saving Listing...' : 'Save Listing to Live Database'}
            </button>
          </form>
        </div>
      )}

      {/* MAIN CATEGORY MODAL (UPLOAD IMAGE ONLY + TOP CATEGORIES TOGGLE) */}
      {catModalOpen && editingCat && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <form
            onSubmit={async (e) => {
              e.preventDefault();
              if (!editingCat.name?.trim()) return;
              try {
                await adminSaveCategory({ ...editingCat, slug: editingCat.slug || slugify(editingCat.name) });
                setCatModalOpen(false);
                showToast('Category saved to live database');
                await loadData(true);
              } catch (err: any) {
                showToast(err.message || 'Category save failed', 'error');
              }
            }}
            className="bg-slate-900 border border-slate-800 rounded-3xl p-6 max-w-md w-full space-y-4 text-xs"
          >
            <div className="flex justify-between items-center">
              <h3 className="font-extrabold text-sm text-white">Main Category</h3>
              <button type="button" onClick={() => setCatModalOpen(false)}><X className="w-4 h-4 text-slate-400" /></button>
            </div>
            <input type="text" required placeholder="Category Name *" value={editingCat.name || ''} onChange={(e) => setEditingCat({ ...editingCat, name: e.target.value })} className="w-full rounded-xl bg-slate-950 border border-slate-700 p-2.5 text-white" />
            <label className="flex items-center gap-2 font-bold text-slate-200">
              <input type="checkbox" checked={editingCat.show_in_top_categories !== false} onChange={(e) => setEditingCat({ ...editingCat, show_in_top_categories: e.target.checked })} />
              Show in Top Categories on Homepage
            </label>
            <label className="flex flex-col items-center justify-center p-4 rounded-xl border border-dashed border-brassGold-500/40 bg-slate-950 cursor-pointer">
              <Upload className="w-4 h-4 text-brassGold-400 mb-1" />
              <span>{uploadingCatImg ? 'Compressing WebP...' : 'Upload Category Image (800×600 WebP)'}</span>
              <input
                type="file"
                accept="image/*"
                className="hidden"
                onChange={async (e) => {
                  const f = e.target.files?.[0];
                  if (!f) return;
                  setUploadingCatImg(true);
                  try {
                    const url = await uploadWebpImageToBucket(f, 'property-images', { maxWidth: 800, maxHeight: 600, maxSizeKb: 65 });
                    setEditingCat((prev) => ({ ...prev, image_url: url }));
                    showToast('Category WebP compressed & uploaded');
                  } catch (err: any) {
                    showToast(err.message || 'Category upload failed', 'error');
                  } finally {
                    e.target.value = '';
                    setUploadingCatImg(false);
                  }
                }}
              />
            </label>
            {editingCat.image_url && <img src={editingCat.image_url} alt="Category preview" className="w-full h-32 object-cover rounded-xl" />}
            <button type="submit" disabled={uploadingCatImg} className="w-full py-2.5 rounded-xl bg-brassGold-500 text-slate-950 font-extrabold">
              Save Category
            </button>
          </form>
        </div>
      )}

      {/* SUBCATEGORY MODAL (NO IMAGE UPLOAD) */}
      {subModalOpen && editingSub && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <form
            onSubmit={async (e) => {
              e.preventDefault();
              if (!editingSub.name?.trim()) return;
              try {
                await adminSaveSubcategory({ ...editingSub, slug: editingSub.slug || slugify(editingSub.name) });
                setSubModalOpen(false);
                showToast('Sub-category saved');
                await loadData(true);
              } catch (err: any) {
                showToast(err.message || 'Sub-category save failed', 'error');
              }
            }}
            className="bg-slate-900 border border-slate-800 rounded-3xl p-6 max-w-sm w-full space-y-4 text-xs"
          >
            <div className="flex justify-between items-center">
              <h3 className="font-extrabold text-sm text-white">Nested Sub-Category</h3>
              <button type="button" onClick={() => setSubModalOpen(false)}><X className="w-4 h-4 text-slate-400" /></button>
            </div>
            <input type="text" required placeholder="Sub-Category Name *" value={editingSub.name || ''} onChange={(e) => setEditingSub({ ...editingSub, name: e.target.value })} className="w-full rounded-xl bg-slate-950 border border-slate-700 p-2.5 text-white" />
            <button type="submit" className="w-full py-2.5 rounded-xl bg-brassGold-500 text-slate-950 font-extrabold">Save Sub-Category</button>
          </form>
        </div>
      )}

      {/* BANNERS HUB MODAL (IMAGE-ONLY — ZERO TEXT/BUTTON OVERLAYS) */}
      {bannerModalOpen && editingBanner && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <form
            onSubmit={async (e) => {
              e.preventDefault();
              if (!editingBanner.image_url) return showToast('Please upload a banner image first', 'error');
              try {
                await adminSaveBanner(editingBanner);
                setBannerModalOpen(false);
                showToast('Banner saved to live database');
                await loadData(true);
              } catch (err: any) {
                showToast(err.message || 'Banner save failed', 'error');
              }
            }}
            className="bg-slate-900 border border-slate-800 rounded-3xl p-6 max-w-md w-full space-y-4 text-xs"
          >
            <div className="flex justify-between items-center">
              <h3 className="font-extrabold text-sm text-white">Image-Only Banner Upload</h3>
              <button type="button" onClick={() => setBannerModalOpen(false)}><X className="w-4 h-4 text-slate-400" /></button>
            </div>
            <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 text-slate-300">
              Recommended Dimensions: <strong className="text-brassGold-300">1280 × 480 px</strong> (centered composition, no text needed). Automatically compressed to lightweight WebP.
            </div>
            <label className="flex flex-col items-center justify-center p-5 rounded-xl border-2 border-dashed border-brassGold-500/40 bg-slate-950 cursor-pointer">
              <Upload className="w-5 h-5 text-brassGold-400 mb-1" />
              <span className="font-bold text-brassGold-300">{uploadingBannerImg ? 'Compressing WebP...' : 'Choose Banner Image'}</span>
              <input
                type="file"
                accept="image/*"
                className="hidden"
                onChange={async (e) => {
                  const f = e.target.files?.[0];
                  if (!f) return;
                  setUploadingBannerImg(true);
                  try {
                    const url = await uploadWebpImageToBucket(f, 'property-images', { maxWidth: 1280, maxHeight: 540, maxSizeKb: 85 });
                    setEditingBanner((prev) => ({ ...prev, image_url: url, mobile_image_url: url }));
                    showToast('Banner WebP compressed & uploaded');
                  } catch (err: any) {
                    showToast(err.message || 'Banner upload failed', 'error');
                  } finally {
                    e.target.value = '';
                    setUploadingBannerImg(false);
                  }
                }}
              />
            </label>
            {editingBanner.image_url && <img src={editingBanner.image_url} alt="Banner preview" className="w-full aspect-[16/6] object-cover rounded-xl" />}
            <div className="flex items-center justify-between">
              <label className="flex items-center gap-2 font-bold"><input type="checkbox" checked={editingBanner.is_active !== false} onChange={(e) => setEditingBanner({ ...editingBanner, is_active: e.target.checked })} /> Active</label>
              <input type="number" value={editingBanner.sort_order || 1} onChange={(e) => setEditingBanner({ ...editingBanner, sort_order: Number(e.target.value) })} className="w-20 rounded-lg bg-slate-950 border border-slate-700 p-1.5 text-white" />
            </div>
            <button type="submit" disabled={uploadingBannerImg} className="w-full py-2.5 rounded-xl bg-brassGold-500 text-slate-950 font-extrabold">Save Banner</button>
          </form>
        </div>
      )}

      {/* SOCIETY MAP MODAL (COMPLETE CITY, URL INPUT, SHARE LINK & TOGGLES) */}
      {editingSociety && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <form
            onSubmit={async (e) => {
              e.preventDefault();
              if (!editingSociety.name?.trim()) return;
              try {
                await adminSaveSociety({
                  ...editingSociety,
                  city: editingSociety.city || 'Faisalabad',
                  slug: editingSociety.slug || slugify(editingSociety.name),
                });
                setEditingSociety(null);
                showToast('Society Master Plan saved & synced');
                await loadData(true);
              } catch (err: any) {
                showToast(err.message || 'Society save failed', 'error');
              }
            }}
            className="bg-slate-900 border border-slate-800 rounded-3xl p-6 max-w-xl w-full max-h-[90vh] overflow-y-auto space-y-3 text-xs"
          >
            <div className="flex justify-between items-center border-b border-slate-800 pb-2.5">
              <h3 className="font-extrabold text-sm text-white">Society Map &amp; Master Plan PDF</h3>
              <button type="button" onClick={() => setEditingSociety(null)}><X className="w-4 h-4 text-slate-400" /></button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="sm:col-span-2">
                <label className="block text-slate-400 font-bold mb-1">Society / Map Title *</label>
                <input type="text" required placeholder="e.g. Citi Housing Samundri Road" value={editingSociety.name || ''} onChange={(e) => setEditingSociety({ ...editingSociety, name: e.target.value })} className="w-full rounded-xl bg-slate-950 border border-slate-700 p-2.5 text-white" />
              </div>
              <div>
                <label className="block text-slate-400 font-bold mb-1">City *</label>
                <input type="text" required placeholder="Faisalabad" value={editingSociety.city || 'Faisalabad'} onChange={(e) => setEditingSociety({ ...editingSociety, city: e.target.value })} className="w-full rounded-xl bg-slate-950 border border-slate-700 p-2.5 text-white" />
              </div>
              <div>
                <label className="block text-slate-400 font-bold mb-1">Location</label>
                <input type="text" placeholder="Samundri Road, Faisalabad" value={editingSociety.location || ''} onChange={(e) => setEditingSociety({ ...editingSociety, location: e.target.value })} className="w-full rounded-xl bg-slate-950 border border-slate-700 p-2.5 text-white" />
              </div>
              <div className="sm:col-span-2">
                <label className="block text-slate-400 font-bold mb-1">Description</label>
                <textarea rows={2} placeholder="Blocks & FDA details..." value={editingSociety.description || ''} onChange={(e) => setEditingSociety({ ...editingSociety, description: e.target.value })} className="w-full rounded-xl bg-slate-950 border border-slate-700 p-2.5 text-white" />
              </div>
              <div className="sm:col-span-2 space-y-1.5">
                <label className="block text-brassGold-300 font-bold">Master Plan PDF URL or Upload</label>
                <div className="flex gap-2">
                  <input type="text" placeholder="https://... or /maps/..." value={editingSociety.master_plan_pdf_url || ''} onChange={(e) => setEditingSociety({ ...editingSociety, master_plan_pdf_url: e.target.value })} className="flex-1 rounded-xl bg-slate-950 border border-slate-700 p-2 text-white font-mono" />
                  <label className="px-3 py-2 rounded-xl border border-dashed border-brassGold-500/50 bg-brassGold-500/10 text-brassGold-300 font-bold cursor-pointer whitespace-nowrap">
                    {uploadingPdf ? 'Uploading...' : 'Upload PDF'}
                    <input type="file" accept="application/pdf" className="hidden" onChange={async (e) => {
                      const f = e.target.files?.[0]; if (!f) return;
                      setUploadingPdf(true);
                      try {
                        const url = await uploadPdfToStorage(f);
                        setEditingSociety((p) => ({ ...p, master_plan_pdf_url: url }));
                        showToast('PDF uploaded');
                      } catch (err: any) {
                        showToast(err.message || 'PDF upload failed', 'error');
                      } finally {
                        e.target.value = '';
                        setUploadingPdf(false);
                      }
                    }} />
                  </label>
                </div>
              </div>
              <div className="sm:col-span-2 space-y-1.5">
                <label className="block text-slate-400 font-bold">Blueprint Thumbnail Image URL or Upload</label>
                <div className="flex gap-2">
                  <input type="text" placeholder="/images/..." value={editingSociety.master_plan_image_url || editingSociety.image_url || ''} onChange={(e) => setEditingSociety({ ...editingSociety, master_plan_image_url: e.target.value, image_url: e.target.value })} className="flex-1 rounded-xl bg-slate-950 border border-slate-700 p-2 text-white font-mono" />
                  <label className="px-3 py-2 rounded-xl border border-dashed border-slate-600 bg-slate-950 text-slate-200 font-bold cursor-pointer whitespace-nowrap">
                    {uploadingSocImg ? 'Compressing...' : 'Upload Image'}
                    <input type="file" accept="image/*" className="hidden" onChange={async (e) => {
                      const f = e.target.files?.[0]; if (!f) return;
                      setUploadingSocImg(true);
                      try {
                        const url = await uploadWebpImageToBucket(f, 'property-images');
                        setEditingSociety((p) => ({ ...p, master_plan_image_url: url, image_url: url }));
                        showToast('Map image uploaded');
                      } catch (err: any) {
                        showToast(err.message || 'Map image upload failed', 'error');
                      } finally {
                        e.target.value = '';
                        setUploadingSocImg(false);
                      }
                    }} />
                  </label>
                </div>
              </div>
              {editingSociety.name && (
                <div className="sm:col-span-2 p-2.5 rounded-xl bg-slate-950 border border-brassGold-500/30 flex items-center justify-between gap-2">
                  <span className="truncate text-[11px] font-mono text-slate-300">
                    /society-maps/?map={editingSociety.slug || slugify(editingSociety.name)}&amp;view=1
                  </span>
                  <button
                    type="button"
                    onClick={async () => {
                      const url = `${window.location.origin}/society-maps/?map=${editingSociety.slug || slugify(editingSociety.name!)}&view=1`;
                      try {
                        await navigator.clipboard.writeText(url);
                        showToast('Share link copied!');
                      } catch {
                        showToast(url);
                      }
                    }}
                    className="px-2.5 py-1 rounded-lg bg-brassGold-500 text-slate-950 font-bold inline-flex items-center gap-1 flex-shrink-0"
                  >
                    <Copy className="w-3 h-3" /> Copy Link
                  </button>
                </div>
              )}
              <div className="sm:col-span-2 flex gap-6 pt-1">
                <label className="flex items-center gap-2 font-bold">
                  <input type="checkbox" checked={editingSociety.is_active !== false} onChange={(e) => setEditingSociety({ ...editingSociety, is_active: e.target.checked })} /> Active (Visible on Website)
                </label>
                <label className="flex items-center gap-2 font-bold text-brassGold-300">
                  <input type="checkbox" checked={Boolean(editingSociety.is_featured)} onChange={(e) => setEditingSociety({ ...editingSociety, is_featured: e.target.checked })} /> ★ Featured Map
                </label>
              </div>
            </div>
            <button type="submit" disabled={uploadingSocImg || uploadingPdf} className="w-full py-2.5 rounded-xl bg-brassGold-500 text-slate-950 font-extrabold">Save Master Plan</button>
          </form>
        </div>
      )}

      {/* PAYMENT PROOF EYE VIEWER MODAL (RESPONSIVE MOBILE & DESKTOP) */}
      {proofModal.open && (
        <div className="fixed inset-0 z-[60] bg-black/90 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-700 rounded-3xl max-w-2xl w-full overflow-hidden">
            <div className="p-4 border-b border-slate-800 flex items-center justify-between">
              <h3 className="font-bold text-sm text-white truncate">{proofModal.title}</h3>
              <button type="button" onClick={() => setProofModal({ open: false, url: '', title: '' })} className="p-1.5 rounded-lg bg-slate-800 text-white"><X className="w-4 h-4" /></button>
            </div>
            <div className="p-4 max-h-[75vh] overflow-auto flex justify-center bg-black">
              <img src={proofModal.url} alt={proofModal.title} className="max-w-full h-auto rounded-xl object-contain" />
            </div>
          </div>
        </div>
      )}

      {/* PDF PREVIEW MODAL */}
      {pdfPreview.open && (
        <div className="fixed inset-0 z-[60] bg-black/90 flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-700 rounded-3xl max-w-4xl w-full h-[85vh] flex flex-col overflow-hidden">
            <div className="p-4 border-b border-slate-800 flex items-center justify-between">
              <h3 className="font-bold text-sm text-white">{pdfPreview.title}</h3>
              <button type="button" onClick={() => setPdfPreview({ open: false, url: '', title: '' })} className="p-1.5 rounded-lg bg-slate-800 text-white"><X className="w-4 h-4" /></button>
            </div>
            <iframe title={pdfPreview.title} src={pdfPreview.url} className="flex-1 w-full border-0 bg-white" />
          </div>
        </div>
      )}
    </div>
  );
}
