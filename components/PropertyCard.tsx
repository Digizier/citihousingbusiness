'use client';

import React, { useMemo } from 'react';
import Link from 'next/link';
import { MapPin, BedDouble, Bath, Maximize2, MessageCircle, Zap, Award, Sparkles, Building } from 'lucide-react';
import { Property } from '@/lib/types';
import { formatPKRPrice, buildWhatsAppHref, cn } from '@/lib/utils';
import { parsePropertySpecs } from '@/lib/specs-helper';
import { trackEvent } from '@/lib/analytics';
import ShimmerImage from './ShimmerImage';
import SharePropertyButton from './SharePropertyButton';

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

  const cardSpecs = useMemo(() => {
    const parsed = parsePropertySpecs(property.features, property.bedrooms, property.bathrooms);
    const items: { key: string; icon: 'bed' | 'bath' | 'custom' | 'type'; label: string }[] = [];
    if (parsed.show_bedrooms && property.bedrooms > 0) {
      items.push({ key: 'beds', icon: 'bed', label: `${property.bedrooms} Beds` });
    }
    if (parsed.show_bathrooms && property.bathrooms > 0) {
      items.push({ key: 'baths', icon: 'bath', label: `${property.bathrooms} Baths` });
    }
    for (const spec of parsed.active_custom_specs) {
      if (items.length >= 3) break;
      items.push({ key: spec.key, icon: 'custom', label: `${spec.key}: ${spec.value}` });
    }
    if (items.length === 0 && property.type) {
      items.push({ key: 'type', icon: 'type', label: property.type });
    }
    return items.slice(0, 3);
  }, [property]);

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

          {cardSpecs.length > 0 && (
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] text-slate-600 font-semibold pt-0.5">
              {cardSpecs.map((spec) => (
                <span key={spec.key} className="inline-flex items-center gap-1 truncate max-w-full">
                  {spec.icon === 'bed' && <BedDouble className="w-3.5 h-3.5 text-emeraldDeep-700 shrink-0" />}
                  {spec.icon === 'bath' && <Bath className="w-3.5 h-3.5 text-emeraldDeep-700 shrink-0" />}
                  {spec.icon === 'custom' && <Sparkles className="w-3 h-3 text-brassGold-600 shrink-0" />}
                  {spec.icon === 'type' && <Building className="w-3.5 h-3.5 text-emeraldDeep-700 shrink-0" />}
                  <span className="truncate">{spec.label}</span>
                </span>
              ))}
            </div>
          )}
        </div>
      </div>

      <div className={cn('border-t border-stoneCream-100 flex items-center gap-1.5', compact ? 'p-2 sm:p-3' : 'px-4 py-3')}>
        <Link
          href={detailHref}
          prefetch={false}
          aria-label={`Inspect details for ${property.title}`}
          className="flex-1 min-w-0 inline-flex items-center justify-center gap-1 py-2.5 px-2 rounded-xl bg-stoneCream-100 hover:bg-stoneCream-200 text-emeraldDeep-900 font-bold text-xs transition-colors min-h-[44px]"
        >
          <Maximize2 className="w-3.5 h-3.5 shrink-0" />
          <span className="truncate">{compact ? 'View' : 'View Details'}</span>
        </Link>
        <SharePropertyButton property={property} variant="card" className="shrink-0" />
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
          className="flex-1 min-w-0 inline-flex items-center justify-center gap-1 py-2.5 px-2 rounded-xl bg-brassGold-400 hover:bg-brassGold-300 text-emeraldDeep-950 font-extrabold text-xs transition-colors min-h-[44px]"
        >
          <MessageCircle className="w-3.5 h-3.5 text-emeraldDeep-950 shrink-0" />
          <span className="truncate">Confirm</span>
        </a>
      </div>
    </article>
  );
}
