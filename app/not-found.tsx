'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import PropertyDetailClient from '@/components/PropertyDetailClient';

export default function NotFoundPage() {
  const [dynamicPropSlug, setDynamicPropSlug] = useState<string | null>(null);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const match = window.location.pathname.match(/^\/property\/([^/]+)\/?$/);
      if (match && match[1]) {
        setDynamicPropSlug(decodeURIComponent(match[1]));
      }
    }
  }, []);

  if (dynamicPropSlug) {
    return <PropertyDetailClient slug={dynamicPropSlug} />;
  }

  return (
    <div className="max-w-2xl mx-auto px-4 py-16 text-center space-y-4">
      <div className="text-5xl font-black text-brassGold-500">404</div>
      <h1 className="font-serif text-2xl sm:text-3xl font-bold text-emeraldDeep-950">
        Page Not Found
      </h1>
      <p className="text-sm text-slate-600">
        The requested page could not be found. Browse live Citi Housing Faisalabad plots, houses, or block rates below.
      </p>
      <div className="flex flex-wrap justify-center gap-3 pt-2">
        <Link href="/" prefetch={false} className="px-5 py-2.5 rounded-xl bg-emeraldDeep-800 text-white text-xs font-bold">
          Back to Homepage
        </Link>
        <Link href="/plots-for-sale-citi-housing-faisalabad/" prefetch={false} className="px-5 py-2.5 rounded-xl bg-stoneCream-200 text-emeraldDeep-950 text-xs font-bold">
          Browse Plots
        </Link>
      </div>
    </div>
  );
}
