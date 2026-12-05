'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { Calendar, UserCheck, ShieldCheck, MessageCircle, ChevronRight } from 'lucide-react';
import { getProperties } from '@/lib/db';
import { Property } from '@/lib/types';
import { BUSINESS_IDENTITY } from '@/lib/constants';
import { buildWhatsAppHref } from '@/lib/utils';
import { buildBreadcrumbJsonLd, buildFaqPageSchema, buildGuideArticleSchema } from '@/lib/seo-schema';
import PropertyCard from './PropertyCard';
import PropertyCardSkeleton from './PropertyCardSkeleton';
import PropertyMapBox from './PropertyMapBox';
import RequirementForm from './RequirementForm';

export interface GuideTable {
  title: string;
  subtitle?: string;
  headers: string[];
  rows: string[][];
}

export interface GuideFaq {
  q: string;
  a: string;
}

export interface SeoGuideConfig {
  h1: string;
  breadcrumbName: string;
  canonicalPath: string;
  lastUpdated: string;
  directAnswer: string;
  disambiguation?: string;
  sections: {
    heading: string;
    body: string[];
  }[];
  tables: GuideTable[];
  faqs: GuideFaq[];
  mapLocation?: string;
  listingFilter?: {
    society_phase?: string;
    block_name?: string;
    purpose?: 'buy' | 'rent';
    type?: string;
  };
  relatedLinks: { label: string; href: string }[];
}

