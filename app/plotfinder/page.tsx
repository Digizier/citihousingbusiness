'use client';

import React, { useState, useEffect } from 'react';
import { Compass } from 'lucide-react';
import { getProperties } from '@/lib/db';
import { Property } from '@/lib/types';
import { CITI_BLOCKS } from '@/lib/constants';
import PropertyCard from '@/components/PropertyCard';
import PropertyCardSkeleton from '@/components/PropertyCardSkeleton';

export default function PlotFinderPage() {
  const [selectedBlock, setSelectedBlock] = useState('All Blocks');
  const [selectedSize, setSelectedSize] = useState('');
  const [items, setItems] = useState<Property[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    getProperties({
      block_name: selectedBlock === 'All Blocks' ? undefined : selectedBlock,
      area_size: selectedSize ? Number(selectedSize) : undefined,
      limit: 8,
    }).then((res) => {
      setItems(res.data);
      setLoading(false);
    });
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
        <div className="flex flex-wrap gap-2">
          {['All Blocks', ...CITI_BLOCKS.slice(0, 10)].map((b) => (
            <button
              key={b}
              type="button"
              onClick={() => setSelectedBlock(b)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition-colors ${
                selectedBlock === b
                  ? 'bg-emeraldDeep-800 text-white border-emeraldDeep-800'
                  : 'bg-stoneCream-50 text-emeraldDeep-900 border-stoneCream-200'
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
              className={`px-3 py-1.5 rounded-lg text-xs font-bold border ${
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

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        {loading
          ? Array.from({ length: 4 }).map((_, i) => <PropertyCardSkeleton key={i} compact />)
          : items.map((p) => <PropertyCard key={p.id} property={p} compact />)}
      </div>
    </div>
  );
}
