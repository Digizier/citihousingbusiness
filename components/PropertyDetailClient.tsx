'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import {
  MapPin,
  BedDouble,
  Bath,
  CheckCircle2,
  Phone,
  MessageCircle,
  Download,
  Share2,
  ArrowLeft,
  ShieldCheck,
  Upload,
  CreditCard,
  ChevronRight,
  Play,
} from 'lucide-react';
import { getPropertyBySlug, getPropertyById, getSiteSettings, submitInquiry, DB_EVENTS } from '@/lib/db';
import { uploadWebpImageToBucket } from '@/lib/image-compressor';
import { Property, SiteSettings } from '@/lib/types';
import { BUSINESS_IDENTITY } from '@/lib/constants';
import { formatPKRPrice, buildWhatsAppHref } from '@/lib/utils';
import { parsePropertySpecs } from '@/lib/specs-helper';
import { saveFlyerImage, shareMultiPageFlyerPdf } from '@/lib/flyer-generator';
import { trackEvent } from '@/lib/analytics';
import ShimmerImage from './ShimmerImage';
import PropertyMapBox from './PropertyMapBox';
import SharePropertyButton from './SharePropertyButton';
import PropertyA4Flyer from './PropertyA4Flyer';
import PropertyA4GalleryPage from './PropertyA4GalleryPage';

function getHubForProperty(property: Property): { label: string; href: string } {
  if (property.purpose === 'rent') {
    return { label: 'Houses for Rent', href: '/houses-for-rent-citi-housing-faisalabad/' };
  }
  if (property.type === 'Homes') {
    return { label: 'Houses for Sale', href: '/houses-for-sale-citi-housing-faisalabad/' };
  }
  if (property.type === 'Commercial') {
    return { label: 'Commercial Plots', href: '/commercial-plots-citi-housing-faisalabad/' };
  }
  if (property.type === 'Flats') {
    return { label: 'All Properties & Flats', href: '/properties/' };
  }
  return { label: 'Plots for Sale', href: '/plots-for-sale-citi-housing-faisalabad/' };
}

function getGuideForProperty(property: Property): { label: string; href: string } {
  const txt = `${property.block_name || ''} ${property.society_phase || ''} ${property.location || ''}`.toLowerCase();
  if (txt.includes('glow park') || txt.includes('b block ext')) {
    return { label: 'Glow Park Block Guide', href: '/samundri-road-glow-park-block/' };
  }
  if (txt.includes('sports arena')) {
    return { label: 'Sports Arena Block Guide', href: '/samundri-road-sports-arena-block/' };
  }
  if (txt.includes('executive')) {
    return { label: 'Executive Block Guide', href: '/samundri-road-executive-block/' };
  }
  if (txt.includes('phase 1')) {
    return { label: 'Phase 1 Sargodha Road Guide', href: '/phase-1-sargodha-road-plots-for-sale/' };
  }
  if (txt.includes('phase 2') && txt.includes('sargodha')) {
    return { label: 'Phase 2 Sargodha Road Files', href: '/phase-2-sargodha-road-file-rates/' };
  }
  return { label: 'Samundri Road Plots Hub', href: '/samundri-road-plots/' };
}

