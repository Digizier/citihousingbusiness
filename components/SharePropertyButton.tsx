'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import {
  Share2,
  Check,
  Copy,
  Download,
  FileImage,
  FileText,
  ExternalLink,
  X,
  Loader2,
  Eye,
  ChevronLeft,
  ChevronRight,
  MessageCircle,
  Facebook,
  Sparkles,
  Users,
  Plus,
  Trash2,
} from 'lucide-react';
import { Property, SiteSettings } from '@/lib/types';
import { BUSINESS_IDENTITY } from '@/lib/constants';
import { formatPKRPrice, cn } from '@/lib/utils';
import { parsePropertySpecs } from '@/lib/specs-helper';
import { trackEvent } from '@/lib/analytics';
import {
  saveFlyerImage,
  shareFlyerImage,
  saveMultiPageFlyerPdf,
  shareMultiPageFlyerPdf,
} from '@/lib/flyer-generator';
import PropertyA4Flyer from './PropertyA4Flyer';
import PropertyA4GalleryPage from './PropertyA4GalleryPage';

interface SavedFbGroup {
  id: string;
  name: string;
  url: string;
}

const FB_GROUPS_STORAGE_KEY = 'pb_saved_fb_groups_v1';

interface SharePropertyButtonProps {
  property: Property;
  settings?: SiteSettings | null;
  variant?: 'badge' | 'button' | 'card' | 'icon';
  className?: string;
}

