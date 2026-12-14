'use client';

import React, { useState, useEffect } from 'react';
import { usePathname } from 'next/navigation';
import Script from 'next/script';
import Header from './Header';
import Footer from './Footer';
import MobileBottomNav from './MobileBottomNav';
import WhatsAppFloatingButton from './WhatsAppFloatingButton';
import WhatsAppWelcomePopup from './WhatsAppWelcomePopup';
import ScrollToTop from './ScrollToTop';
import { getSiteSettings, DB_EVENTS, invalidateCatalogMemoryCache, subscribeToLiveCatalogUpdates } from '@/lib/db';
import { BUSINESS_IDENTITY } from '@/lib/constants';
import { SiteSettings } from '@/lib/types';

export default function LayoutShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isAdmin = pathname?.startsWith('/admin');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [settings, setSettings] = useState<SiteSettings | null>(null);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    let mounted = true;
    const loadSettings = async () => {
      const s = await getSiteSettings();
      if (mounted) {
        setSettings((prev) => (JSON.stringify(prev) === JSON.stringify(s) ? prev : s));
      }
    };
    loadSettings();

    const handleSettingsUpdate = () => loadSettings();
    window.addEventListener(DB_EVENTS.SETTINGS_UPDATED, handleSettingsUpdate);

    let channel: BroadcastChannel | null = null;
    if ('BroadcastChannel' in window) {
      try {
        channel = new BroadcastChannel('pb_catalog_sync');
        channel.onmessage = (e) => {
          const evName = e.data?.eventName;
          if (typeof evName === 'string') {
            invalidateCatalogMemoryCache();
            window.dispatchEvent(new Event(evName));
          }
        };
      } catch {}
    }

    const unsubscribeRealtime = !isAdmin ? subscribeToLiveCatalogUpdates(() => {}) : () => {};

    return () => {
      mounted = false;
      window.removeEventListener(DB_EVENTS.SETTINGS_UPDATED, handleSettingsUpdate);
      channel?.close();
      unsubscribeRealtime();
    };
  }, [isAdmin]);

  const rawGaId =
    settings?.ga_measurement_id?.trim() ||
    process.env.NEXT_PUBLIC_GA_ID ||
    BUSINESS_IDENTITY.gaMeasurementId;
  const gaId = /^(G|AW|UA|GT)-[A-Z0-9-]+$/i.test(rawGaId) ? rawGaId : '';

  useEffect(() => {
    if (isAdmin || !gaId || typeof window === 'undefined') return;
    const w = window as unknown as { gtag?: (...args: unknown[]) => void };
    if (typeof w.gtag === 'function') {
      w.gtag('config', gaId, { page_path: pathname });
    }
  }, [pathname, gaId, isAdmin]);

  if (isAdmin) {
    return (
      <>
        <ScrollToTop />
        <main className="min-h-screen bg-slate-950">{children}</main>
      </>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-stoneCream-50 text-emeraldDeep-950 overflow-x-hidden w-full max-w-full">
      {gaId && (
        <>
          <Script
            src={`https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(gaId)}`}
            strategy="afterInteractive"
          />
          <Script id="ga4-init" strategy="afterInteractive">
            {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config',${JSON.stringify(gaId)});`}
          </Script>
        </>
      )}
      <ScrollToTop />
      <Header
        settings={settings}
        mobileMenuOpen={mobileMenuOpen}
        onMobileMenuToggle={setMobileMenuOpen}
      />
      <main className="flex-1 pb-24 md:pb-16 overflow-x-hidden w-full max-w-full">
        {children}
      </main>
      <Footer settings={settings} />
      <WhatsAppFloatingButton settings={settings} hidden={mobileMenuOpen} />
      <WhatsAppWelcomePopup settings={settings} />
      <MobileBottomNav settings={settings} hidden={mobileMenuOpen} />
    </div>
  );
}
