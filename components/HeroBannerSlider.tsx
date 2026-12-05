'use client';

import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { HeroBanner } from '@/lib/types';

const DEFAULT_BANNERS: HeroBanner[] = [
  { id: 'b-1', image_url: '/images/banner-gate-v2.webp', mobile_image_url: '/images/banner-gate-v2.webp', is_active: true, sort_order: 1 },
  { id: 'b-2', image_url: '/images/banner-boulevard-v2.webp', mobile_image_url: '/images/banner-boulevard-v2.webp', is_active: true, sort_order: 2 },
  { id: 'b-3', image_url: '/images/banner-colonnade-v2.webp', mobile_image_url: '/images/banner-colonnade-v2.webp', is_active: true, sort_order: 3 },
];

const BANNER_ALTS = [
  'Citi Housing Samundri Road Main Gate Faisalabad — Property Bank Real Estate',
  'Citi Housing Grand Boulevard Faisalabad — Plots and Houses',
  'Citi Housing Colonnade Commercial Faisalabad — Property Bank',
];

export default function HeroBannerSlider({ banners }: { banners: HeroBanner[] }) {
  const activeBanners = banners.length > 0 ? banners : DEFAULT_BANNERS;
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    if (activeBanners.length <= 1) return;
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % activeBanners.length);
    }, 5500);
    return () => clearInterval(timer);
  }, [activeBanners.length]);

  const safeIndex = current % activeBanners.length;

  return (
    <div className="relative w-full overflow-hidden rounded-2xl sm:rounded-3xl border border-stoneCream-200 bg-emeraldDeep-950 shadow-md">
      {/* Stacked crossfade banner layers — slide 0 eager LCP, slides 1+ lazy */}
      <div className="relative w-full aspect-[16/7] sm:aspect-[16/6] max-h-[420px]">
        {activeBanners.map((item, idx) => {
          const isCurrent = idx === safeIndex;
          const imgSrc = item.image_url || item.mobile_image_url;
          const mobileSrc = item.mobile_image_url;
          const altText =
            BANNER_ALTS[idx] ||
            `Citi Housing Faisalabad Sector Showcase ${idx + 1} — Property Bank Real Estate`;
          const imgEl = (
            <img
              src={imgSrc}
              alt={altText}
              width={1280}
              height={480}
              loading={idx === 0 ? 'eager' : 'lazy'}
              decoding="async"
              fetchPriority={idx === 0 ? 'high' : 'low'}
              draggable={false}
              className={`absolute inset-0 w-full h-full object-cover object-center transition-opacity duration-500 ${
                isCurrent ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'
              }`}
            />
          );
          if (mobileSrc && mobileSrc !== imgSrc) {
            return (
              <picture key={item.id || imgSrc}>
                <source media="(max-width: 639px)" srcSet={mobileSrc} />
                {imgEl}
              </picture>
            );
          }
          return <React.Fragment key={item.id || imgSrc}>{imgEl}</React.Fragment>;
        })}
      </div>

      {activeBanners.length > 1 && (
        <>
          <button
            type="button"
            onClick={() => setCurrent((prev) => (prev - 1 + activeBanners.length) % activeBanners.length)}
            aria-label="Previous banner"
            className="absolute left-1.5 sm:left-3 top-1/2 -translate-y-1/2 z-20 min-w-[44px] min-h-[44px] flex items-center justify-center group"
          >
            <span className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-white/85 group-hover:bg-white text-emeraldDeep-950 flex items-center justify-center shadow transition-transform group-hover:scale-105">
              <ChevronLeft className="w-4 h-4 sm:w-5 sm:h-5" />
            </span>
          </button>
          <button
            type="button"
            onClick={() => setCurrent((prev) => (prev + 1) % activeBanners.length)}
            aria-label="Next banner"
            className="absolute right-1.5 sm:right-3 top-1/2 -translate-y-1/2 z-20 min-w-[44px] min-h-[44px] flex items-center justify-center group"
          >
            <span className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-white/85 group-hover:bg-white text-emeraldDeep-950 flex items-center justify-center shadow transition-transform group-hover:scale-105">
              <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5" />
            </span>
          </button>
          <div className="absolute bottom-2 left-1/2 -translate-x-1/2 z-20 flex items-center gap-0.5 bg-emeraldDeep-950/55 backdrop-blur-sm px-2 py-0.5 rounded-full">
            {activeBanners.map((b, idx) => (
              <button
                key={b.id}
                type="button"
                aria-label={`View banner ${idx + 1}`}
                onClick={() => setCurrent(idx)}
                className="min-w-[32px] min-h-[32px] sm:min-w-[36px] sm:min-h-[36px] flex items-center justify-center -my-2"
              >
                <span
                  className={`block h-1.5 rounded-full transition-all ${
                    idx === safeIndex ? 'w-5 bg-brassGold-400' : 'w-1.5 bg-white/65'
                  }`}
                />
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
