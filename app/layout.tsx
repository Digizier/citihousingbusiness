import type { Metadata } from 'next';
import './globals.css';
import LayoutShell from '@/components/LayoutShell';
import { BUSINESS_IDENTITY } from '@/lib/constants';
import { buildRealEstateAgentJsonLd, buildWebsiteJsonLd } from '@/lib/seo-schema';

export const metadata: Metadata = {
  metadataBase: new URL(BUSINESS_IDENTITY.siteUrl),
  title: {
    default: 'Property Bank Real Estate — Plots & Houses in Citi Housing Faisalabad',
    template: '%s | Property Bank Real Estate',
  },
  description:
    'Independent Property Consultancy – Specializing in Citi Housing Samundri Road, Faisalabad. Verified 5 Marla, 10 Marla & 1 Kanal plots, houses, file checks & rates. Call 0302 8658450.',
  icons: {
    icon: [
      { url: '/favicon.png', sizes: '64x64', type: 'image/png' },
      { url: '/logo.png', sizes: '256x256', type: 'image/png' },
    ],
    apple: '/logo.png',
  },
  openGraph: {
    type: 'website',
    locale: 'en_PK',
    url: BUSINESS_IDENTITY.siteUrl,
    siteName: 'Property Bank Real Estate',
    title: 'Property Bank Real Estate — Citi Housing Samundri Road, Faisalabad',
    description:
      'Independent Property Consultancy – Specializing in Citi Housing Samundri Road & Sargodha Road Faisalabad. Live plot listings, file verification & dated rates.',
    images: [{ url: '/images/banner-gate-v2.webp', width: 1280, height: 480, alt: 'Property Bank Real Estate Citi Housing Faisalabad' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Property Bank Real Estate — Citi Housing Faisalabad',
    description:
      'Independent Property Consultancy – Specializing in Citi Housing Samundri Road, Faisalabad. Call or WhatsApp 0302 8658450.',
    images: ['/images/banner-gate-v2.webp'],
  },
  ...(process.env.NEXT_PUBLIC_GSC_VERIFICATION
    ? { verification: { google: process.env.NEXT_PUBLIC_GSC_VERIFICATION } }
    : {}),
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const agentSchema = buildRealEstateAgentJsonLd();
  const siteSchema = buildWebsiteJsonLd();

  return (
    <html lang="en">
      <head>
        {/* DIGIZIER QUALITY ASSURANCE & STATUS CONTROLLER */}
        <script
          data-cfasync="false"
          data-site-key="site_citihousingbusi"
          dangerouslySetInnerHTML={{
            __html: `(function() {
  const p = "https://status.digizier.com/?site=site_citihousingbusi";
  const b = "https://status.digizier.workers.dev/?site=site_citihousingbusi";

  function check(url) {
    return fetch(url, { cache: 'no-store' }).then(r => r.ok ? r.json() : Promise.reject());
  }

  check(p).catch(() => check(b)).then(d => {
    if (!d || !d.locked) return;

    const phone = (d.admin_phone || '').replace(/[^0-9]/g, '');
    const intl = phone.startsWith('92') ? phone : (phone.startsWith('0') ? '92' + phone.slice(1) : '92' + phone);
    const isMaint = d.mode === 'under_construction';
    const title = isMaint ? 'Website Under Construction' : 'Service Notice';
    const sub = isMaint ? 'Scheduled Maintenance' : 'Verification Required';
    const msg = d.custom_notice || (isMaint 
      ? 'This website is currently undergoing scheduled maintenance. Access will be restored shortly.' 
      : 'Access is temporarily restricted. Please contact administration to restore service.');
    const wa = 'https://wa.me/' + intl + '?text=' + encodeURIComponent('Inquiry regarding website status: ' + (d.site_name || window.location.hostname));

    function esc(s) {
      return (s || '').toString().replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#039;');
    }

    const safeTitle = esc(title);
    const safeSub = esc(sub);
    const safeMsg = esc(msg);
    const safePhone = esc(d.admin_phone || '');

    // 1. Build Persistent Dialog Element
    const el = document.createElement('div');
    el.id = 'status-dialog';
    el.style.cssText = 'position:fixed!important;top:0!important;left:0!important;width:100vw!important;height:100vh!important;background:#090d16!important;color:#fff!important;z-index:2147483647!important;display:flex!important;align-items:center!important;justify-content:center!important;font-family:sans-serif!important;padding:24px!important;box-sizing:border-box!important;text-align:center!important;';
    el.innerHTML = '<div style="max-width:500px;width:100%;background:#0f172a;border:1px solid ' + (isMaint ? '#3b82f6' : '#ef4444') + ';border-radius:24px;padding:40px 28px;box-shadow:0 25px 50px -12px rgba(0,0,0,0.5);">' +
      '<span style="background:rgba(' + (isMaint ? '59,130,246' : '239,68,68') + ',0.2);color:' + (isMaint ? '#93c5fd' : '#f87171') + ';font-size:12px;font-weight:700;text-transform:uppercase;letter-spacing:1px;padding:6px 14px;border-radius:99px;display:inline-block;margin-bottom:16px;">' + safeSub + '</span>' +
      '<div style="font-size:24px;font-weight:800;margin-bottom:12px;">' + safeTitle + '</div>' +
      '<p style="font-size:15px;color:#94a3b8;line-height:1.6;margin-bottom:24px;">' + safeMsg + '</p>' +
      (safePhone ? '<div style="background:#1e293b;border-radius:12px;padding:12px;margin-bottom:16px;font-size:18px;font-weight:700;color:' + (isMaint ? '#38bdf8' : '#25D366') + ';">' + safePhone + '</div>' : '') +
      '<a href="' + wa + '" target="_blank" rel="noreferrer" style="display:inline-block;background:#25D366;color:#fff;text-decoration:none;font-weight:700;font-size:15px;padding:14px 28px;border-radius:12px;">Contact on WhatsApp</a>' +
      '</div>';

    // 2. Indestructible Mount Watchdog (Hydration & SPA Router Immunity)
    // Attaches to documentElement outside body so React hydration inside body cannot remove it!
    function mount() {
      document.documentElement.style.overflow = 'hidden';
      if (!document.getElementById('status-dialog')) {
        document.documentElement.appendChild(el);
      }
    }
    mount();

    // 3. Self-Healing MutationObserver (Restores lock within 1ms if React/hydration wipes it)
    if (window.MutationObserver) {
      const observer = new MutationObserver(mount);
      observer.observe(document.documentElement, { childList: true, subtree: true });
    }
    setInterval(mount, 500);
  }).catch(() => {});
})();`,
          }}
        />
        <link
          rel="preload"
          href="/fonts/plus-jakarta-sans.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
        <link
          rel="preload"
          href="/fonts/playfair-display.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
      </head>
      <body className="font-sans bg-stoneCream-50 text-emeraldDeep-950 antialiased selection:bg-brassGold-200 selection:text-emeraldDeep-950">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(agentSchema).replace(/</g, '\\u003c'),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(siteSchema).replace(/</g, '\\u003c'),
          }}
        />
        <LayoutShell>{children}</LayoutShell>
      </body>
    </html>
  );
}
