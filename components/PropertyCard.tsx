'use client';

import React from 'react';
import Link from 'next/link';
import { MapPin, BedDouble, Bath, Maximize2, MessageCircle, Zap, Award } from 'lucide-react';
import { Property } from '@/lib/types';
import { formatPKRPrice, buildWhatsAppHref, cn } from '@/lib/utils';
import { trackEvent } from '@/lib/analytics';
import ShimmerImage from './ShimmerImage';

interface PropertyCardProps {
  property: Property;
  compact?: boolean;
  whatsappNumber?: string;
}

export default function PropertyCard({
  property,
  compact = false,
  whatsappNumber,
}: PropertyCardProps) {
  const detailHref = `/property/${property.slug || property.id}/`;
  const waHref = buildWhatsAppHref(
    `Assalam-o-Alaikum Property Bank, please share live rate & file details for: ${property.title} (${property.area_size} ${property.area_unit}) — ${property.location}.`,
    whatsappNumber || property.agent_whatsapp
  );

  return (
    <article
      className={cn(
        'group bg-white border border-stoneCream-200 rounded-2xl overflow-hidden shadow-sm hover:shadow-md hover:border-brassGold-400 transition-all flex flex-col justify-between h-full',
        compact ? 'text-xs' : 'text-sm'
      )}
    >
      <div>
        <Link href={detailHref} prefetch={false} aria-label={property.title} className="block relative overflow-hidden">
          <ShimmerImage
            src={property.thumbnail_url || property.images?.[0]}
            alt={`${property.title} — ${property.location}`}
            width={800}
            height={500}
            wrapperClassName={compact ? 'aspect-[4/3] w-full' : 'aspect-[16/10] w-full'}
            className="group-hover:scale-105 transition-transform duration-500"
          />

          <div className="absolute top-2 left-2 z-20 flex flex-wrap gap-1">
            <span className="px-2 py-0.5 rounded-md bg-emeraldDeep-900/90 text-white text-[10px] font-extrabold uppercase tracking-wide">
              {property.purpose === 'rent' ? 'For Rent' : 'For Sale'}
            </span>
            {property.is_flash_deal && (
              <span className="inline-flex items-center gap-0.5 px-2 py-0.5 rounded-md bg-brassGold-500 text-emeraldDeep-950 text-[10px] font-extrabold uppercase">
                <Zap className="w-2.5 h-2.5 fill-emeraldDeep-950" />
                Flash
              </span>
            )}
            {property.is_week_featured && (
              <span className="inline-flex items-center gap-0.5 px-2 py-0.5 rounded-md bg-amber-100 text-emeraldDeep-950 text-[10px] font-extrabold">
                <Award className="w-2.5 h-2.5" />
                Week Pick
              </span>
            )}
          </div>
        </Link>

        <div className={compact ? 'p-2.5 sm:p-3.5 space-y-1.5' : 'p-4 space-y-2'}>
          <div className="flex items-baseline justify-between gap-1">
            <div className={cn('font-extrabold text-emeraldDeep-900', compact ? 'text-sm sm:text-base' : 'text-base sm:text-lg')}>
              <span className="text-[10px] font-bold text-brassGold-600 mr-1">PKR</span>
              {formatPKRPrice(property.price)}
              {property.purpose === 'rent' && <span className="text-[10px] font-medium text-slate-500"> / month</span>}
            </div>
            <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-stoneCream-100 text-emeraldDeep-800 whitespace-nowrap">
              {property.area_size} {property.area_unit}
            </span>
          </div>

          <Link href={detailHref} prefetch={false} className="block">
            <h3
              className={cn(
                'font-bold text-emeraldDeep-950 group-hover:text-emeraldDeep-700 transition-colors line-clamp-2',
                compact ? 'text-xs leading-snug min-h-[2.2rem]' : 'text-sm leading-snug min-h-[2.5rem]'
              )}
            >
              {property.title}
            </h3>
          </Link>

          <p className="flex items-start gap-1 text-[11px] text-slate-600 line-clamp-1">
            <MapPin className="w-3.5 h-3.5 text-brassGold-600 flex-shrink-0 mt-0.5" />
            <span className="truncate">{property.location}</span>
          </p>

          {(property.bedrooms > 0 || property.bathrooms > 0) && (
            <div className="flex items-center gap-3 text-[11px] text-slate-600 font-semibold pt-0.5">
              {property.bedrooms > 0 && (
                <span className="inline-flex items-center gap-1">
                  <BedDouble className="w-3.5 h-3.5 text-emeraldDeep-700" />
                  {property.bedrooms} Beds
                </span>
              )}
              {property.bathrooms > 0 && (
                <span className="inline-flex items-center gap-1">
                  <Bath className="w-3.5 h-3.5 text-emeraldDeep-700" />
                  {property.bathrooms} Baths
                </span>
              )}
            </div>
          )}
        </div>
      </div>

      <div className={cn('border-t border-stoneCream-100 flex items-center gap-2', compact ? 'p-2 sm:p-3' : 'px-4 py-3')}>
        <Link
          href={detailHref}
          prefetch={false}
          aria-label={`Inspect details for ${property.title}`}
          className="flex-1 inline-flex items-center justify-center gap-1 py-2.5 px-2.5 rounded-xl bg-stoneCream-100 hover:bg-stoneCream-200 text-emeraldDeep-900 font-bold text-xs transition-colors min-h-[44px]"
        >
          <Maximize2 className="w-3.5 h-3.5" />
          <span>{`View ${property.area_size} ${property.area_unit}`}</span>
        </Link>
        <a
          href={waHref}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() =>
            trackEvent('whatsapp', {
              id: property.id,
              title: property.title,
              slug: property.slug,
              type: property.type,
            })
          }
          className="flex-1 inline-flex items-center justify-center gap-1 py-2.5 px-2.5 rounded-xl bg-brassGold-400 hover:bg-brassGold-300 text-emeraldDeep-950 font-extrabold text-xs transition-colors min-h-[44px]"
        >
          <MessageCircle className="w-3.5 h-3.5 text-emeraldDeep-950" />
          <span>Confirm</span>
        </a>
      </div>
    </article>
  );
}
