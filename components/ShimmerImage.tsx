'use client';

import React, { useState } from 'react';
import { Building2 } from 'lucide-react';
import { cn } from '@/lib/utils';

interface ShimmerImageProps {
  src?: string;
  alt: string;
  className?: string;
  wrapperClassName?: string;
  priority?: boolean;
}

/**
 * Professional flash/shimmer loading image component with graceful fallback
 */
export default function ShimmerImage({
  src,
  alt,
  className,
  wrapperClassName,
  priority = false,
}: ShimmerImageProps) {
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <div
        className={cn(
          'relative flex flex-col items-center justify-center bg-gradient-to-br from-emeraldDeep-50 to-stoneCream-200 text-emeraldDeep-700/50',
          wrapperClassName
        )}
      >
        <Building2 className="w-8 h-8 mb-1 opacity-60" />
        <span className="text-[10px] font-bold uppercase tracking-wider opacity-70">Property Bank</span>
      </div>
    );
  }

  return (
    <div className={cn('relative overflow-hidden bg-stoneCream-200', wrapperClassName)}>
      {!priority && !loaded && (
        <div
          aria-hidden="true"
          className="absolute inset-0 shimmer-flash z-10 pointer-events-none"
        />
      )}
      <img
        src={src}
        alt={alt}
        loading={priority ? 'eager' : 'lazy'}
        decoding="async"
        fetchPriority={priority ? 'high' : 'auto'}
        onLoad={() => setLoaded(true)}
        onError={() => {
          setFailed(true);
          setLoaded(true);
        }}
        className={cn(
          'w-full h-full object-cover transition-opacity duration-200',
          priority || loaded ? 'opacity-100' : 'opacity-0',
          className
        )}
      />
    </div>
  );
}
