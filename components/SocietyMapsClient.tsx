'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { Download, MapPin, MessageCircle, Eye, X, FileText } from 'lucide-react';
import { getSocieties, DB_EVENTS } from '@/lib/db';
import { Society } from '@/lib/types';
import { BUSINESS_IDENTITY } from '@/lib/constants';
import { buildWhatsAppHref, slugify } from '@/lib/utils';
import ShimmerImage from './ShimmerImage';
import PropertyMapBox from './PropertyMapBox';

export default function SocietyMapsClient({ initialSocieties }: { initialSocieties: Society[] }) {
  const [societies, setSocieties] = useState<Society[]>(initialSocieties);
  const [previewPdf, setPreviewPdf] = useState<{ open: boolean; url: string; title: string }>({
    open: false,
    url: '',
    title: '',
  });

  const load = async () => {
    const data = await getSocieties(true);
    setSocieties(data);
    return data;
  };

  useEffect(() => {
    load().then((data) => {
      if (typeof window !== 'undefined') {
        const sp = new URLSearchParams(window.location.search);
        const mapSlug = sp.get('map');
        const view = sp.get('view');
        if (mapSlug && view === '1') {
          const found = data.find(
            (s) => s.slug === mapSlug || slugify(s.name) === mapSlug
          );
          if (found?.master_plan_pdf_url) {
            setPreviewPdf({ open: true, url: found.master_plan_pdf_url, title: found.name });
          }
        }
      }
    });
    const onUpdated = () => {
      load();
    };
    window.addEventListener(DB_EVENTS.SOCIETIES_UPDATED, onUpdated);
    return () => window.removeEventListener(DB_EVENTS.SOCIETIES_UPDATED, onUpdated);
  }, []);

  return (
    <div className="max-w-6xl mx-auto px-3 sm:px-6 lg:px-8 py-8 space-y-6">
      <div className="bg-white border border-stoneCream-200 rounded-3xl p-5 sm:p-8 space-y-3 shadow-sm">
        <h1 className="font-serif text-2xl sm:text-3xl font-bold text-emeraldDeep-950">
          Citi Housing Faisalabad Locations, GPS Maps &amp; Street Plan Desk
        </h1>
        <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
          Inspect live GPS pin locations for <strong>Samundri Road</strong> (Blocks A–F, Glow Park = B Block Extension, Sports Arena Block, Executive Block, Office 11 AA Commercial — FDA Chak 234/RB Approved) and <strong>Sargodha Road</strong> (Phase 1 Blocks A–G Chak 4&amp;5/JB Approved, Phase 2 AA–EE files). Because society block maps update with new street cuts, message Asif Sadiq 24/7 on WhatsApp 0302 8658450 for verified block street map scans directly from our office desk.
        </p>
      </div>

      {/* Live GPS Navigation & Red Pin Location Map */}
      <PropertyMapBox
        location="Citi Housing Samundri Road, Main Commercial Market, Faisalabad"
        mapUrl={BUSINESS_IDENTITY.googleMapsUrl}
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {societies.map((soc) => (
          <div key={soc.id} className="bg-white border border-stoneCream-200 rounded-3xl overflow-hidden shadow-sm flex flex-col justify-between">
            <div>
              <ShimmerImage
                src={soc.master_plan_image_url || soc.image_url || '/images/cat-plots.webp'}
                alt={`${soc.name} — Citi Housing Faisalabad Sector Visual`}
                width={800}
                height={500}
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
                <>
                  <button
                    type="button"
                    onClick={() => setPreviewPdf({ open: true, url: soc.master_plan_pdf_url!, title: soc.name })}
                    className="min-h-[44px] inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-brassGold-500 hover:bg-brassGold-400 text-emeraldDeep-950 text-xs font-extrabold"
                  >
                    <Eye className="w-4 h-4" />
                    <span>Preview PDF Map</span>
                  </button>
                  <a
                    href={soc.master_plan_pdf_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="min-h-[44px] inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emeraldDeep-800 text-white text-xs font-bold"
                  >
                    <Download className="w-4 h-4 text-brassGold-300" />
                    <span>Download Sector Map PDF</span>
                  </a>
                </>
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
      {previewPdf.open && (
        <div className="fixed inset-0 z-50 bg-black/85 flex items-center justify-center p-3 sm:p-6">
          <div className="bg-white rounded-3xl max-w-5xl w-full h-[88vh] flex flex-col overflow-hidden shadow-2xl">
            <div className="p-4 border-b border-stoneCream-200 flex items-center justify-between">
              <div className="flex items-center gap-2 font-bold text-sm text-emeraldDeep-950">
                <FileText className="w-4 h-4 text-brassGold-600" />
                <span>{previewPdf.title}</span>
              </div>
              <button
                type="button"
                onClick={() => setPreviewPdf({ open: false, url: '', title: '' })}
                className="p-2 rounded-xl bg-stoneCream-100 text-emeraldDeep-950"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <iframe title={previewPdf.title} src={previewPdf.url} className="flex-1 w-full border-0" />
          </div>
        </div>
      )}
    </div>
  );
}
