'use client';

import React, { useCallback, useEffect, useState } from 'react';
import { X, MessageCircle, ShieldCheck, Send, CheckCircle2, PhoneCall } from 'lucide-react';
import { SiteSettings } from '@/lib/types';
import { BUSINESS_IDENTITY } from '@/lib/constants';
import { buildWhatsAppHref } from '@/lib/utils';
import { submitInquiry } from '@/lib/db';
import { trackEvent } from '@/lib/analytics';

const POPUP_STORAGE_KEY = 'pb_whatsapp_popup_seen_date';
const POPUP_DELAY_MS = 20_000;

export function getLocalCalendarDateKey(date: Date = new Date()): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export default function WhatsAppWelcomePopup({
  settings,
  delayMs = POPUP_DELAY_MS,
}: {
  settings: SiteSettings | null;
  delayMs?: number;
}) {
  const [isOpen, setIsOpen] = useState(false);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [interest, setInterest] = useState('5 Marla / 10 Marla Plot');
  const [details, setDetails] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const markSeenToday = useCallback(() => {
    try {
      localStorage.setItem(POPUP_STORAGE_KEY, getLocalCalendarDateKey());
    } catch {}
  }, []);

  const handleDismiss = useCallback(() => {
    markSeenToday();
    setIsOpen(false);
  }, [markSeenToday]);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    try {
      const seenDate = localStorage.getItem(POPUP_STORAGE_KEY);
      if (seenDate === getLocalCalendarDateKey()) {
        return;
      }
    } catch {}

    const timer = window.setTimeout(() => {
      try {
        const seenNow = localStorage.getItem(POPUP_STORAGE_KEY);
        if (seenNow === getLocalCalendarDateKey()) return;
      } catch {}
      setIsOpen(true);
    }, delayMs);

    return () => window.clearTimeout(timer);
  }, [delayMs]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        handleDismiss();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, handleDismiss]);

  const whatsappNumber = settings?.whatsapp || BUSINESS_IDENTITY.whatsappNumber;
  const phoneDisplay = settings?.phones || BUSINESS_IDENTITY.phoneDisplay;

  const directGreeting =
    'Assalam-o-Alaikum Asif Sadiq (Property Bank), I came from your website CitiHousingBusiness.com and would like verified plot/house details & live Citi Housing Faisalabad rates.';
  const directWaHref = buildWhatsAppHref(directGreeting, whatsappNumber);

  const handleDirectWhatsApp = () => {
    markSeenToday();
    trackEvent('whatsapp', { id: 'welcome-popup-direct', title: '20s Welcome Popup Direct WhatsApp' });
    setIsOpen(false);
  };

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) {
      setErrorMsg('Please enter your name and WhatsApp/phone number.');
      return;
    }

    setSubmitting(true);
    setErrorMsg('');

    const fullGreeting = [
      'Assalam-o-Alaikum Asif Sadiq (Property Bank), I came from your website CitiHousingBusiness.com.',
      `Name: ${name.trim()}`,
      `Phone: ${phone.trim()}`,
      `Interested in: ${interest}`,
      `Details: ${details.trim() || 'Please share available options & live rates.'}`,
    ].join('\n');

    const waHref = buildWhatsAppHref(fullGreeting, whatsappNumber);

    // Pre-open blank window synchronously inside user gesture so popup blockers don't block WhatsApp redirect
    let waWindow: Window | null = null;
    try {
      waWindow = window.open('about:blank', '_blank');
    } catch {}

    try {
      await submitInquiry({
        name: name.trim(),
        phone: phone.trim(),
        type: 'Requirement Form',
        preferred_size: interest,
        message: `[20s WHATSAPP POPUP] Looking for: ${interest}. ${details.trim() || 'Connected via website WhatsApp popup.'}`,
      });
    } catch {
      // Even if DB insert fails transiently, still proceed to WhatsApp redirect
    }

    markSeenToday();
    trackEvent('whatsapp', { id: 'welcome-popup-form', title: `Popup Lead: ${interest}` });

    if (waWindow) {
      try {
        waWindow.opener = null;
        waWindow.location.href = waHref;
      } catch {
        window.location.assign(waHref);
      }
    } else {
      window.location.assign(waHref);
    }

    setSubmitting(false);
    setIsOpen(false);
  };

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="wa-popup-title"
      className="fixed inset-0 z-[60] flex items-end sm:items-center justify-center p-2.5 sm:p-4 bg-emeraldDeep-950/70 backdrop-blur-sm"
      onClick={(e) => {
        if (e.target === e.currentTarget) handleDismiss();
      }}
    >
      <div className="relative w-full max-w-md bg-white rounded-3xl overflow-hidden shadow-2xl border border-brassGold-400/50 max-h-[92vh] overflow-y-auto">
        {/* Branded Header */}
        <div className="bg-gradient-to-br from-emeraldDeep-950 via-emeraldDeep-900 to-emeraldDeep-800 text-white px-4 py-4 sm:px-6 sm:py-5 relative">
          <button
            type="button"
            onClick={handleDismiss}
            aria-label="Close popup"
            className="absolute top-3 right-3 w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors"
          >
            <X className="w-4 h-4" />
          </button>

          <div className="flex items-center gap-3 pr-9">
            <div className="w-12 h-12 rounded-2xl bg-white/95 p-1.5 flex-shrink-0 shadow-md">
              <img
                src="/logo.webp"
                alt="Property Bank Real Estate Faisalabad"
                width={48}
                height={48}
                className="w-full h-full object-contain"
              />
            </div>
            <div className="min-w-0">
              <div className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-[#25D366]/20 border border-[#25D366]/40 text-[#6ee7a0] text-[10px] font-extrabold uppercase tracking-wide mb-1">
                <span className="w-1.5 h-1.5 rounded-full bg-[#25D366] animate-pulse" />
                <span>WhatsApp Desk Online 24/7</span>
              </div>
              <h2 id="wa-popup-title" className="font-serif text-base sm:text-lg font-bold leading-snug text-white">
                Connect with Asif Sadiq on WhatsApp
              </h2>
              <p className="text-[11px] text-brassGold-300 font-semibold truncate">
                Property Bank Real Estate • Citi Housing Specialist
              </p>
            </div>
          </div>
        </div>

        {/* Body */}
        <div className="p-4 sm:p-6 space-y-4">
          <div className="flex items-start gap-2.5 p-3 rounded-2xl bg-stoneCream-50 border border-stoneCream-200 text-xs text-emeraldDeep-950">
            <ShieldCheck className="w-4 h-4 text-brassGold-600 flex-shrink-0 mt-0.5" />
            <p className="leading-relaxed">
              Get live <strong>Citi Housing Faisalabad</strong> plot rates, Samundri &amp; Sargodha Rd allotment checks, and same-day site visits directly from <strong>{phoneDisplay}</strong>.
            </p>
          </div>

          {/* 1-Tap Instant WhatsApp / WhatsApp Business Redirect */}
          <a
            href={directWaHref}
            target="_blank"
            rel="noopener noreferrer"
            onClick={handleDirectWhatsApp}
            className="w-full min-h-[48px] inline-flex items-center justify-center gap-2 px-4 py-3 rounded-2xl bg-[#25D366] hover:bg-[#1fb858] text-white font-extrabold text-xs sm:text-sm shadow-md transition-transform active:scale-[0.99]"
          >
            <MessageCircle className="w-5 h-5 fill-white" />
            <span>WhatsApp Now (Instant Greeting)</span>
          </a>

          <div className="relative flex items-center justify-center">
            <div className="border-t border-stoneCream-200 w-full" />
            <span className="bg-white px-3 text-[10px] font-bold uppercase tracking-wider text-slate-400 whitespace-nowrap">
              Or send your requirement details
            </span>
            <div className="border-t border-stoneCream-200 w-full" />
          </div>

          {/* Branded Quick-Details Form */}
          <form onSubmit={handleFormSubmit} className="space-y-2.5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <input
                id="popup-wa-name"
                name="popupName"
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your Name *"
                aria-label="Your Name"
                className="w-full min-h-[42px] rounded-xl bg-stoneCream-50 border border-stoneCream-200 px-3 py-2 text-xs text-emeraldDeep-950 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-brassGold-500"
              />
              <input
                id="popup-wa-phone"
                name="popupPhone"
                type="tel"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="WhatsApp / Phone (03xx...) *"
                aria-label="WhatsApp or Phone Number"
                className="w-full min-h-[42px] rounded-xl bg-stoneCream-50 border border-stoneCream-200 px-3 py-2 text-xs text-emeraldDeep-950 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-brassGold-500"
              />
            </div>

            <select
              id="popup-wa-interest"
              name="popupInterest"
              value={interest}
              onChange={(e) => setInterest(e.target.value)}
              aria-label="What are you looking for"
              className="w-full min-h-[42px] rounded-xl bg-stoneCream-50 border border-stoneCream-200 px-3 py-2 text-xs font-semibold text-emeraldDeep-950 focus:outline-none focus:ring-2 focus:ring-brassGold-500"
            >
              <option value="5 Marla / 10 Marla Plot">Plot in Citi Housing (5M / 7M / 10M / 1K)</option>
              <option value="House / Designer Villa">House / Designer Villa</option>
              <option value="File Check & Transfer">File Verification &amp; Allotment Check</option>
              <option value="Commercial Plot / Shop">Commercial Plot / Shop</option>
              <option value="House or Flat for Rent">House / Apartment for Rent</option>
            </select>

            <input
              id="popup-wa-details"
              name="popupDetails"
              type="text"
              value={details}
              onChange={(e) => setDetails(e.target.value)}
              placeholder="Preferred block or budget (e.g. Glow Park, under 55 Lac)"
              aria-label="Preferred block or budget"
              className="w-full min-h-[42px] rounded-xl bg-stoneCream-50 border border-stoneCream-200 px-3 py-2 text-xs text-emeraldDeep-950 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-brassGold-500"
            />

            {errorMsg && <p className="text-[11px] text-red-600 font-semibold">{errorMsg}</p>}

            <button
              type="submit"
              disabled={submitting}
              className="w-full min-h-[44px] inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-brassGold-500 to-brassGold-400 hover:from-brassGold-400 hover:to-brassGold-300 text-emeraldDeep-950 font-extrabold text-xs shadow-sm transition-colors disabled:opacity-60"
            >
              <Send className="w-3.5 h-3.5" />
              <span>{submitting ? 'Connecting to WhatsApp...' : 'Send Details & WhatsApp Asif'}</span>
            </button>
          </form>

          <div className="flex items-center justify-between pt-1 text-[11px]">
            <a
              href={`tel:${phoneDisplay.replace(/[^0-9+]/g, '') || BUSINESS_IDENTITY.phoneTel}`}
              onClick={() => trackEvent('call', { id: 'welcome-popup-call', title: 'Popup Call Click' })}
              className="inline-flex items-center gap-1 font-bold text-emeraldDeep-800 hover:text-brassGold-700"
            >
              <PhoneCall className="w-3.5 h-3.5" />
              <span>Call {phoneDisplay}</span>
            </a>
            <button
              type="button"
              onClick={handleDismiss}
              className="font-semibold text-slate-500 hover:text-emeraldDeep-900 py-1 px-2"
            >
              Maybe Later
            </button>
          </div>

          <div className="flex items-center justify-center gap-1.5 text-[10px] text-slate-400 pt-0.5">
            <CheckCircle2 className="w-3 h-3 text-emerald-600" />
            <span>Opens WhatsApp or WhatsApp Business automatically • Est. 2017</span>
          </div>
        </div>
      </div>
    </div>
  );
}
