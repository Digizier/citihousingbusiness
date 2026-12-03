'use client';

import React, { useState } from 'react';
import { MapPin, ExternalLink } from 'lucide-react';
import { BUSINESS_IDENTITY } from '@/lib/constants';

export default function PropertyMapBox({
  location,
  mapUrl,
}: {
  location: string;
  mapUrl?: string;
}) {
  const [loadMap, setLoadMap] = useState(false);
  const query = encodeURIComponent(location || 'Citi Housing Samundri Road Faisalabad');
  const directLink = mapUrl || BUSINESS_IDENTITY.googleMapsUrl;

  return (
    <div className="bg-white border border-stoneCream-200 rounded-2xl p-4 space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <MapPin className="w-4 h-4 text-brassGold-600" />
          <h3 className="font-bold text-sm text-emeraldDeep-950">Location Map</h3>
        </div>
        <a
          href={directLink}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 text-xs font-bold text-emeraldDeep-800 hover:text-brassGold-600"
        >
          <span>Open in Google Maps</span>
          <ExternalLink className="w-3.5 h-3.5" />
        </a>
      </div>

      {!loadMap ? (
        <div className="rounded-xl bg-stoneCream-100 border border-stoneCream-200 p-5 text-center space-y-2.5">
          <p className="text-xs text-slate-600 font-medium">{location}</p>
          <button
            type="button"
            onClick={() => setLoadMap(true)}
            className="px-4 py-2 rounded-xl bg-emeraldDeep-800 text-white text-xs font-bold hover:bg-emeraldDeep-900"
          >
            Load Interactive Map View
          </button>
        </div>
      ) : (
        <div className="aspect-[16/9] w-full rounded-xl overflow-hidden border border-stoneCream-200">
          <iframe
            title={`Map for ${location}`}
            src={`https://maps.google.com/maps?q=${query}&t=&z=14&ie=UTF8&iwloc=&output=embed`}
            className="w-full h-full border-0"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      )}
    </div>
  );
}
