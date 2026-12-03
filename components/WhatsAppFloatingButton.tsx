'use client';

import React from 'react';
import { MessageCircle } from 'lucide-react';
import { SiteSettings } from '@/lib/types';
import { buildWhatsAppHref } from '@/lib/utils';
import { trackEvent } from '@/lib/analytics';

export default function WhatsAppFloatingButton({
  settings,
  hidden = false,
}: {
  settings: SiteSettings | null;
  hidden?: boolean;
}) {
  if (hidden) return null;

  const waHref = buildWhatsAppHref(
    'Assalam-o-Alaikum Property Bank (Asif Sadiq), I am visiting CitiHousingBusiness.com and want live plot rates.',
    settings?.whatsapp
  );

  return (
    <a
      href={waHref}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Property Bank on WhatsApp 0302 8658450"
      onClick={() => trackEvent('whatsapp', { id: 'floating-btn', title: 'Global Floating WhatsApp' })}
      className="fixed bottom-20 right-3.5 md:bottom-6 md:right-6 z-30 inline-flex items-center gap-2 bg-[#25D366] hover:bg-[#1fb858] text-white px-3.5 py-2.5 sm:px-4 sm:py-3 rounded-full shadow-xl border border-white/30 transition-transform hover:scale-105 active:scale-95"
    >
      <MessageCircle className="w-5 h-5 fill-white" />
      <span className="hidden sm:inline text-xs font-extrabold tracking-wide">
        WhatsApp 0302 8658450
      </span>
    </a>
  );
}
