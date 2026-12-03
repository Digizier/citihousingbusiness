'use client';

import React from 'react';
import { Property, SiteSettings } from '@/lib/types';
import { BUSINESS_IDENTITY } from '@/lib/constants';

interface PropertyA4GalleryPageProps {
  property: Property;
  images: string[];
  pageNumber: number;
  totalPages: number;
  settings?: SiteSettings | null;
}

const PropertyA4GalleryPage = React.forwardRef<HTMLDivElement, PropertyA4GalleryPageProps>(
  ({ property, images, pageNumber, totalPages, settings }, ref) => {
    const phone = settings?.phones || BUSINESS_IDENTITY.phoneDisplay;

    return (
      <div
        ref={ref}
        style={{ width: '794px', height: '1123px', backgroundColor: '#ffffff', color: '#0f172a' }}
        className="p-8 flex flex-col justify-between font-sans"
      >
        <div>
          <div className="flex items-center justify-between border-b border-slate-200 pb-3 mb-5">
            <div>
              <div className="text-sm font-extrabold text-[#0B3B2E]">{property.title}</div>
              <div className="text-xs text-slate-500">Photo Gallery — Page {pageNumber} of {totalPages}</div>
            </div>
            <div className="text-xs font-bold text-[#B58938]">Property Bank • {phone}</div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {images.map((img, i) => (
              <div key={`${img}-${i}`} className="h-[420px] rounded-xl overflow-hidden border border-slate-200 bg-slate-100">
                <img src={img} alt={`${property.title} photo ${i + 1}`} crossOrigin="anonymous" className="w-full h-full object-cover" />
              </div>
            ))}
          </div>
        </div>

        <div className="border-t border-slate-200 pt-3 flex items-center justify-between text-[11px] text-slate-500">
          <span>citihousingbusiness.com — {BUSINESS_IDENTITY.disclaimer}</span>
          <span>Call / WhatsApp: {phone}</span>
        </div>
      </div>
    );
  }
);

PropertyA4GalleryPage.displayName = 'PropertyA4GalleryPage';
export default PropertyA4GalleryPage;
