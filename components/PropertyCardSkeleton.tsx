import React from 'react';

export default function PropertyCardSkeleton({ compact = false }: { compact?: boolean }) {
  return (
    <div className="bg-white border border-stoneCream-200 rounded-2xl overflow-hidden shadow-sm">
      <div className={compact ? 'aspect-[4/3] shimmer-flash' : 'aspect-[16/10] shimmer-flash'} />
      <div className={compact ? 'p-3 space-y-2' : 'p-4 space-y-3'}>
        <div className="h-4 w-2/3 rounded-lg shimmer-flash" />
        <div className="h-3.5 w-full rounded-lg shimmer-flash" />
        <div className="h-3 w-4/5 rounded-lg shimmer-flash" />
        <div className="pt-2 flex gap-2">
          <div className="h-8 flex-1 rounded-xl shimmer-flash" />
          <div className="h-8 flex-1 rounded-xl shimmer-flash" />
        </div>
      </div>
    </div>
  );
}
