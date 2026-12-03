'use client';

import React from 'react';
import { Property, SiteSettings } from '@/lib/types';
import { BUSINESS_IDENTITY } from '@/lib/constants';
import { formatPKRPrice } from '@/lib/utils';
import { parsePropertySpecs } from '@/lib/specs-helper';

interface PropertyA4FlyerProps {
  property: Property;
  settings?: SiteSettings | null;
}

const PropertyA4Flyer = React.forwardRef<HTMLDivElement, PropertyA4FlyerProps>(
  ({ property, settings }, ref) => {
    const parsed = parsePropertySpecs(property.features, property.bedrooms, property.bathrooms);
    const phone = settings?.phones || BUSINESS_IDENTITY.phoneDisplay;
    const address = settings?.address || BUSINESS_IDENTITY.address;
    const coverImg = property.thumbnail_url || property.images?.[0] || '/images/cat-plots.webp';

    return (
      <div
        ref={ref}
        style={{ width: '794px', height: '1123px', backgroundColor: '#ffffff', color: '#0f172a' }}
        className="p-8 flex flex-col justify-between font-sans"
      >
        {/* Top Brand Header */}
        <div>
          <div className="flex items-center justify-between border-b-2 border-[#0B3B2E] pb-4 mb-6">
            <div className="flex items-center gap-3">
              <img src="/logo.png" alt="Property Bank Real Estate" crossOrigin="anonymous" className="w-16 h-16 object-contain" />
              <div>
                <div className="text-2xl font-black text-[#0B3B2E] uppercase tracking-tight">
                  {settings?.site_name || BUSINESS_IDENTITY.brandName}
                </div>
                <div className="text-xs font-bold text-[#B58938]">
                  {BUSINESS_IDENTITY.disclaimer}
                </div>
              </div>
            </div>
            <div className="text-right">
              <div className="text-xs font-bold text-slate-500 uppercase">Call / WhatsApp</div>
              <div className="text-xl font-black text-[#0B3B2E]">{phone}</div>
              <div className="text-[11px] font-semibold text-slate-600">citihousingbusiness.com</div>
            </div>
          </div>

          {/* Hero Photo */}
          <div className="w-full h-[360px] rounded-2xl overflow-hidden border border-slate-200 mb-6 bg-slate-100">
            <img src={coverImg} alt={property.title} crossOrigin="anonymous" className="w-full h-full object-cover" />
          </div>

          {/* Price + Title */}
          <div className="flex items-start justify-between gap-4 mb-5">
            <div>
              <span className="inline-block px-3 py-1 rounded-full bg-[#0B3B2E] text-white text-xs font-bold uppercase mb-2">
                {property.purpose === 'rent' ? 'For Rent' : 'For Sale'} • {property.type}
              </span>
              <div className="text-2xl font-black text-slate-900 leading-snug">{property.title}</div>
              <p className="text-sm font-semibold text-slate-600 mt-1">{property.location}</p>
            </div>
            <div className="bg-[#FBF7EE] border border-[#E9D2A0] rounded-2xl px-5 py-3 text-right flex-shrink-0">
              <div className="text-[11px] font-bold text-[#775520] uppercase">Demand Price</div>
              <div className="text-2xl font-black text-[#0B3B2E]">PKR {formatPKRPrice(property.price)}</div>
            </div>
          </div>

          {/* Specs Grid */}
          <div className="grid grid-cols-4 gap-3 mb-5">
            <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
              <div className="text-[10px] font-bold text-slate-500 uppercase">Area Size</div>
              <div className="text-sm font-extrabold text-slate-900">{property.area_size} {property.area_unit}</div>
            </div>
            <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
              <div className="text-[10px] font-bold text-slate-500 uppercase">Phase / Road</div>
              <div className="text-sm font-extrabold text-slate-900">{property.society_phase || 'Samundri Rd'}</div>
            </div>
            <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
              <div className="text-[10px] font-bold text-slate-500 uppercase">Possession</div>
              <div className="text-sm font-extrabold text-slate-900">{property.possession_status || 'Confirm'}</div>
            </div>
            <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
              <div className="text-[10px] font-bold text-slate-500 uppercase">FDA Registry</div>
              <div className="text-sm font-extrabold text-slate-900">{property.fda_status || 'Verify Chak'}</div>
            </div>
          </div>

          <div className="mb-4">
            <div className="text-xs font-extrabold uppercase text-[#0B3B2E] mb-1.5">Property Overview</div>
            <p className="text-xs text-slate-700 leading-relaxed line-clamp-5">{property.description}</p>
          </div>

          {parsed.amenities.length > 0 && (
            <div className="flex flex-wrap gap-1.5">
              {parsed.amenities.slice(0, 10).map((f) => (
                <span key={f} className="px-2.5 py-1 rounded-lg bg-[#F2F9F7] border border-[#0B3B2E]/20 text-[11px] font-bold text-[#0B3B2E]">
                  {f}
                </span>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="border-t-2 border-[#0B3B2E] pt-3 flex items-center justify-between text-xs text-slate-600">
          <div>
            <strong>Property Bank Real Estate (Asif Sadiq)</strong> • {address}
          </div>
          <div className="font-bold text-[#0B3B2E]">WhatsApp: {phone}</div>
        </div>
      </div>
    );
  }
);

PropertyA4Flyer.displayName = 'PropertyA4Flyer';
export default PropertyA4Flyer;
