'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { FileText, Download, MapPin, MessageCircle } from 'lucide-react';
import { getSocieties, DB_EVENTS } from '@/lib/db';
import { Society } from '@/lib/types';
import { BUSINESS_IDENTITY } from '@/lib/constants';
import { buildWhatsAppHref } from '@/lib/utils';
import ShimmerImage from './ShimmerImage';

export default function SocietyMapsClient({ initialSocieties }: { initialSocieties: Society[] }) {
  const [societies, setSocieties] = useState<Society[]>(initialSocieties);

  const load = async () => {
    const data = await getSocieties(true);
    if (data.length > 0) setSocieties(data);
  };

  useEffect(() => {
    window.addEventListener(DB_EVENTS.SOCIETIES_UPDATED, load);
    return () => window.removeEventListener(DB_EVENTS.SOCIETIES_UPDATED, load);
  }, []);

  return (
    <div className="max-w-6xl mx-auto px-3 sm:px-6 lg:px-8 py-8 space-y-6">
      <div className="bg-white border border-stoneCream-200 rounded-3xl p-5 sm:p-8 space-y-3 shadow-sm">
        <h1 className="font-serif text-2xl sm:text-3xl font-bold text-emeraldDeep-950">
          Citi Housing Faisalabad Locations, Sector Guides &amp; Map Requests
        </h1>
        <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
          Inspect live Google Map locations for <strong>Samundri Road</strong> (Blocks A–F, Glow Park = B Block Extension, Sports Arena Block, Executive Block, Office 11 AA Commercial — FDA Chak 234/RB Approved) and <strong>Sargodha Road</strong> (Phase 1 Blocks A–G Chak 4&amp;5/JB Approved, Phase 2 AA–EE files). Message Asif Sadiq 24/7 on WhatsApp 0302 8658450 for block street map scans.
        </p>
      </div>

      {/* Live Embedded Location Map */}
      <div className="bg-white border border-stoneCream-200 rounded-3xl p-4 sm:p-6 shadow-sm space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-serif text-lg font-bold text-emeraldDeep-950">
            Citi Housing Samundri Road &amp; Property Bank Office Map
          </h2>
          <a
            href={BUSINESS_IDENTITY.googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="min-h-[44px] inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-stoneCream-100 text-emeraldDeep-900 text-xs font-bold"
          >
            <MapPin className="w-3.5 h-3.5 text-brassGold-600" />
            <span>Open Directions</span>
          </a>
        </div>
        <div className="w-full h-[300px] sm:h-[360px] rounded-2xl overflow-hidden border border-stoneCream-200 bg-stoneCream-100">
          <iframe
            title="Citi Housing Samundri Road Faisalabad Location Map"
            src={BUSINESS_IDENTITY.googleMapsEmbedUrl}
            width="100%"
            height="360"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="w-full h-full border-0"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {societies.map((soc) => (
          <div key={soc.id} className="bg-white border border-stoneCream-200 rounded-3xl overflow-hidden shadow-sm flex flex-col justify-between">
            <div>
              <ShimmerImage
                src={soc.master_plan_image_url || soc.image_url || '/images/cat-plots.webp'}
                alt={`${soc.name} — Representative Sector Visual`}
                wrapperClassName="aspect-[16/10] w-full"
              />
              <div className="p-5 space-y-2">
                <h2 className="font-serif text-lg font-bold text-emeraldDeep-950">{soc.name}</h2>
                <p className="text-xs text-brassGold-700 font-bold flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5" />
                  {soc.location}
                </p>
                <p className="text-xs text-slate-600 leading-relaxed">{soc.description}</p>
              </div>
            </div>

            <div className="p-5 pt-0 flex flex-wrap gap-2">
              {soc.master_plan_pdf_url ? (
                <a
                  href={soc.master_plan_pdf_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[44px] inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emeraldDeep-800 text-white text-xs font-bold"
                >
                  <Download className="w-4 h-4 text-brassGold-300" />
                  <span>Download Sector Map PDF</span>
                </a>
              ) : (
                <a
                  href={buildWhatsAppHref(`Assalam-o-Alaikum Property Bank, please share the block sector map scan for ${soc.name}.`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[44px] inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emeraldDeep-800 text-white text-xs font-bold"
                >
                  <MessageCircle className="w-4 h-4 text-[#25D366]" />
                  <span>Request Block Map Scan on WhatsApp 0302 8658450</span>
                </a>
              )}
            </div>
          </div>
        ))}
      </div>

      <div className="bg-white border border-stoneCream-200 rounded-3xl p-5 sm:p-6 space-y-3">
        <h2 className="font-serif text-lg font-bold text-emeraldDeep-950">Sector &amp; FDA Navigation Links</h2>
        <div className="flex flex-wrap gap-2.5 text-xs font-bold">
          <Link href="/samundri-road-plots/" prefetch={false} className="min-h-[44px] inline-flex items-center px-4 py-2 rounded-xl bg-stoneCream-100 text-emeraldDeep-900">
            Samundri Road Blocks Hub
          </Link>
          <Link href="/phase-1-sargodha-road-plots-for-sale/" prefetch={false} className="min-h-[44px] inline-flex items-center px-4 py-2 rounded-xl bg-stoneCream-100 text-emeraldDeep-900">
            Phase 1 Sargodha Road (A–G)
          </Link>
          <Link href="/phase-2-sargodha-road-file-rates/" prefetch={false} className="min-h-[44px] inline-flex items-center px-4 py-2 rounded-xl bg-stoneCream-100 text-emeraldDeep-900">
            Phase 2 Files (AA–EE)
          </Link>
          <Link href="/services/file-check-transfer/" prefetch={false} className="min-h-[44px] inline-flex items-center px-4 py-2 rounded-xl bg-emeraldDeep-800 text-white">
            Verify Chak-Wise FDA Status →
          </Link>
        </div>
      </div>
    </div>
  );
}