export default function SharePropertyButton({
  property,
  settings,
  variant = 'badge',
  className = '',
}: SharePropertyButtonProps) {
  const [mounted, setMounted] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);
  const [copiedCaption, setCopiedCaption] = useState(false);
  const [fbPageNotice, setFbPageNotice] = useState(false);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [isGenerating, setIsGenerating] = useState<string | null>(null);
  const [showPreview, setShowPreview] = useState(false);
  const [previewPage, setPreviewPage] = useState(0);
  const [savedGroups, setSavedGroups] = useState<SavedFbGroup[]>([]);
  const [showAddGroup, setShowAddGroup] = useState(false);
  const [newGroupName, setNewGroupName] = useState('');
  const [newGroupUrl, setNewGroupUrl] = useState('');

  const page1Ref = useRef<HTMLDivElement>(null);
  const galleryRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    setMounted(true);
    try {
      const raw = window.localStorage.getItem(FB_GROUPS_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) setSavedGroups(parsed);
      }
    } catch {}
  }, []);

  const canonicalBase = BUSINESS_IDENTITY.siteUrl.replace(/\/$/, '');
  const propertyPath = `/property/${property.slug || property.id}/`;
  const shareUrl = `${canonicalBase}${propertyPath}`;
  const liveOriginUrl =
    typeof window !== 'undefined' && window.location.hostname && !window.location.hostname.includes('localhost')
      ? `${window.location.origin}${propertyPath}`
      : shareUrl;

  const phoneDisplay = settings?.phones || BUSINESS_IDENTITY.phoneDisplay;
  const facebookPageUrl = settings?.facebook_url || BUSINESS_IDENTITY.facebookUrl;

  const extraImages = useMemo(() => {
    const cover = property.thumbnail_url || property.images?.[0] || '';
    const raw = (property.images || []).filter(Boolean);
    const all = raw.length > 0 ? raw : cover ? [cover] : [];
    const distinct = all.filter((img, idx) => all.indexOf(img) === idx);
    if (distinct.length <= 1) return [];
    // Include cover + remaining photos cleanly without duplicating Page 1 thumbnail alone
    const remaining = distinct.filter((img) => img !== cover);
    return remaining.length > 0 ? remaining : distinct;
  }, [property.images, property.thumbnail_url]);

  const galleryPages = useMemo(() => {
    const pages: string[][] = [];
    for (let i = 0; i < extraImages.length; i += 4) {
      pages.push(extraImages.slice(i, i + 4));
    }
    return pages;
  }, [extraImages]);

  const totalPages = 1 + galleryPages.length;

  const facebookCaption = useMemo(() => {
    const parsed = parsePropertySpecs(property.features, property.bedrooms, property.bathrooms);
    const specsParts: string[] = [];
    if (parsed.show_bedrooms && property.bedrooms > 0) specsParts.push(`${property.bedrooms} Bedrooms`);
    if (parsed.show_bathrooms && property.bathrooms > 0) specsParts.push(`${property.bathrooms} Bathrooms`);
    for (const s of parsed.active_custom_specs.slice(0, 3)) {
      specsParts.push(`${s.key}: ${s.value}`);
    }
    const priceLabel = property.price > 0 ? `PKR ${formatPKRPrice(property.price)}` : 'Call for Price';
    const purposeLabel = property.purpose === 'rent' ? 'FOR RENT' : 'FOR SALE';

    const lines = [
      `[${purposeLabel}] ${property.title}`,
      `Demand: ${priceLabel}`,
      `Area: ${property.area_size} ${property.area_unit} • ${property.type}`,
      `Location: ${property.location}${property.block_name ? ` (${property.block_name})` : ''}, ${property.city}`,
      ...(specsParts.length > 0 ? [`Specs: ${specsParts.join(' • ')}`] : []),
      '',
      `Verified Property Consultancy — ${settings?.site_name || BUSINESS_IDENTITY.shortName}`,
      `Office: ${settings?.address || BUSINESS_IDENTITY.address}`,
      `Call / WhatsApp: ${phoneDisplay}`,
      `Full Details & Photos: ${liveOriginUrl}`,
      '',
      '#CitiHousingFaisalabad #PropertyBankRealEstate #FaisalabadRealEstate #SamundriRoad',
    ];
    return lines.join('\n');
  }, [property, settings, phoneDisplay, liveOriginUrl]);

  const facebookSharerHref = useMemo(() => {
    const params = new URLSearchParams({
      u: shareUrl,
      quote: facebookCaption,
    });
    return `https://www.facebook.com/sharer/sharer.php?${params.toString()}`;
  }, [shareUrl, facebookCaption]);

  const whatsappShareHref = useMemo(() => {
    return `https://wa.me/?text=${encodeURIComponent(facebookCaption)}`;
  }, [facebookCaption]);

  const handleTrackShare = (channel: string) => {
    try {
      const w = window as unknown as { gtag?: (...args: unknown[]) => void };
      if (typeof w.gtag === 'function') {
        w.gtag('event', 'share', {
          method: channel,
          content_type: 'property',
          item_id: property.id,
          item_name: property.title,
        });
      }
    } catch {}
    trackEvent('view', {
      id: property.id,
      title: property.title,
      slug: property.slug,
      type: property.type,
    });
  };

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(liveOriginUrl);
      setCopiedLink(true);
      handleTrackShare('copy-link');
      setStatusMessage('Property link copied to clipboard.');
      setTimeout(() => setCopiedLink(false), 2200);
    } catch {
      setStatusMessage('Copy blocked by browser permissions.');
    }
  };

  const handleCopyCaption = async () => {
    try {
      await navigator.clipboard.writeText(facebookCaption);
      setCopiedCaption(true);
      handleTrackShare('copy-caption');
      setStatusMessage('Facebook / social post caption copied. Paste it into your Facebook post.');
      setTimeout(() => setCopiedCaption(false), 2600);
    } catch {
      setStatusMessage('Could not copy caption automatically.');
    }
  };

  const handlePostToFacebookPage = async () => {
    try {
      if (typeof navigator !== 'undefined' && navigator.clipboard) {
        await navigator.clipboard.writeText(facebookCaption);
        setCopiedCaption(true);
        setTimeout(() => setCopiedCaption(false), 3000);
      }
    } catch {
      // Clipboard optional if browser blocks permission
    }
    handleTrackShare('facebook-page');
    setFbPageNotice(true);
    setStatusMessage('Post caption copied! Paste (Ctrl+V) into your Facebook Page composer.');
    if (typeof window !== 'undefined') {
      window.open(facebookPageUrl, '_blank', 'noopener,noreferrer');
    }
  };

  const handleNativeShare = async () => {
    if (typeof navigator !== 'undefined' && typeof navigator.share === 'function') {
      try {
        await navigator.share({
          title: `${property.title} | Property Bank Real Estate`,
          text: facebookCaption,
          url: liveOriginUrl,
        });
        handleTrackShare('native-groups-sheet');
        setStatusMessage('Phone share sheet opened (select Facebook Groups, Page, or WhatsApp Groups).');
        return;
      } catch (err: any) {
        if (err?.name === 'AbortError') return;
      }
    }
    await handleCopyCaption();
    setStatusMessage('Post caption copied! Click "Post to FB Page" or any Facebook Group below to paste & share.');
  };

  const persistSavedGroups = (next: SavedFbGroup[]) => {
    setSavedGroups(next);
    try {
      window.localStorage.setItem(FB_GROUPS_STORAGE_KEY, JSON.stringify(next));
    } catch {}
  };

  const handleOpenFbGroupsFeed = async () => {
    try {
      if (typeof navigator !== 'undefined' && navigator.clipboard) {
        await navigator.clipboard.writeText(facebookCaption);
        setCopiedCaption(true);
        setTimeout(() => setCopiedCaption(false), 3000);
      }
    } catch {}
    handleTrackShare('facebook-groups-feed');
    setStatusMessage('Post caption copied! Open any of your joined Facebook Groups & paste (Ctrl+V).');
    if (typeof window !== 'undefined') {
      window.open('https://www.facebook.com/groups/feed/', '_blank', 'noopener,noreferrer');
    }
  };

  const handleOpenSavedGroup = async (group: SavedFbGroup) => {
    try {
      if (typeof navigator !== 'undefined' && navigator.clipboard) {
        await navigator.clipboard.writeText(facebookCaption);
        setCopiedCaption(true);
        setTimeout(() => setCopiedCaption(false), 3000);
      }
    } catch {}
    handleTrackShare('facebook-saved-group');
    setStatusMessage(`Caption copied! Paste inside "${group.name}" & publish.`);
    if (typeof window !== 'undefined') {
      window.open(group.url, '_blank', 'noopener,noreferrer');
    }
  };

  const handleAddFbGroup = (e: React.FormEvent) => {
    e.preventDefault();
    const rawUrl = newGroupUrl.trim();
    if (!rawUrl) return;
    const normalizedUrl = /^https?:\/\//i.test(rawUrl) ? rawUrl : `https://${rawUrl}`;
    if (!/^https?:\/\/([a-z0-9-]+\.)?facebook\.com\//i.test(normalizedUrl) && !/^https?:\/\/fb\.com\//i.test(normalizedUrl)) {
      setStatusMessage('Please enter a valid Facebook Group or Page URL (facebook.com/...).');
      return;
    }
    const label = newGroupName.trim() || `FB Group ${savedGroups.length + 1}`;
    const item: SavedFbGroup = {
      id: `${Date.now()}`,
      name: label,
      url: normalizedUrl,
    };
    persistSavedGroups([...savedGroups, item]);
    setNewGroupName('');
    setNewGroupUrl('');
    setShowAddGroup(false);
    setStatusMessage(`Saved "${label}" — click it anytime to copy listing caption & open group!`);
  };

  const handleRemoveFbGroup = (id: string) => {
    persistSavedGroups(savedGroups.filter((g) => g.id !== id));
  };

  const waitRender = () =>
    new Promise<void>((r) => requestAnimationFrame(() => setTimeout(r, 250)));

  const handleShareFlyerImage = async () => {
    setIsGenerating('share-img');
    setStatusMessage(null);
    await waitRender();
    try {
      if (!page1Ref.current) throw new Error('Flyer template not mounted');
      const res = await shareFlyerImage(page1Ref.current, property, liveOriginUrl);
      handleTrackShare('flyer-image');
      setStatusMessage(
        res.method === 'download'
          ? 'High-Res A4 Flyer PNG downloaded! You can attach it directly to your Facebook Page post.'
          : 'A4 Flyer shared cleanly!'
      );
    } catch (err: any) {
      console.error('Flyer share failed:', err);
      setStatusMessage('Could not render flyer image. Try Copy Post Caption + Share on Facebook.');
    } finally {
      setIsGenerating(null);
    }
  };

  const handleSaveFlyerImage = async () => {
    setIsGenerating('save-img');
    setStatusMessage(null);
    await waitRender();
    try {
      if (!page1Ref.current) throw new Error('Flyer template not mounted');
      const filename = `${property.slug || property.id}-a4-flyer.png`;
      await saveFlyerImage(page1Ref.current, filename);
      handleTrackShare('save-flyer-png');
      setStatusMessage('A4 Flyer PNG saved to Downloads (ready to upload on Facebook / WhatsApp).');
    } catch (err: any) {
      console.error('Flyer download failed:', err);
      setStatusMessage('Download failed. Please try again.');
    } finally {
      setIsGenerating(null);
    }
  };

  const collectPageElements = () => {
    const els: HTMLElement[] = [];
    if (page1Ref.current) els.push(page1Ref.current);
    galleryRefs.current.forEach((el) => {
      if (el) els.push(el);
    });
    return els;
  };

  const handleSharePdf = async () => {
    setIsGenerating('share-pdf');
    setStatusMessage(null);
    await waitRender();
    try {
      const els = collectPageElements();
      if (els.length === 0) throw new Error('Brochure pages not mounted');
      const res = await shareMultiPageFlyerPdf(els, property, liveOriginUrl);
      handleTrackShare('share-pdf');
      setStatusMessage(
        res.method === 'download'
          ? `Multi-Page Brochure (${els.length} pages) downloaded as PDF!`
          : 'PDF Brochure shared!'
      );
    } catch (err: any) {
      console.error('PDF share failed:', err);
      setStatusMessage('PDF generation failed. Please try again.');
    } finally {
      setIsGenerating(null);
    }
  };

  const handleSavePdf = async () => {
    setIsGenerating('save-pdf');
    setStatusMessage(null);
    await waitRender();
    try {
      const els = collectPageElements();
      if (els.length === 0) throw new Error('Brochure pages not mounted');
      const filename = `${property.slug || property.id}-brochure.pdf`;
      await saveMultiPageFlyerPdf(els, filename);
      handleTrackShare('save-pdf');
      setStatusMessage(`PDF Brochure (${els.length} pages) saved to Downloads!`);
    } catch (err: any) {
      console.error('PDF download failed:', err);
      setStatusMessage('PDF download failed. Please try again.');
    } finally {
      setIsGenerating(null);
    }
  };

  const modalPortal =
    mounted && (isOpen || showPreview)
      ? createPortal(
          <>
            {/* Main Share & Post Modal */}
            {isOpen && (
              <div
                className="fixed inset-0 z-[12000] flex items-center justify-center bg-slate-950/70 backdrop-blur-sm p-3 sm:p-4 animate-in fade-in duration-150"
                onClick={() => setIsOpen(false)}
              >
                <div
                  className="bg-white rounded-3xl w-full max-w-lg max-h-[92vh] overflow-y-auto shadow-2xl border border-stoneCream-200 p-5 sm:p-6 space-y-4 relative text-slate-900"
                  onClick={(e) => e.stopPropagation()}
                  role="dialog"
                  aria-modal="true"
                  aria-label={`Share ${property.title}`}
                >
                  {/* Header */}
                  <div className="flex items-start justify-between gap-3 pb-3 border-b border-stoneCream-200">
                    <div className="min-w-0">
                      <div className="inline-flex items-center gap-1.5 text-[10px] font-black uppercase tracking-wider text-emeraldDeep-700 bg-emeraldDeep-50 px-2.5 py-0.5 rounded-full mb-1">
                        <Share2 className="w-3 h-3 text-brassGold-600" />
                        Share &amp; Social Post Center
                      </div>
                      <h3 className="font-extrabold text-sm sm:text-base text-emeraldDeep-950 line-clamp-1">
                        {property.title}
                      </h3>
                      <p className="text-[11px] font-semibold text-slate-500 mt-0.5">
                        {property.price > 0 ? `PKR ${formatPKRPrice(property.price)}` : 'Call for Price'} •{' '}
                        {property.area_size} {property.area_unit} • {property.location}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setIsOpen(false)}
                      aria-label="Close Share modal"
                      className="p-2 rounded-xl bg-stoneCream-100 hover:bg-stoneCream-200 text-slate-600 transition cursor-pointer shrink-0"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>

                  {statusMessage && (
                    <div className="p-3 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-900 text-xs font-semibold flex items-start gap-2">
                      <Check className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                      <span>{statusMessage}</span>
                    </div>
                  )}

                  {/* Direct Facebook Groups, Page & Social Posting */}
                  <div className="p-3.5 rounded-2xl bg-blue-50/80 border border-blue-200/80 space-y-2.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[11px] font-black uppercase tracking-wider text-blue-900 flex items-center gap-1.5">
                        <Users className="w-3.5 h-3.5 text-blue-600" />
                        Facebook Groups, Page &amp; Apps
                      </span>
                      <span className="text-[10px] font-bold text-blue-700">1-Tap Share Ready</span>
                    </div>

                    {/* Native Phone Share Sheet (Triggers Facebook Groups, FB Pages & WhatsApp Groups on Mobile) */}
                    <button
                      type="button"
                      onClick={handleNativeShare}
                      className="w-full flex items-center justify-between p-3 rounded-xl bg-[#1877F2] hover:bg-[#166FE5] text-white shadow-sm transition cursor-pointer text-left"
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <div className="w-8 h-8 rounded-lg bg-white/15 flex items-center justify-center shrink-0">
                          <Share2 className="w-4 h-4" />
                        </div>
                        <div className="min-w-0">
                          <div className="font-extrabold text-xs">
                            Share to Groups &amp; All Apps (Phone Sheet)
                          </div>
                          <div className="text-[10px] text-blue-100 truncate">
                            Opens Facebook Groups, Pages, Feed &amp; WhatsApp Groups on mobile
                          </div>
                        </div>
                      </div>
                      <ChevronRight className="w-4 h-4 shrink-0 opacity-90" />
                    </button>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      <button
                        type="button"
                        onClick={handlePostToFacebookPage}
                        className="flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl bg-emeraldDeep-800 hover:bg-emeraldDeep-900 text-white font-extrabold text-xs shadow-sm transition cursor-pointer"
                      >
                        <Sparkles className="w-3.5 h-3.5 text-brassGold-300 shrink-0" />
                        <span className="truncate">{fbPageNotice ? 'Copied • Open Page' : 'Post to FB Page'}</span>
                        <ExternalLink className="w-3 h-3 opacity-80 shrink-0" />
                      </button>

                      <button
                        type="button"
                        onClick={handleOpenFbGroupsFeed}
                        className="flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl bg-blue-900 hover:bg-blue-950 text-white font-extrabold text-xs shadow-sm transition cursor-pointer"
                      >
                        <Users className="w-3.5 h-3.5 text-blue-300 shrink-0" />
                        <span className="truncate">Open Joined FB Groups</span>
                        <ExternalLink className="w-3 h-3 opacity-80 shrink-0" />
                      </button>
                    </div>

                    {/* Saved Custom Facebook Groups / Page Links */}
                    <div className="p-2.5 rounded-xl bg-white/90 border border-blue-200/80 space-y-2">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[10px] font-extrabold uppercase tracking-wide text-blue-950">
                          My Saved FB Groups ({savedGroups.length})
                        </span>
                        <button
                          type="button"
                          onClick={() => setShowAddGroup((v) => !v)}
                          className="inline-flex items-center gap-1 text-[10px] font-extrabold text-blue-700 hover:text-blue-900 cursor-pointer"
                        >
                          <Plus className="w-3 h-3" />
                          <span>{showAddGroup ? 'Cancel' : 'Add FB Group Link'}</span>
                        </button>
                      </div>

                      {showAddGroup && (
                        <form onSubmit={handleAddFbGroup} className="space-y-1.5 pt-1">
                          <input
                            type="text"
                            value={newGroupName}
                            onChange={(e) => setNewGroupName(e.target.value)}
                            placeholder="Group Name (e.g. Faisalabad Property Dealers)"
                            className="w-full rounded-lg border border-blue-200 px-2.5 py-1.5 text-[11px] text-slate-900 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                          />
                          <div className="flex gap-1.5">
                            <input
                              type="url"
                              required
                              value={newGroupUrl}
                              onChange={(e) => setNewGroupUrl(e.target.value)}
                              placeholder="https://www.facebook.com/groups/..."
                              className="flex-1 rounded-lg border border-blue-200 px-2.5 py-1.5 text-[11px] text-slate-900 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                            />
                            <button
                              type="submit"
                              className="px-3 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-[11px] font-bold cursor-pointer shrink-0"
                            >
                              Save
                            </button>
                          </div>
                        </form>
                      )}

                      {savedGroups.length > 0 ? (
                        <div className="flex flex-wrap gap-1.5">
                          {savedGroups.map((grp) => (
                            <div
                              key={grp.id}
                              className="inline-flex items-center rounded-lg bg-blue-50 border border-blue-200 overflow-hidden"
                            >
                              <button
                                type="button"
                                onClick={() => handleOpenSavedGroup(grp)}
                                className="px-2 py-1 text-[11px] font-bold text-blue-900 hover:bg-blue-100 inline-flex items-center gap-1 cursor-pointer"
                                title={`Copy caption & open ${grp.url}`}
                              >
                                <Facebook className="w-3 h-3 text-blue-600" />
                                <span className="max-w-[140px] truncate">{grp.name}</span>
                              </button>
                              <button
                                type="button"
                                onClick={() => handleRemoveFbGroup(grp.id)}
                                aria-label={`Remove ${grp.name}`}
                                className="px-1.5 py-1 text-slate-400 hover:text-red-600 hover:bg-red-50 cursor-pointer"
                              >
                                <Trash2 className="w-3 h-3" />
                              </button>
                            </div>
                          ))}
                        </div>
                      ) : (
                        !showAddGroup && (
                          <p className="text-[10px] text-slate-500 leading-snug">
                            Save your Facebook Group links here once — clicking any saved group copies this listing caption &amp; opens the group to paste.
                          </p>
                        )
                      )}
                    </div>

                    <div className="grid grid-cols-3 gap-1.5">
                      <a
                        href={facebookSharerHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => handleTrackShare('facebook-sharer')}
                        className="flex items-center justify-center gap-1 py-2 px-2 rounded-xl bg-white hover:bg-blue-50 border border-blue-200 text-blue-900 font-bold text-[10px] transition cursor-pointer"
                        title="Share link to your personal Facebook Feed"
                      >
                        <Facebook className="w-3 h-3 text-blue-600 shrink-0" />
                        <span className="truncate">FB Feed (Web)</span>
                      </a>

                      <button
                        type="button"
                        onClick={handleCopyCaption}
                        className="flex items-center justify-center gap-1 py-2 px-2 rounded-xl bg-white hover:bg-blue-50 border border-blue-200 text-blue-950 font-bold text-[10px] transition cursor-pointer"
                      >
                        {copiedCaption ? <Check className="w-3 h-3 text-emerald-600 shrink-0" /> : <Copy className="w-3 h-3 text-blue-600 shrink-0" />}
                        <span className="truncate">{copiedCaption ? 'Caption Copied!' : 'Copy Caption'}</span>
                      </button>

                      <a
                        href={whatsappShareHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => handleTrackShare('whatsapp-share')}
                        className="flex items-center justify-center gap-1 py-2 px-2 rounded-xl bg-[#25D366] hover:bg-[#20BD5A] text-white font-bold text-[10px] transition cursor-pointer"
                      >
                        <MessageCircle className="w-3 h-3 shrink-0" />
                        <span className="truncate">WhatsApp</span>
                      </a>
                    </div>
                  </div>

                  {/* A4 Flyer & Multi-Page PDF Suite */}
                  <div className="space-y-2">
                    <div className="text-[11px] font-black uppercase tracking-wider text-slate-500 px-0.5">
                      Official Branded A4 Flyer &amp; Brochure ({totalPages} {totalPages === 1 ? 'Page' : 'Pages'})
                    </div>

                    <button
                      type="button"
                      onClick={() => setShowPreview(true)}
                      className="w-full flex items-center justify-between p-3.5 rounded-2xl bg-emeraldDeep-900 hover:bg-emeraldDeep-950 text-white transition shadow-sm cursor-pointer"
                    >
                      <div className="flex items-center gap-3 text-left">
                        <div className="w-9 h-9 rounded-xl bg-white/10 text-brassGold-300 flex items-center justify-center shrink-0">
                          <Eye className="w-4 h-4" />
                        </div>
                        <div>
                          <div className="font-extrabold text-xs sm:text-sm">Preview A4 Brochure</div>
                          <div className="text-[11px] text-emerald-100/80">
                            Inspect branded flyer &amp; gallery pages before posting
                          </div>
                        </div>
                      </div>
                      <ChevronRight className="w-4 h-4 text-brassGold-300" />
                    </button>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      <button
                        type="button"
                        disabled={Boolean(isGenerating)}
                        onClick={handleShareFlyerImage}
                        className="flex items-center gap-2.5 p-3 rounded-2xl bg-amber-50 hover:bg-amber-100 border border-amber-200 text-left transition cursor-pointer disabled:opacity-60"
                      >
                        <div className="w-8 h-8 rounded-xl bg-amber-500 text-white flex items-center justify-center shrink-0">
                          {isGenerating === 'share-img' ? <Loader2 className="w-4 h-4 animate-spin" /> : <FileImage className="w-4 h-4" />}
                        </div>
                        <div className="min-w-0">
                          <div className="font-extrabold text-xs text-slate-900">Share A4 Flyer Image</div>
                          <div className="text-[10px] text-slate-600 truncate">PNG ready for Facebook/WhatsApp</div>
                        </div>
                      </button>

                      <button
                        type="button"
                        disabled={Boolean(isGenerating)}
                        onClick={handleSaveFlyerImage}
                        className="flex items-center gap-2.5 p-3 rounded-2xl bg-stoneCream-50 hover:bg-stoneCream-100 border border-stoneCream-200 text-left transition cursor-pointer disabled:opacity-60"
                      >
                        <div className="w-8 h-8 rounded-xl bg-emeraldDeep-800 text-brassGold-300 flex items-center justify-center shrink-0">
                          {isGenerating === 'save-img' ? <Loader2 className="w-4 h-4 animate-spin" /> : <Download className="w-4 h-4" />}
                        </div>
                        <div className="min-w-0">
                          <div className="font-extrabold text-xs text-slate-900">Save A4 Flyer PNG</div>
                          <div className="text-[10px] text-slate-600 truncate">Download high-res flyer</div>
                        </div>
                      </button>

                      <button
                        type="button"
                        disabled={Boolean(isGenerating)}
                        onClick={handleSharePdf}
                        className="flex items-center gap-2.5 p-3 rounded-2xl bg-stoneCream-50 hover:bg-stoneCream-100 border border-stoneCream-200 text-left transition cursor-pointer disabled:opacity-60"
                      >
                        <div className="w-8 h-8 rounded-xl bg-emerald-600 text-white flex items-center justify-center shrink-0">
                          {isGenerating === 'share-pdf' ? <Loader2 className="w-4 h-4 animate-spin" /> : <FileText className="w-4 h-4" />}
                        </div>
                        <div className="min-w-0">
                          <div className="font-extrabold text-xs text-slate-900">Share PDF Brochure</div>
                          <div className="text-[10px] text-slate-600 truncate">{totalPages}-page client dossier</div>
                        </div>
                      </button>

                      <button
                        type="button"
                        disabled={Boolean(isGenerating)}
                        onClick={handleSavePdf}
                        className="flex items-center gap-2.5 p-3 rounded-2xl bg-stoneCream-50 hover:bg-stoneCream-100 border border-stoneCream-200 text-left transition cursor-pointer disabled:opacity-60"
                      >
                        <div className="w-8 h-8 rounded-xl bg-slate-800 text-white flex items-center justify-center shrink-0">
                          {isGenerating === 'save-pdf' ? <Loader2 className="w-4 h-4 animate-spin" /> : <Download className="w-4 h-4" />}
                        </div>
                        <div className="min-w-0">
                          <div className="font-extrabold text-xs text-slate-900">Download PDF</div>
                          <div className="text-[10px] text-slate-600 truncate">Save A4 PDF brochure</div>
                        </div>
                      </button>
                    </div>
                  </div>

                  {/* Direct Link & Native Share */}
                  <div className="pt-2 border-t border-stoneCream-200 grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={handleCopyLink}
                      className="flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl bg-stoneCream-100 hover:bg-stoneCream-200 text-emeraldDeep-950 font-bold text-xs transition cursor-pointer"
                    >
                      {copiedLink ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                      <span>{copiedLink ? 'Link Copied!' : 'Copy Property Link'}</span>
                    </button>

                    <button
                      type="button"
                      onClick={handleNativeShare}
                      className="flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl bg-stoneCream-100 hover:bg-stoneCream-200 text-emeraldDeep-950 font-bold text-xs transition cursor-pointer"
                    >
                      <Share2 className="w-3.5 h-3.5 text-brassGold-700" />
                      <span>More Device Apps</span>
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* Multi-Page A4 Brochure Visual Preview Modal */}
            {showPreview && (
              <div
                className="fixed inset-0 z-[12100] flex flex-col bg-slate-950/90 backdrop-blur-md animate-in fade-in duration-150"
                onClick={() => setShowPreview(false)}
              >
                <div
                  className="flex items-center justify-between gap-3 px-4 py-3 bg-slate-900 border-b border-slate-800 text-white"
                  onClick={(e) => e.stopPropagation()}
                >
                  <div className="flex items-center gap-2">
                    <span className="font-extrabold text-xs sm:text-sm text-brassGold-300">
                      A4 Brochure Preview
                    </span>
                    <span className="text-xs text-slate-400">
                      Page {previewPage + 1} of {totalPages}
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      disabled={previewPage === 0}
                      onClick={() => setPreviewPage((p) => Math.max(0, p - 1))}
                      className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 disabled:opacity-40 text-white cursor-pointer"
                      aria-label="Previous brochure page"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      disabled={previewPage >= totalPages - 1}
                      onClick={() => setPreviewPage((p) => Math.min(totalPages - 1, p + 1))}
                      className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 disabled:opacity-40 text-white cursor-pointer"
                      aria-label="Next brochure page"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      disabled={Boolean(isGenerating)}
                      onClick={handleSaveFlyerImage}
                      className="px-3 py-1.5 rounded-lg bg-brassGold-500 text-slate-950 font-extrabold text-xs inline-flex items-center gap-1 cursor-pointer"
                    >
                      <Download className="w-3.5 h-3.5" />
                      <span className="hidden sm:inline">Save PNG</span>
                    </button>
                    <button
                      type="button"
                      disabled={Boolean(isGenerating)}
                      onClick={handleSavePdf}
                      className="px-3 py-1.5 rounded-lg bg-emerald-600 text-white font-extrabold text-xs inline-flex items-center gap-1 cursor-pointer"
                    >
                      <FileText className="w-3.5 h-3.5" />
                      <span className="hidden sm:inline">Save PDF</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setShowPreview(false)}
                      className="p-2 rounded-lg bg-slate-800 hover:bg-red-900/60 text-slate-300 hover:text-white cursor-pointer"
                      aria-label="Close preview"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                <div
                  className="flex-1 overflow-auto p-4 sm:p-8 flex justify-center items-start"
                  onClick={(e) => e.stopPropagation()}
                >
                  <div className="shadow-2xl rounded-lg overflow-hidden bg-white origin-top scale-[0.42] sm:scale-[0.72] md:scale-[0.85] lg:scale-100 transition-transform">
                    {previewPage === 0 ? (
                      <PropertyA4Flyer property={property} settings={settings} />
                    ) : (
                      <PropertyA4GalleryPage
                        property={property}
                        images={galleryPages[previewPage - 1] || []}
                        pageNumber={previewPage + 1}
                        totalPages={totalPages}
                        settings={settings}
                      />
                    )}
                  </div>
                </div>
              </div>
            )}

            {/* Offscreen A4 Templates for html2canvas / jsPDF Capture */}
            <div aria-hidden="true" className="fixed -left-[9999px] top-0 pointer-events-none">
              <PropertyA4Flyer ref={page1Ref} property={property} settings={settings} />
              {galleryPages.map((chunk, idx) => (
                <PropertyA4GalleryPage
                  key={idx}
                  ref={(el) => {
                    galleryRefs.current[idx] = el;
                  }}
                  property={property}
                  images={chunk}
                  pageNumber={idx + 2}
                  totalPages={totalPages}
                  settings={settings}
                />
              ))}
            </div>
          </>,
          document.body
        )
      : null;

  const openModal = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();

    // Match citisproperty.com 1:1 on mobile cards: launch native OS share sheet immediately
    // (exposes Android/iOS Facebook Groups, Pages, Feed & WhatsApp Groups directly).
    const isMobileTouch =
      typeof navigator !== 'undefined' &&
      typeof navigator.share === 'function' &&
      /Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent);

    if (variant === 'card' && isMobileTouch) {
      try {
        await navigator.share({
          title: `${property.title} | ${settings?.site_name || BUSINESS_IDENTITY.shortName}`,
          text: facebookCaption,
          url: liveOriginUrl,
        });
        handleTrackShare('card-mobile-native');
        return;
      } catch (err: any) {
        if (err?.name === 'AbortError') return;
      }
    }

    setStatusMessage(null);
    setFbPageNotice(false);
    setIsOpen(true);
  };

  if (variant === 'icon') {
    return (
      <>
        <button
          type="button"
          onClick={openModal}
          title="Share & Post to Facebook"
          aria-label={`Share ${property.title} to Facebook or download brochure`}
          className={cn(
            'p-1.5 rounded-lg text-blue-400 hover:text-blue-300 hover:bg-slate-800 transition-colors cursor-pointer',
            className
          )}
        >
          <Share2 className="w-4 h-4" />
        </button>
        {modalPortal}
      </>
    );
  }

  if (variant === 'card') {
    return (
      <>
        <button
          type="button"
          onClick={openModal}
          title="Share / Post to Facebook"
          aria-label={`Share ${property.title} or post on Facebook`}
          className={cn(
            'inline-flex items-center justify-center gap-1 py-2.5 px-2.5 rounded-xl bg-amber-50 hover:bg-amber-100 border border-amber-200/90 text-emeraldDeep-950 font-bold text-xs transition-colors min-h-[44px] cursor-pointer',
            className
          )}
        >
          <Share2 className="w-3.5 h-3.5 text-brassGold-700 shrink-0" />
          <span>Share</span>
        </button>
        {modalPortal}
      </>
    );
  }

  if (variant === 'button') {
    return (
      <>
        <button
          type="button"
          onClick={openModal}
          className={cn(
            'w-full py-3 px-4 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-extrabold text-xs flex items-center justify-center gap-2 shadow-sm transition-colors cursor-pointer',
            className
          )}
        >
          <Share2 className="w-4 h-4" />
          <span>Share / Post on Facebook &amp; Brochure</span>
        </button>
        {modalPortal}
      </>
    );
  }

  return (
    <>
      <button
        type="button"
        onClick={openModal}
        className={cn(
          'inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-stoneCream-100 hover:bg-stoneCream-200 text-emeraldDeep-900 font-bold text-xs transition-colors cursor-pointer',
          className
        )}
      >
        <Share2 className="w-3.5 h-3.5 text-brassGold-700" />
        <span>Share / Post FB</span>
      </button>
      {modalPortal}
    </>
  );
}