function getYouTubeEmbedUrl(url?: string): string | null {
  if (!url) return null;
  const trimmed = url.trim();
  if (!trimmed) return null;
  const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|&v=|shorts\/)([^#&?]*).*/;
  const match = trimmed.match(regExp);
  if (match && match[2].length === 11) {
    return `https://www.youtube-nocookie.com/embed/${match[2]}?rel=0`;
  }
  if (trimmed.includes('youtube.com/embed/')) {
    return trimmed;
  }
  return null;
}

export default function PropertyDetailClient({
  slug,
  initialProperty = null,
  initialSettings = null,
}: {
  slug: string;
  initialProperty?: Property | null;
  initialSettings?: SiteSettings | null;
}) {
  const [property, setProperty] = useState<Property | null>(initialProperty);
  const [settings, setSettings] = useState<SiteSettings | null>(initialSettings);
  const [loading, setLoading] = useState(!initialProperty);
  const [activeImageIdx, setActiveImageIdx] = useState(0);
  const [mediaMode, setMediaMode] = useState<'video' | 'image'>(
    getYouTubeEmbedUrl(initialProperty?.youtube_url) ? 'video' : 'image'
  );

  // Inquiry & Token Booking Proof Form
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('Cash / Office');
  const [paymentAmount, setPaymentAmount] = useState('');
  const [paymentProofUrl, setPaymentProofUrl] = useState('');
  const [uploadingProof, setUploadingProof] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [formErr, setFormErr] = useState('');

  // A4 Flyer Refs (mounted on-demand only during export so initial DOM avoids duplicate hidden images)
  const flyerRef = useRef<HTMLDivElement>(null);
  const galleryRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [exportingFlyer, setExportingFlyer] = useState(false);
  const [exportMode, setExportMode] = useState<'flyer' | 'pdf' | null>(null);

  const loadProperty = async (silent = false) => {
    if (!silent) setLoading(true);
    try {
      const targetSlug =
        slug ||
        (typeof window !== 'undefined' ? new URLSearchParams(window.location.search).get('slug') || '' : '');
      const [prop, sett] = await Promise.all([
        (await getPropertyBySlug(targetSlug)) || (await getPropertyById(targetSlug)),
        initialSettings ? Promise.resolve(initialSettings) : getSiteSettings(),
      ]);
      if (prop) {
        setProperty((prev) => (JSON.stringify(prev) === JSON.stringify(prop) ? prev : prop));
        if (getYouTubeEmbedUrl(prop.youtube_url)) {
          setMediaMode('video');
        }
        trackEvent('view', { id: prop.id, title: prop.title, slug: prop.slug, type: prop.type });
      } else {
        setProperty(null);
      }
      if (sett) {
        setSettings((prev) => (JSON.stringify(prev) === JSON.stringify(sett) ? prev : sett));
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadProperty(Boolean(initialProperty));
    const onUpdated = () => loadProperty(true);
    window.addEventListener(DB_EVENTS.PROPERTIES_UPDATED, onUpdated);
    return () => window.removeEventListener(DB_EVENTS.PROPERTIES_UPDATED, onUpdated);
  }, [slug]);

  useEffect(() => {
    if (!exportMode || !property) return;
    let cancelled = false;
    const timer = setTimeout(async () => {
      try {
        if (cancelled || !flyerRef.current) return;
        if (exportMode === 'flyer') {
          await saveFlyerImage(flyerRef.current, `${property.slug}-flyer.png`);
        } else {
          const pages = [flyerRef.current, ...galleryRefs.current.filter((el): el is HTMLDivElement => Boolean(el))];
          await shareMultiPageFlyerPdf(pages, property, window.location.href);
        }
      } finally {
        if (!cancelled) {
          setExportMode(null);
          setExportingFlyer(false);
        }
      }
    }, 80);
    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, [exportMode, property]);

  const handleProofUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadingProof(true);
    try {
      const url = await uploadWebpImageToBucket(file, 'payment-proofs', { maxWidth: 1200, maxSizeKb: 160 });
      setPaymentProofUrl(url);
    } catch (err: any) {
      setFormErr(err.message || 'Screenshot upload failed');
    } finally {
      setUploadingProof(false);
    }
  };

  const handleInquirySubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!property || !name.trim() || !phone.trim()) {
      setFormErr('Please enter your name and phone number.');
      return;
    }
    setSubmitting(true);
    setFormErr('');
    try {
      await submitInquiry({
        name: name.trim(),
        phone: phone.trim(),
        property_id: property.id,
        property_title: property.title,
        type: paymentProofUrl ? 'Token Booking' : 'Direct Inquiry',
        payment_method: paymentMethod,
        payment_proof_url: paymentProofUrl,
        payment_amount: paymentAmount ? Number(paymentAmount) : 0,
        message: message.trim() || `Interested in ${property.title} (${property.area_size} ${property.area_unit}).`,
      });
      setSubmitted(true);
      setName('');
      setPhone('');
      setMessage('');
      setPaymentProofUrl('');
      setPaymentAmount('');
    } catch (err: any) {
      setFormErr(err.message || 'Could not submit inquiry.');
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-8 space-y-6">
        <div className="h-8 w-48 rounded-xl shimmer-flash" />
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-8 aspect-[16/10] rounded-3xl shimmer-flash" />
          <div className="lg:col-span-4 h-96 rounded-3xl shimmer-flash" />
        </div>
      </div>
    );
  }

  if (!property) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-16 text-center space-y-4">
        <h1 className="font-serif text-2xl font-bold text-emeraldDeep-950">Property Listing Not Found</h1>
        <p className="text-sm text-slate-600">
          This listing may have been sold or removed. Browse all active plots and houses or WhatsApp Property Bank at 0302 8658450.
        </p>
        <Link
          href="/plots-for-sale-citi-housing-faisalabad/"
          prefetch={false}
          className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-emeraldDeep-800 text-white text-xs font-bold"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Browse All Active Listings</span>
        </Link>
      </div>
    );
  }

  const allImages = Array.from(
    new Set([property.thumbnail_url, ...(Array.isArray(property.images) ? property.images : [])].filter(Boolean))
  );
  const parsed = parsePropertySpecs(property.features, property.bedrooms, property.bathrooms);
  const phoneDisplay = settings?.phones || BUSINESS_IDENTITY.phoneDisplay;
  const telHref = `tel:${phoneDisplay.replace(/[^0-9+]/g, '') || BUSINESS_IDENTITY.phoneTel}`;
  const waHref = buildWhatsAppHref(
    `Assalam-o-Alaikum Property Bank, I want live rate & file check for: ${property.title} (${property.area_size} ${property.area_unit}) at ${property.location}.`,
    settings?.whatsapp
  );

  const imageChunks: string[][] = [];
  for (let i = 0; i < allImages.length; i += 4) {
    imageChunks.push(allImages.slice(i, i + 4));
  }

  const handleSaveFlyer = () => {
    setExportingFlyer(true);
    setExportMode('flyer');
  };

  const handleSharePdf = () => {
    setExportingFlyer(true);
    setExportMode('pdf');
  };

  const hubLink = getHubForProperty(property);
  const guideLink = getGuideForProperty(property);

  return (
    <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-6 sm:py-10 space-y-8">
      {/* Visible Breadcrumb Trail */}
      <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs text-slate-500 font-semibold flex-wrap">
        <Link href="/" prefetch={false} className="hover:text-emeraldDeep-800">Home</Link>
        <ChevronRight className="w-3.5 h-3.5" />
        <Link href={hubLink.href} prefetch={false} className="hover:text-emeraldDeep-800">{hubLink.label}</Link>
        <ChevronRight className="w-3.5 h-3.5" />
        <Link href={guideLink.href} prefetch={false} className="hover:text-emeraldDeep-800">{guideLink.label}</Link>
        <ChevronRight className="w-3.5 h-3.5" />
        <span className="text-emeraldDeep-950 font-bold truncate max-w-[260px] sm:max-w-md">{property.title}</span>
      </nav>

      {/* Back Link & Actions */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Link
          href={hubLink.href}
          prefetch={false}
          className="inline-flex items-center gap-1.5 text-xs font-bold text-emeraldDeep-800 hover:text-brassGold-600"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to {hubLink.label}</span>
        </Link>
        <div className="flex flex-wrap items-center gap-2">
          <SharePropertyButton property={property} settings={settings} variant="badge" />
          <button
            type="button"
            disabled={exportingFlyer}
            onClick={handleSaveFlyer}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white border border-stoneCream-200 hover:border-brassGold-400 text-xs font-bold text-emeraldDeep-900"
          >
            <Download className="w-3.5 h-3.5" />
            <span>{exportingFlyer ? 'Generating...' : 'Save A4 Flyer'}</span>
          </button>
          <button
            type="button"
            disabled={exportingFlyer}
            onClick={handleSharePdf}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-emeraldDeep-800 text-white text-xs font-bold"
          >
            <Share2 className="w-3.5 h-3.5 text-brassGold-300" />
            <span>PDF Brochure</span>
          </button>
        </div>
      </div>

      {/* Main Split Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left 8 Columns: Gallery + Overview + Specs + Map */}
        <div className="lg:col-span-8 space-y-6">
          {/* Gallery & YouTube Video Tour */}
          <div className="bg-white border border-stoneCream-200 rounded-3xl overflow-hidden shadow-sm">
            {(() => {
              const ytEmbed = getYouTubeEmbedUrl(property.youtube_url);
              if (ytEmbed && mediaMode === 'video') {
                return (
                  <div className="aspect-[16/10] w-full bg-black">
                    <iframe
                      src={ytEmbed}
                      title={`${property.title} Video Tour`}
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                      className="w-full h-full border-0"
                    />
                  </div>
                );
              }
              return (
                <ShimmerImage
                  src={allImages[activeImageIdx] || '/images/cat-plots.webp'}
                  alt={`${property.title} — ${property.location} Photo ${activeImageIdx + 1}`}
                  width={800}
                  height={500}
                  priority={true}
                  wrapperClassName="aspect-[16/10] w-full"
                />
              );
            })()}
            <div className="px-4 py-2 bg-stoneCream-50 border-t border-stoneCream-200 text-[11px] text-slate-600 flex flex-wrap items-center justify-between gap-2">
              <span>
                Real Citi Housing Faisalabad sector visuals ({property.possession_status || property.society_phase}). Ask for an unedited WhatsApp video of this exact street on 0302 8658450.
              </span>
            </div>
            {(allImages.length > 1 || getYouTubeEmbedUrl(property.youtube_url)) && (
              <div className="p-3 flex gap-2 overflow-x-auto no-scrollbar bg-stoneCream-50 border-t border-stoneCream-200">
                {getYouTubeEmbedUrl(property.youtube_url) && (
                  <button
                    type="button"
                    onClick={() => setMediaMode('video')}
                    aria-label="Play YouTube Video Tour"
                    className={`w-24 h-14 rounded-xl overflow-hidden border-2 flex-shrink-0 flex flex-col items-center justify-center bg-slate-900 text-white text-[10px] font-bold transition-all ${
                      mediaMode === 'video' ? 'border-emeraldDeep-800 scale-105' : 'border-transparent opacity-80'
                    }`}
                  >
                    <Play className="w-4 h-4 text-brassGold-400 fill-brassGold-400" />
                    <span>Video Tour</span>
                  </button>
                )}
                {allImages.map((img, idx) => (
                  <button
                    key={`${img}-${idx}`}
                    type="button"
                    onClick={() => {
                      setMediaMode('image');
                      setActiveImageIdx(idx);
                    }}
                    aria-label={`View photo ${idx + 1} of ${property.title}`}
                    className={`w-20 h-14 rounded-xl overflow-hidden border-2 flex-shrink-0 transition-all ${
                      mediaMode === 'image' && idx === activeImageIdx ? 'border-emeraldDeep-800 scale-105' : 'border-transparent opacity-70'
                    }`}
                  >
                    <img
                      src={img}
                      alt={`${property.title} — View ${idx + 1}`}
                      width={80}
                      height={56}
                      loading="lazy"
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Core Summary */}
          <div className="bg-white border border-stoneCream-200 rounded-3xl p-5 sm:p-6 space-y-4">
            <div className="flex flex-wrap items-center gap-2">
              <span className="px-3 py-1 rounded-full bg-emeraldDeep-800 text-white text-[11px] font-bold uppercase">
                {property.purpose === 'rent' ? 'For Rent' : 'For Sale'}
              </span>
              <span className="px-3 py-1 rounded-full bg-brassGold-100 text-brassGold-700 text-[11px] font-bold">
                {property.society_phase || 'Samundri Road'}
              </span>
              {property.fda_status && (
                <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-emeraldDeep-50 text-emeraldDeep-800 text-[11px] font-bold">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  {property.fda_status}
                </span>
              )}
            </div>

            <h1 className="font-serif text-xl sm:text-3xl font-bold text-emeraldDeep-950 leading-snug">
              {property.title}
            </h1>

            <p className="flex items-center gap-1.5 text-xs sm:text-sm text-slate-600 font-medium">
              <MapPin className="w-4 h-4 text-brassGold-600 flex-shrink-0" />
              <span>{property.location}</span>
            </p>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
              <div className="p-3 rounded-2xl bg-stoneCream-50 border border-stoneCream-200">
                <div className="text-[10px] font-bold uppercase text-slate-500">
                  {property.purpose === 'rent' ? 'Monthly Rent' : 'Asking Price'}
                </div>
                <div className="text-base sm:text-lg font-extrabold text-emeraldDeep-900">
                  PKR {formatPKRPrice(property.price)}
                  {property.purpose === 'rent' && <span className="text-xs font-bold text-slate-600"> / month</span>}
                </div>
              </div>
              <div className="p-3 rounded-2xl bg-stoneCream-50 border border-stoneCream-200">
                <div className="text-[10px] font-bold uppercase text-slate-500">Plot / Area Size</div>
                <div className="text-base sm:text-lg font-extrabold text-emeraldDeep-900">
                  {property.area_size} {property.area_unit}
                </div>
              </div>
              {parsed.show_bedrooms && (
                <div className="p-3 rounded-2xl bg-stoneCream-50 border border-stoneCream-200">
                  <div className="text-[10px] font-bold uppercase text-slate-500">Bedrooms</div>
                  <div className="text-base font-extrabold text-emeraldDeep-900 flex items-center gap-1.5">
                    <BedDouble className="w-4 h-4 text-brassGold-600" />
                    <span>{property.bedrooms}</span>
                  </div>
                </div>
              )}
              {parsed.show_bathrooms && (
                <div className="p-3 rounded-2xl bg-stoneCream-50 border border-stoneCream-200">
                  <div className="text-[10px] font-bold uppercase text-slate-500">Bathrooms</div>
                  <div className="text-base font-extrabold text-emeraldDeep-900 flex items-center gap-1.5">
                    <Bath className="w-4 h-4 text-brassGold-600" />
                    <span>{property.bathrooms}</span>
                  </div>
                </div>
              )}
            </div>

            {parsed.active_custom_specs.length > 0 && (
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 pt-2">
                {parsed.active_custom_specs.map((sp, i) => (
                  <div key={sp.id || i} className="p-2.5 rounded-xl bg-emeraldDeep-50 border border-emeraldDeep-100">
                    <div className="text-[10px] font-bold text-slate-500 uppercase">{sp.key}</div>
                    <div className="text-xs font-extrabold text-emeraldDeep-900">{sp.value}</div>
                  </div>
                ))}
              </div>
            )}

            <div className="pt-2 space-y-2">
              <h2 className="font-extrabold text-sm sm:text-base text-emeraldDeep-950">
                Property Details &amp; Verification Note
              </h2>
              <p className="text-xs sm:text-sm text-slate-700 leading-relaxed whitespace-pre-line">
                {property.description}
              </p>
              <p className="text-[11px] font-semibold text-brassGold-700 bg-brassGold-50 border border-brassGold-200 rounded-xl p-3">
                {property.purpose === 'rent'
                  ? 'Asking rent only — confirm live monthly rent, security advance, utility service charges, and lease terms on WhatsApp 0302 8658450 before token.'
                  : 'Asking price only — confirm live market rate, society transfer fee, and allotment ledger at Office 11 AA Commercial (Main Commercial Market) with Property Bank (0302 8658450) before token payment.'}
              </p>
            </div>

            {parsed.amenities.length > 0 && (
              <div className="pt-2 space-y-2">
                <h2 className="font-extrabold text-sm text-emeraldDeep-950">Amenities &amp; Features</h2>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                  {parsed.amenities.map((a) => (
                    <div key={a} className="flex items-center gap-1.5 text-xs font-semibold text-emeraldDeep-900 bg-stoneCream-50 px-3 py-2 rounded-xl border border-stoneCream-200">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 flex-shrink-0" />
                      <span className="truncate">{a}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          <PropertyMapBox location={property.location} mapUrl={property.map_url} />

          {/* Sector Guide & Related Citi Housing Resources */}
          <section className="bg-white border border-stoneCream-200 rounded-3xl p-5 sm:p-6 space-y-3 shadow-sm">
            <h2 className="font-serif text-lg font-bold text-emeraldDeep-950">
              Related Citi Housing Guides, Rates &amp; Verification
            </h2>
            <p className="text-xs text-slate-600">
              Compare block-wise asking prices, inspect society ledger verification steps, or calculate projected returns before paying token money.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs font-bold">
              <Link
                href={guideLink.href}
                prefetch={false}
                className="flex items-center justify-between p-3 rounded-xl bg-stoneCream-50 hover:bg-emeraldDeep-50 text-emeraldDeep-900 border border-stoneCream-200"
              >
                <span>{guideLink.label}</span>
                <ChevronRight className="w-4 h-4 text-brassGold-600" />
              </Link>
              <Link
                href="/citi-housing-faisalabad-block-rates/"
                prefetch={false}
                className="flex items-center justify-between p-3 rounded-xl bg-stoneCream-50 hover:bg-emeraldDeep-50 text-emeraldDeep-900 border border-stoneCream-200"
              >
                <span>2026 Block Rates Index</span>
                <ChevronRight className="w-4 h-4 text-brassGold-600" />
              </Link>
              <Link
                href="/services/file-check-transfer/"
                prefetch={false}
                className="flex items-center justify-between p-3 rounded-xl bg-stoneCream-50 hover:bg-emeraldDeep-50 text-emeraldDeep-900 border border-stoneCream-200"
              >
                <span>File Check &amp; FDA Registry Status</span>
                <ChevronRight className="w-4 h-4 text-brassGold-600" />
              </Link>
              <Link
                href="/tools/investment-calculator/"
                prefetch={false}
                className="flex items-center justify-between p-3 rounded-xl bg-stoneCream-50 hover:bg-emeraldDeep-50 text-emeraldDeep-900 border border-stoneCream-200"
              >
                <span>Property Investment &amp; ROI Calculator</span>
                <ChevronRight className="w-4 h-4 text-brassGold-600" />
              </Link>
            </div>
          </section>
        </div>

        {/* Right 4 Columns: Direct Desk Contact & Property Inquiry / Token Proof Form */}
        <aside className="lg:col-span-4 space-y-5 lg:sticky lg:top-24">
          <div className="bg-emeraldDeep-900 text-white rounded-3xl p-5 space-y-4 shadow-lg">
            <div className="flex items-center gap-3">
              <img src="/logo.webp" alt="Property Bank Real Estate" width={48} height={48} className="w-12 h-12 object-contain flex-shrink-0" />
              <div>
                <div className="font-extrabold text-base leading-tight">Property Bank Real Estate</div>
                <div className="text-xs text-brassGold-300 font-semibold">Asif Sadiq • Samundri Rd Office</div>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-2.5">
              <a
                href={telHref}
                onClick={() => trackEvent('call', { id: property.id, title: property.title, slug: property.slug, type: property.type })}
                className="flex items-center justify-center gap-1.5 py-3 rounded-xl bg-white text-emeraldDeep-950 font-extrabold text-xs"
              >
                <Phone className="w-4 h-4" />
                <span>Call {phoneDisplay}</span>
              </a>
              <a
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackEvent('whatsapp', { id: property.id, title: property.title, slug: property.slug, type: property.type })}
                className="flex items-center justify-center gap-1.5 py-3 rounded-xl bg-[#25D366] text-white font-extrabold text-xs"
              >
                <MessageCircle className="w-4 h-4" />
                <span>WhatsApp</span>
              </a>
            </div>
            <SharePropertyButton property={property} settings={settings} variant="button" />
          </div>

          <div className="bg-white border border-stoneCream-200 rounded-3xl p-5 shadow-sm space-y-4">
            <div>
              <h2 className="font-extrabold text-base text-emeraldDeep-950">
                Inquire or Submit Token Proof
              </h2>
              <p className="text-xs text-slate-600 mt-0.5">
                Request file check, site visit, or attach Bank / JazzCash / EasyPaisa token slip.
              </p>
            </div>

            {submitted ? (
              <div className="p-4 rounded-2xl bg-emeraldDeep-50 border border-emeraldDeep-200 text-xs text-emeraldDeep-900 space-y-2">
                <div className="font-extrabold flex items-center gap-1.5 text-emerald-700">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Inquiry Saved Successfully</span>
                </div>
                <p>Property Bank desk has received your request and will contact you shortly.</p>
                <button type="button" onClick={() => setSubmitted(false)} className="font-bold underline text-emeraldDeep-800">
                  Send another inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleInquirySubmit} className="space-y-3">
                <input
                  id="inq-name"
                  name="inqName"
                  aria-label="Full Name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Full Name *"
                  className="w-full min-h-[44px] rounded-xl bg-stoneCream-50 border border-stoneCream-200 px-3.5 py-2.5 text-xs font-medium"
                />
                <input
                  id="inq-phone"
                  name="inqPhone"
                  aria-label="Phone or WhatsApp Number"
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="Phone / WhatsApp Number *"
                  className="w-full min-h-[44px] rounded-xl bg-stoneCream-50 border border-stoneCream-200 px-3.5 py-2.5 text-xs font-medium"
                />
                <textarea
                  id="inq-message"
                  name="inqMessage"
                  aria-label="Inquiry message"
                  rows={3}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Message (e.g. Please share plot number & file check status)"
                  className="w-full rounded-xl bg-stoneCream-50 border border-stoneCream-200 px-3.5 py-2.5 text-xs font-medium"
                />

                {/* Optional Payment / Token Proof */}
                <div className="p-3 rounded-2xl bg-stoneCream-50 border border-stoneCream-200 space-y-2.5">
                  <div className="flex items-center gap-1.5 text-[11px] font-extrabold text-emeraldDeep-900">
                    <CreditCard className="w-3.5 h-3.5 text-brassGold-600" />
                    <span>Optional Token / Advance Payment Proof</span>
                  </div>
                  <select
                    id="inq-payment-method"
                    name="inqPaymentMethod"
                    value={paymentMethod}
                    onChange={(e) => setPaymentMethod(e.target.value)}
                    aria-label="Payment Method"
                    className="w-full min-h-[44px] rounded-lg bg-white border border-stoneCream-200 px-2.5 py-2 text-xs font-semibold"
                  >
                    <option value="Cash / Office">Inquire First (No Payment Yet)</option>
                    <option value="Bank Transfer">Bank Transfer ({settings?.bank_name || 'Bank'})</option>
                    <option value="JazzCash">JazzCash ({settings?.jazzcash_number || '03028658450'})</option>
                    <option value="EasyPaisa">EasyPaisa ({settings?.easypaisa_number || '03028658450'})</option>
                  </select>

                  {paymentMethod !== 'Cash / Office' && (
                    <div className="space-y-2 text-[11px]">
                      <div className="p-2 rounded-lg bg-white border border-stoneCream-200 text-slate-700">
                        {paymentMethod === 'Bank Transfer' && (
                          <>Account: <strong>{settings?.bank_account_title}</strong> ({settings?.bank_account_number})</>
                        )}
                        {paymentMethod === 'JazzCash' && (
                          <>JazzCash: <strong>{settings?.jazzcash_title}</strong> — {settings?.jazzcash_number}</>
                        )}
                        {paymentMethod === 'EasyPaisa' && (
                          <>EasyPaisa: <strong>{settings?.easypaisa_title}</strong> — {settings?.easypaisa_number}</>
                        )}
                      </div>
                      <input
                        type="number"
                        value={paymentAmount}
                        onChange={(e) => setPaymentAmount(e.target.value)}
                        placeholder="Token Amount (PKR)"
                        className="w-full rounded-lg bg-white border border-stoneCream-200 px-2.5 py-2 text-xs"
                      />
                      <label className="flex items-center justify-center gap-1.5 w-full py-2 px-3 rounded-lg border border-dashed border-emeraldDeep-700 text-emeraldDeep-800 font-bold cursor-pointer hover:bg-emeraldDeep-50">
                        <Upload className="w-3.5 h-3.5" />
                        <span>{uploadingProof ? 'Compressing WebP...' : paymentProofUrl ? 'Screenshot Attached ✓' : 'Upload Payment Screenshot'}</span>
                        <input type="file" accept="image/*" onChange={handleProofUpload} className="hidden" />
                      </label>
                    </div>
                  )}
                </div>

                {formErr && <p className="text-xs text-red-600 font-semibold">{formErr}</p>}

                <button
                  type="submit"
                  disabled={submitting || uploadingProof}
                  className="w-full py-3 rounded-xl bg-emeraldDeep-800 hover:bg-emeraldDeep-900 text-white font-extrabold text-xs transition-colors"
                >
                  {submitting ? 'Submitting...' : 'Submit Inquiry to Property Bank'}
                </button>
              </form>
            )}
          </div>
        </aside>
      </div>

      {/* On-Demand Hidden A4 Flyer Render Container (only mounted while exporting) */}
      {exportMode && (
        <div aria-hidden="true" className="fixed -left-[9999px] top-0 pointer-events-none">
          <PropertyA4Flyer ref={flyerRef} property={property} settings={settings} />
          {imageChunks.map((chunk, idx) => (
            <PropertyA4GalleryPage
              key={idx}
              ref={(el) => {
                galleryRefs.current[idx] = el;
              }}
              property={property}
              images={chunk}
              pageNumber={idx + 2}
              totalPages={imageChunks.length + 1}
              settings={settings}
            />
          ))}
        </div>
      )}
    </div>
  );
}
