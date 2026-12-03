'use client';

import React, { useEffect, useState } from 'react';
import { FileText, Download, MapPin } from 'lucide-react';
import { getSocieties, DB_EVENTS } from '@/lib/db';
import { Society } from '@/lib/types';
import ShimmerImage from '@/components/ShimmerImage';

export default function SocietyMapsPage() {
  const [societies, setSocieties] = useState<Society[]>([]);
  const [loading, setLoading] = useState(true);

  const load = async () => {
    setLoading(true);
    try {
      const data = await getSocieties(true);
      setSocieties(data);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
    window.addEventListener(DB_EVENTS.SOCIETIES_UPDATED, load);
    return () => window.removeEventListener(DB_EVENTS.SOCIETIES_UPDATED, load);
  }, []);

  return (
    <div className="max-w-6xl mx-auto px-3 sm:px-6 lg:px-8 py-8 space-y-6">
      <div className="bg-white border border-stoneCream-200 rounded-3xl p-5 sm:p-8 space-y-2">
        <h1 className="font-serif text-2xl sm:text-3xl font-bold text-emeraldDeep-950">
          Citi Housing Faisalabad Master Plans &amp; Society Maps
        </h1>
        <p className="text-xs sm:text-sm text-slate-600">
          Inspect Samundri Road &amp; Phase 1 Sargodha Road sector layouts and download high-resolution master plan PDFs when uploaded.
        </p>
      </div>

      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {[1, 2].map((i) => (
            <div key={i} className="h-72 rounded-3xl shimmer-flash" />
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {societies.map((soc) => (
            <div key={soc.id} className="bg-white border border-stoneCream-200 rounded-3xl overflow-hidden shadow-sm flex flex-col justify-between">
              <div>
                <ShimmerImage
                  src={soc.master_plan_image_url || soc.image_url || '/images/cat-plots.webp'}
                  alt={soc.name}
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
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emeraldDeep-800 text-white text-xs font-bold"
                  >
                    <Download className="w-4 h-4 text-brassGold-300" />
                    <span>Open / Download Master Plan PDF</span>
                  </a>
                ) : (
                  <span className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-stoneCream-100 text-xs font-semibold text-slate-600">
                    <FileText className="w-4 h-4" />
                    <span>Request PDF Map on WhatsApp 0302 8658450</span>
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
