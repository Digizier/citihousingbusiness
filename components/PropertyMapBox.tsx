'use client';

import React from 'react';
import { MapPin, ExternalLink, Navigation, Compass } from 'lucide-react';
import { BUSINESS_IDENTITY } from '@/lib/constants';

export function extractCoordsFromUrl(url: string): { lat: string; lng: string; placeName?: string } | null {
  if (!url) return null;
  const clean = url.trim();

  let placeName = '';
  const placeMatch = clean.match(/\/place\/([^/@?]+)/);
  if (placeMatch) {
    placeName = decodeURIComponent(placeMatch[1].replace(/\+/g, ' '));
  }

  const rawMatch = clean.match(/^(-?\d{1,2}\.\d+)[,\s]+(-?\d{1,3}\.\d+)$/);
  if (rawMatch) return { lat: rawMatch[1], lng: rawMatch[2], placeName };

  const pinMatch = clean.match(/!3d(-?\d+(?:\.\d+)?)(?:!|%21|\/)4d(-?\d+(?:\.\d+)?)/);
  if (pinMatch) return { lat: pinMatch[1], lng: pinMatch[2], placeName };

  const qMatch = clean.match(/[?&](?:q|query|ll)=(-?\d+(?:\.\d+)?)[,+](-?\d+(?:\.\d+)?)/);
  if (qMatch) return { lat: qMatch[1], lng: qMatch[2], placeName };

  const atMatch = clean.match(/@(-?\d+(?:\.\d+)?),(-?\d+(?:\.\d+)?)/);
  if (atMatch) return { lat: atMatch[1], lng: atMatch[2], placeName };

  return placeName ? { lat: '', lng: '', placeName } : null;
}

export default function PropertyMapBox({
  location,
  mapUrl,
}: {
  location: string;
  mapUrl?: string;
}) {
  const cleanUrl = (mapUrl || '').trim();
  const coords = extractCoordsFromUrl(cleanUrl);
  const queryText = coords?.placeName || location || 'Citi Housing Samundri Road Faisalabad';

  let embedSrc = '';
  if (coords?.lat && coords?.lng) {
    embedSrc = `https://maps.google.com/maps?q=${coords.lat},${coords.lng}&hl=en&z=16&ie=UTF8&iwloc=addr&output=embed`;
  } else if (cleanUrl.includes('/embed')) {
    embedSrc = cleanUrl;
  } else {
    embedSrc = `https://maps.google.com/maps?q=${encodeURIComponent(`${queryText}, Faisalabad, Pakistan`)}&hl=en&z=15&ie=UTF8&iwloc=addr&output=embed`;
  }

  const destinationParam =
    coords?.lat && coords?.lng
      ? `${coords.lat},${coords.lng}`
      : encodeURIComponent(`${queryText}, Faisalabad, Pakistan`);

  const navigateHref = `https://www.google.com/maps/dir/?api=1&destination=${destinationParam}&travelmode=driving`;
  const pinHref =
    coords?.lat && coords?.lng
      ? `https://www.google.com/maps/search/?api=1&query=${coords.lat},${coords.lng}`
      : cleanUrl || BUSINESS_IDENTITY.googleMapsUrl;

  return (
    <div className="bg-white border border-stoneCream-200 rounded-3xl p-4 sm:p-6 shadow-sm space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-2 border-b border-stoneCream-100">
        <div className="flex items-start gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-brassGold-50 border border-brassGold-300 flex items-center justify-center flex-shrink-0">
            <MapPin className="w-4 h-4 text-red-600 fill-red-500" />
          </div>
          <div>
            <h2 className="font-bold text-sm sm:text-base text-emeraldDeep-950 leading-tight">
              Interactive Location &amp; GPS Navigation
            </h2>
            <p className="text-xs text-slate-600 mt-0.5">{queryText}</p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <a
            href={navigateHref}
            target="_blank"
            rel="noopener noreferrer"
            className="min-h-[44px] inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl bg-brassGold-400 hover:bg-brassGold-300 text-emeraldDeep-950 font-extrabold text-xs shadow-sm transition-colors"
          >
            <Navigation className="w-3.5 h-3.5" />
            <span>Navigate Here (GPS)</span>
          </a>
          <a
            href={pinHref}
            target="_blank"
            rel="noopener noreferrer"
            className="min-h-[44px] inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-xl bg-emeraldDeep-900 hover:bg-emeraldDeep-800 text-white font-bold text-xs transition-colors"
          >
            <Compass className="w-3.5 h-3.5 text-brassGold-400" />
            <span>Open Pin</span>
            <ExternalLink className="w-3 h-3 text-slate-400" />
          </a>
        </div>
      </div>

      <div className="relative w-full h-64 sm:h-80 rounded-2xl overflow-hidden border border-stoneCream-200 bg-stoneCream-100">
        <iframe
          title={`Google Map Pin Location for ${queryText}`}
          src={embedSrc}
          width="100%"
          height="320"
          loading="lazy"
          allowFullScreen
          referrerPolicy="no-referrer-when-downgrade"
          className="w-full h-full border-0"
        />
        <div className="absolute top-3 left-3 bg-white/95 backdrop-blur-sm border border-stoneCream-200 px-3 py-1.5 rounded-xl shadow flex items-center gap-2 pointer-events-none">
          <span className="w-2.5 h-2.5 rounded-full bg-red-600 animate-pulse" />
          <span className="text-[11px] font-extrabold text-emeraldDeep-950">Live Pin Location</span>
        </div>
      </div>
    </div>
  );
}