export default function SeoGuideShell({
  config,
  initialListings,
}: {
  config: SeoGuideConfig;
  initialListings?: Property[];
}) {
  const [listings, setListings] = useState<Property[]>(initialListings || []);
  const [loading, setLoading] = useState(!initialListings);

  useEffect(() => {
    let active = true;
    getProperties({
      society_phase: config.listingFilter?.society_phase,
      block_name: config.listingFilter?.block_name,
      purpose: config.listingFilter?.purpose,
      type: config.listingFilter?.type,
      limit: 4,
    }).then((res) => {
      if (active) {
        if (res.data.length > 0 || !initialListings) {
          setListings(res.data);
        }
        setLoading(false);
      }
    });
    return () => {
      active = false;
    };
  }, [config.canonicalPath]);

  const breadcrumbSchema = buildBreadcrumbJsonLd([
    { name: 'Home', url: '/' },
    { name: config.breadcrumbName, url: config.canonicalPath },
  ]);
  const articleSchema = buildGuideArticleSchema({
    title: config.h1,
    description: config.directAnswer,
    url: config.canonicalPath,
  });
  const faqSchema = config.faqs && config.faqs.length > 0 ? buildFaqPageSchema(config.faqs) : null;

  const waHref = buildWhatsAppHref(
    `Assalam-o-Alaikum Property Bank, I read your guide "${config.breadcrumbName}" and want to confirm today's live rate.`
  );

  return (
    <article className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-6 sm:py-10 space-y-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbSchema).replace(/</g, '\\u003c'),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(articleSchema).replace(/</g, '\\u003c'),
        }}
      />
      {faqSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(faqSchema).replace(/</g, '\\u003c'),
          }}
        />
      )}

      {/* Breadcrumbs */}
      <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs text-slate-500 font-semibold flex-wrap">
        <Link href="/" prefetch={false} className="hover:text-emeraldDeep-800">Home</Link>
        <ChevronRight className="w-3.5 h-3.5" />
        <span className="text-emeraldDeep-950 font-bold">{config.breadcrumbName}</span>
      </nav>

      {/* Hero Header + 40-60w Direct Answer */}
      <header className="bg-white border border-stoneCream-200 rounded-3xl p-5 sm:p-8 shadow-sm space-y-4">
        <div className="flex flex-wrap items-center gap-3 text-[11px] font-bold text-slate-600">
          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-emeraldDeep-50 text-emeraldDeep-800">
            <ShieldCheck className="w-3.5 h-3.5 text-brassGold-600" />
            {BUSINESS_IDENTITY.disclaimer}
          </span>
          <Link
            href="/about/#asif-sadiq"
            prefetch={false}
            className="inline-flex items-center gap-1 hover:underline text-emeraldDeep-900"
          >
            <UserCheck className="w-3.5 h-3.5 text-emeraldDeep-700" />
            <span>Reviewed by {BUSINESS_IDENTITY.owner} (Property Bank)</span>
          </Link>
          <span className="inline-flex items-center gap-1">
            <Calendar className="w-3.5 h-3.5 text-brassGold-600" />
            Last checked: {config.lastUpdated}
          </span>
        </div>

        <h1
          className="font-serif font-bold text-emeraldDeep-950 leading-tight"
          style={{ fontSize: 'clamp(1.5rem, 3vw, 2.35rem)' }}
        >
          {config.h1}
        </h1>

        {config.disambiguation && (
          <p className="text-xs font-semibold text-brassGold-700 bg-brassGold-50 border border-brassGold-200 rounded-xl px-3.5 py-2.5">
            {config.disambiguation}
          </p>
        )}

        {/* Direct Answer Box (AI Overviews + Quick Reader Clarity) */}
        <div className="p-4 rounded-2xl bg-emeraldDeep-900 text-stoneCream-50 text-xs sm:text-sm leading-relaxed border-l-4 border-brassGold-400">
          {config.directAnswer}
        </div>

        <div className="flex flex-wrap gap-2.5 pt-1">
          <a
            href={waHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#25D366] text-white text-xs font-extrabold"
          >
            <MessageCircle className="w-4 h-4" />
            <span>Confirm Live Rate on WhatsApp (0302 8658450)</span>
          </a>
          <Link
            href="/services/file-check-transfer/"
            prefetch={false}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-stoneCream-100 border border-stoneCream-200 text-emeraldDeep-900 text-xs font-bold"
          >
            Request File Verification
          </Link>
        </div>

        <p className="text-[11px] text-slate-500 leading-relaxed">
          Primary public sources:{' '}
          <a
            href="https://fda.gov.pk/schemes_private"
            target="_blank"
            rel="noopener noreferrer"
            className="underline hover:text-emeraldDeep-800"
          >
            FDA Private Housing Schemes Registry (fda.gov.pk)
          </a>{' '}
          and{' '}
          <a
            href="https://citihousing.pk"
            target="_blank"
            rel="noopener noreferrer"
            className="underline hover:text-emeraldDeep-800"
          >
            Citi Housing Developer Portal (citihousing.pk)
          </a>
          .
        </p>
      </header>

      {/* HTML Rate & Comparison Tables */}
      {config.tables.map((tbl) => (
        <section key={tbl.title} className="bg-white border border-stoneCream-200 rounded-3xl p-5 sm:p-6 shadow-sm space-y-3">
          <div>
            <h2 className="font-serif text-lg sm:text-xl font-bold text-emeraldDeep-950">
              {tbl.title}
            </h2>
            {tbl.subtitle && (
              <p className="text-xs text-slate-600 mt-1">{tbl.subtitle}</p>
            )}
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs sm:text-sm">
              <thead>
                <tr className="bg-emeraldDeep-900 text-white">
                  {tbl.headers.map((h) => (
                    <th key={h} className="p-3 font-bold whitespace-nowrap">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-stoneCream-200">
                {tbl.rows.map((row, rIdx) => (
                  <tr key={rIdx} className={rIdx % 2 === 1 ? 'bg-stoneCream-50' : 'bg-white'}>
                    {row.map((cell, cIdx) => (
                      <td key={cIdx} className={`p-3 ${cIdx === 0 ? 'font-bold text-emeraldDeep-950' : 'text-slate-700'}`}>
                        {cell}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      ))}

      {/* Live Matching Listings Embedded Right on Guide Page */}
      <section className="space-y-4">
        <div className="flex items-center justify-between gap-2">
          <div>
            <h2 className="font-serif text-lg sm:text-xl font-bold text-emeraldDeep-950">
              Live Available Plots &amp; Houses
            </h2>
            <p className="text-xs text-slate-600">Updated live from Property Bank inventory</p>
          </div>
          <Link href="/plots-for-sale-citi-housing-faisalabad/" prefetch={false} className="text-xs font-bold text-emeraldDeep-800 hover:underline">
            Explore Full Inventory →
          </Link>
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          {loading
            ? Array.from({ length: 4 }).map((_, i) => <PropertyCardSkeleton key={i} compact />)
            : listings.map((p) => <PropertyCard key={p.id} property={p} compact />)}
        </div>
      </section>

      {/* Detailed Editorial Sections */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-8 space-y-5">
          {config.sections.map((sec) => (
            <section key={sec.heading} className="bg-white border border-stoneCream-200 rounded-3xl p-5 sm:p-6 space-y-2.5">
              <h2 className="font-serif text-lg sm:text-xl font-bold text-emeraldDeep-950">
                {sec.heading}
              </h2>
              {sec.body.map((p, idx) => (
                <p key={idx} className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                  {p}
                </p>
              ))}
            </section>
          ))}

          {config.mapLocation && <PropertyMapBox location={config.mapLocation} />}

          {/* Visible FAQs */}
          <section className="bg-white border border-stoneCream-200 rounded-3xl p-5 sm:p-6 space-y-3">
            <h2 className="font-serif text-lg sm:text-xl font-bold text-emeraldDeep-950">
              Common Questions &amp; Direct Answers
            </h2>
            <div className="space-y-2.5">
              {config.faqs.map((f) => (
                <div key={f.q} className="p-3.5 rounded-2xl bg-stoneCream-50 border border-stoneCream-200 space-y-1">
                  <h3 className="font-bold text-xs sm:text-sm text-emeraldDeep-950">{f.q}</h3>
                  <p className="text-xs text-slate-600 leading-relaxed">{f.a}</p>
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* Related Internal Links Sidebar */}
        <aside className="lg:col-span-4 space-y-5 lg:sticky lg:top-24">
          <div className="bg-white border border-stoneCream-200 rounded-3xl p-5 space-y-3">
            <h2 className="font-extrabold text-sm text-emeraldDeep-950">
              Related Citi Housing Guides &amp; Pages
            </h2>
            <ul className="space-y-2 text-xs font-semibold">
              {config.relatedLinks.map((lnk) => (
                <li key={lnk.href}>
                  <Link
                    href={lnk.href}
                    prefetch={false}
                    className="flex items-center justify-between p-2.5 rounded-xl bg-stoneCream-50 hover:bg-emeraldDeep-50 text-emeraldDeep-900 transition-colors"
                  >
                    <span>{lnk.label}</span>
                    <ChevronRight className="w-3.5 h-3.5 text-brassGold-600" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <RequirementForm compact />
        </aside>
      </div>
    </article>
  );
}
