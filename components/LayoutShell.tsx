'use client';

import React, { useState, useEffect } from 'react';
import { usePathname } from 'next/navigation';
import Script from 'next/script';
import Header from './Header';
import Footer from './Footer';
import MobileBottomNav from './MobileBottomNav';
import WhatsAppFloatingButton from './WhatsAppFloatingButton';
import ScrollToTop from './ScrollToTop';
import { getSiteSettings, subscribeToLiveCatalogUpdates, DB_EVENTS } from '@/lib/db';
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
      if (mounted) setSettings(s);
    };
    loadSettings();

    const handleSettingsUpdate = () => loadSettings();
    window.addEventListener(DB_EVENTS.SETTINGS_UPDATED, handleSettingsUpdate);

    // Real-time live cross-account sync across all public pages
    const unsubscribe = subscribeToLiveCatalogUpdates(() => {});

    return () => {
      mounted = false;
      window.removeEventListener(DB_EVENTS.SETTINGS_UPDATED, handleSettingsUpdate);
      unsubscribe();
    };
  }, []);

  const gaId = settings?.ga_measurement_id || process.env.NEXT_PUBLIC_GA_ID || '';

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
            src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`}
            strategy="afterInteractive"
          />
          <Script id="ga4-init" strategy="afterInteractive">
            {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${gaId}');`}
          </Script>
        </>
      )}
      <ScrollToTop />
      <Header
        settings={settings}
        mobileMenuOpen={mobileMenuOpen}
        onMobileMenuToggle={setMobileMenuOpen}
      />
      <main className="flex-1 pb-24 md:pb-0 overflow-x-hidden w-full max-w-full">
        {children}
      </main>
      <Footer settings={settings} />
      <WhatsAppFloatingButton settings={settings} hidden={mobileMenuOpen} />
      <MobileBottomNav settings={settings} hidden={mobileMenuOpen} />
    </div>
  );
}
