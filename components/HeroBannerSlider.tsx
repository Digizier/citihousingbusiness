'use client';

import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { HeroBanner } from '@/lib/types';
import ShimmerImage from './ShimmerImage';

const DEFAULT_BANNERS: HeroBanner[] = [
  { id: 'b-1', image_url: '/images/banner-1.webp', mobile_image_url: '/images/banner-1.webp', is_active: true, sort_order: 1 },
  { id: 'b-2', image_url: '/images/banner-2.webp', mobile_image_url: '/images/banner-2.webp', is_active: true, sort_order: 2 },
  { id: 'b-3', image_url: '/images/banner-3.webp', mobile_image_url: '/images/banner-3.webp', is_active: true, sort_order: 3 },
];

export default function HeroBannerSlider({ banners }: { banners: HeroBanner[] }) {
  const activeBanners = banners.length > 0 ? banners : DEFAULT_BANNERS;
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    if (activeBanners.length <= 1) return;
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % activeBanners.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [activeBanners.length]);

  const safeIndex = current % activeBanners.length;
  const banner = activeBanners[safeIndex];

  return (
    <div className="relative w-full overflow-hidden rounded-2xl sm:rounded-3xl border border-stoneCream-200 bg-emeraldDeep-950 shadow-md">
      {/* Responsive full-frame container — never crops/splits edges on mobile or desktop */}
      <div className="relative w-full aspect-[16/7] sm:aspect-[16/6] max-h-[420px]">
        <ShimmerImage
          src={banner.image_url || banner.mobile_image_url}
          alt={`Property Bank Citi Housing Faisalabad Showcase ${safeIndex + 1}`}
          priority={true}
          wrapperClassName="w-full h-full"
          className="object-cover object-center"
        />
      </div>

      {activeBanners.length > 1 && (
        <>
          <button
            type="button"
            onClick={() => setCurrent((prev) => (prev - 1 + activeBanners.length) % activeBanners.length)}
            aria-label="Previous banner"
            className="absolute left-2 top-1/2 -translate-y-1/2 z-20 w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-white/85 hover:bg-white text-emeraldDeep-950 flex items-center justify-center shadow"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            type="button"
            onClick={() => setCurrent((prev) => (prev + 1) % activeBanners.length)}
            aria-label="Next banner"
            className="absolute right-2 top-1/2 -translate-y-1/2 z-20 w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-white/85 hover:bg-white text-emeraldDeep-950 flex items-center justify-center shadow"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
          <div className="absolute bottom-1 left-1/2 -translate-x-1/2 z-20 flex items-center gap-1 bg-emeraldDeep-950/60 backdrop-blur-sm px-2 rounded-full">
            {activeBanners.map((b, idx) => (
              <button
                key={b.id}
                type="button"
                aria-label={`View banner ${idx + 1}`}
                onClick={() => setCurrent(idx)}
                className="min-w-[44px] min-h-[44px] flex items-center justify-center -my-3"
              >
                <span
                  className={`block h-1.5 rounded-full transition-all ${
                    idx === safeIndex ? 'w-5 bg-brassGold-400' : 'w-2 bg-white/65'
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
