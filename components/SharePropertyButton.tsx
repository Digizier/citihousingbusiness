'use client';

import React, { useState } from 'react';
import { Share2, Check, Copy } from 'lucide-react';
import { Property } from '@/lib/types';
import { formatPKRPrice } from '@/lib/utils';

export default function SharePropertyButton({ property }: { property: Property }) {
  const [copied, setCopied] = useState(false);

  const handleShare = async () => {
    const url = typeof window !== 'undefined' ? window.location.href : '';
    const text = `${property.title} — PKR ${formatPKRPrice(property.price)} (${property.area_size} ${property.area_unit}) | Property Bank Real Estate 0302 8658450`;

    if (typeof navigator !== 'undefined' && navigator.share) {
      try {
        await navigator.share({ title: property.title, text, url });
        return;
      } catch {}
    }

    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      await navigator.clipboard.writeText(`${text}\n${url}`);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }
  };

  return (
    <button
      type="button"
      onClick={handleShare}
      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-stoneCream-100 hover:bg-stoneCream-200 text-emeraldDeep-900 font-bold text-xs transition-colors"
    >
      {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Share2 className="w-3.5 h-3.5" />}
      <span>{copied ? 'Link Copied' : 'Share'}</span>
      {!copied && <Copy className="w-3 h-3 opacity-50" />}
    </button>
  );
}
