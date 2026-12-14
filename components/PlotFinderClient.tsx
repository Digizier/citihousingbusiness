'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { Compass } from 'lucide-react';
import { getProperties, DB_EVENTS } from '@/lib/db';
import { Property } from '@/lib/types';
import { CITI_BLOCKS } from '@/lib/constants';
import PropertyCard from './PropertyCard';
import PropertyCardSkeleton from './PropertyCardSkeleton';

export default function PlotFinderClient({ initialItems }: { initialItems: Property[] }) {
  const [selectedBlock, setSelectedBlock] = useState('All Blocks');
  const [selectedSize, setSelectedSize] = useState('');
  const [items, setItems] = useState<Property[]>(initialItems);
  const [loading, setLoading] = useState(false);
  const firstMount = useRef(true);

  const loadMatching = async (silent = false) => {
    if (!silent) setLoading(true);
    try {
      const res = await getProperties({
        block_name: selectedBlock === 'All Blocks' ? undefined : selectedBlock,
        area_size: selectedSize ? Number(selectedSize) : undefined,
        limit: 8,
      });
      setItems(res.data);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const isDefaultMount =
      firstMount.current && selectedBlock === 'All Blocks' && !selectedSize && initialItems.length > 0;
    firstMount.current = false;
    loadMatching(isDefaultMount);
  }, [selectedBlock, selectedSize]);

  useEffect(() => {
    const onUpdated = () => loadMatching(true);
    window.addEventListener(DB_EVENTS.PROPERTIES_UPDATED, onUpdated);
    return () => window.removeEventListener(DB_EVENTS.PROPERTIES_UPDATED, onUpdated);
  }, [selectedBlock, selectedSize]);

  return (
    <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-8 space-y-6">
      <div className="bg-white border border-stoneCream-200 rounded-3xl p-5 sm:p-8 space-y-4">
        <div className="flex items-center gap-2 text-xs font-bold text-emeraldDeep-800">
          <Compass className="w-4 h-4 text-brassGold-600" />
          <span>Interactive Block &amp; Plot Finder</span>
        </div>
        <h1 className="font-serif text-2xl sm:text-3xl font-bold text-emeraldDeep-950">
          Find Plots by Block &amp; Size in Citi Housing Faisalabad
        </h1>
        <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
          Select any sector across Samundri Road (Blocks A–F, Glow Park = B Block Extension, Executive Block, Sports Arena 2-Year Installment) or Sargodha Road (Phase 1 A–G, Phase 2 AA–EE) to inspect matching active listings, or contact Asif Sadiq 24/7 at 0302 8658450 for off-market plots.
        </p>

        <div className="flex flex-wrap gap-2">
          {['All Blocks', ...CITI_BLOCKS.slice(0, 14)].map((b) => (
            <button
              key={b}
              type="button"
              onClick={() => setSelectedBlock(b)}
              className={`min-h-[44px] px-3.5 py-2 rounded-xl text-xs font-bold border transition-colors ${
                selectedBlock === b
                  ? 'bg-emeraldDeep-800 text-white border-emeraldDeep-800'
                  : 'bg-stoneCream-50 text-emeraldDeep-900 border-stoneCream-200 hover:border-brassGold-400'
              }`}
            >
              {b}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap gap-2">
          {[
            { val: '', label: 'All Sizes' },
            { val: '5', label: '5 Marla' },
            { val: '7', label: '7 Marla' },
            { val: '10', label: '10 Marla' },
            { val: '1', label: '1 Kanal' },
          ].map((sz) => (
            <button
              key={sz.label}
              type="button"
              onClick={() => setSelectedSize(sz.val)}
              className={`min-h-[44px] px-4 py-2 rounded-xl text-xs font-bold border ${
                selectedSize === sz.val
                  ? 'bg-brassGold-500 text-emeraldDeep-950 border-brassGold-500'
                  : 'bg-white border-stoneCream-200 text-slate-700'
              }`}
            >
              {sz.label}
            </button>
          ))}
        </div>
      </div>

      {loading ? (
        <div className="space-y-4">
          <h2 className="font-serif text-lg sm:text-xl font-bold text-emeraldDeep-950">
            Searching Matching Citi Housing Plots...
          </h2>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
            {Array.from({ length: 4 }).map((_, i) => <PropertyCardSkeleton key={i} compact />)}
          </div>
        </div>
      ) : items.length === 0 ? (
        <div className="bg-white border border-stoneCream-200 rounded-3xl p-8 text-center space-y-3">
          <h2 className="font-bold text-base text-emeraldDeep-950">No active card in this exact block/size combination</h2>
          <p className="text-xs sm:text-sm text-slate-600 max-w-md mx-auto">
            Property Bank holds daily walk-in owner inventory across all blocks — message 0302 8658450 (24/7 WhatsApp) for exact plots in {selectedBlock}.
          </p>
          <div className="flex flex-wrap justify-center gap-2">
            <button
              type="button"
              onClick={() => {
                setSelectedBlock('All Blocks');
                setSelectedSize('');
              }}
              className="min-h-[44px] px-4 py-2 rounded-xl bg-emeraldDeep-800 text-white text-xs font-bold"
            >
              Show All Blocks
            </button>
            <Link
              href="/citi-housing-faisalabad-block-rates/"
              prefetch={false}
              className="min-h-[44px] inline-flex items-center px-4 py-2 rounded-xl bg-stoneCream-100 text-emeraldDeep-950 text-xs font-bold"
            >
              View Block Rate Table
            </Link>
          </div>
        </div>
      ) : (
        <div className="space-y-4">
          <h2 className="font-serif text-lg sm:text-xl font-bold text-emeraldDeep-950">
            Matching Citi Housing Listings ({items.length})
          </h2>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
            {items.map((p) => <PropertyCard key={p.id} property={p} compact />)}
          </div>
        </div>
      )}
    </div>
  );
}
