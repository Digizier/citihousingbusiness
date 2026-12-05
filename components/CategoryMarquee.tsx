'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { Category } from '@/lib/types';
import ShimmerImage from './ShimmerImage';

function getCategoryHref(slug: string): string {
  const s = slug.toLowerCase();
  if (s.includes('home') || s.includes('house') || s.includes('villa')) {
    return '/houses-for-sale-citi-housing-faisalabad/';
  }
  if (s.includes('commercial') || s.includes('shop')) {
    return '/commercial-plots-citi-housing-faisalabad/';
  }
  if (s.includes('rent')) {
    return '/houses-for-rent-citi-housing-faisalabad/';
  }
  if (s.includes('flat') || s.includes('apart')) {
    return '/properties/?type=Flats';
  }
  return '/plots-for-sale-citi-housing-faisalabad/';
}

export default function CategoryMarquee({
  categories,
  loading,
}: {
  categories: Category[];
  loading: boolean;
}) {
  const [paused, setPaused] = useState(false);
  const topCategories = categories.filter((c) => c.show_in_top_categories !== false);

  if (loading) {
    return (
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className="rounded-2xl overflow-hidden border border-stoneCream-200 bg-white">
            <div className="aspect-[4/3] shimmer-flash" />
            <div className="p-3"><div className="h-4 w-2/3 rounded shimmer-flash" /></div>
          </div>
        ))}
      </div>
    );
  }

  if (topCategories.length === 0) return null;

  const shouldScroll = topCategories.length > 4;

  const renderCard = (cat: Category, keySuffix: string) => (
    <Link
      key={`${cat.id}-${keySuffix}`}
      href={getCategoryHref(cat.slug)}
      prefetch={false}
      aria-label={`Browse ${cat.name} in Citi Housing Faisalabad`}
      className="group block bg-white border border-stoneCream-200 hover:border-brassGold-500 rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-all flex-shrink-0"
    >
      <ShimmerImage
        src={cat.image_url || '/images/cat-plots.webp'}
        alt={`${cat.name} in Citi Housing Faisalabad`}
        width={800}
        height={600}
        wrapperClassName="aspect-[4/3] w-full"
        className="group-hover:scale-105 transition-transform duration-500"
      />
      <div className="p-2.5 sm:p-3.5 flex items-center justify-between gap-2">
        <span className="font-bold text-xs sm:text-sm text-emeraldDeep-950 truncate">
          {cat.name}
        </span>
        <ArrowRight className="w-3.5 h-3.5 text-brassGold-600 flex-shrink-0 group-hover:translate-x-0.5 transition-transform" />
      </div>
    </Link>
  );

  if (!shouldScroll) {
    return (
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4">
        {topCategories.map((cat) => renderCard(cat, 'grid'))}
      </div>
    );
  }

  return (
    <div
      className={`overflow-x-auto no-scrollbar marquee-wrapper ${paused ? 'marquee-paused' : ''}`}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onTouchStart={() => setPaused(true)}
      onTouchEnd={() => setPaused(false)}
    >
      <div className="marquee-track gap-3 sm:gap-4" style={{ '--marquee-duration': `${Math.max(24, topCategories.length * 5)}s` } as React.CSSProperties}>
        {[...topCategories, ...topCategories].map((cat, idx) => (
          <div key={`${cat.id}-scroll-${idx}`} className="w-[42vw] min-w-[155px] sm:w-[260px] flex-shrink-0">
            {renderCard(cat, `scroll-${idx}`)}
          </div>
        ))}
      </div>
    </div>
  );
}
