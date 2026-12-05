'use client';

import React, { useState, useEffect, useRef } from 'react';
import { Building2 } from 'lucide-react';
import { cn } from '@/lib/utils';

interface ShimmerImageProps {
  src?: string;
  alt: string;
  width?: number;
  height?: number;
  className?: string;
  wrapperClassName?: string;
  priority?: boolean;
}

/**
 * Hydration-safe image component: never traps SSR/cached images at opacity-0.
 */
export default function ShimmerImage({
  src,
  alt,
  width,
  height,
  className,
  wrapperClassName,
  priority = false,
}: ShimmerImageProps) {
  const imgRef = useRef<HTMLImageElement>(null);
  const [loaded, setLoaded] = useState(priority);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setFailed(false);
    const el = imgRef.current;
    if (el && el.complete && el.naturalWidth > 0) {
      setLoaded(true);
    } else if (priority) {
      setLoaded(true);
    } else {
      setLoaded(false);
    }
  }, [src, priority]);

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
          className="absolute inset-0 shimmer-flash z-0 pointer-events-none"
        />
      )}
      <img
        ref={imgRef}
        src={src}
        alt={alt}
        width={width}
        height={height}
        loading={priority ? 'eager' : 'lazy'}
        decoding="async"
        fetchPriority={priority ? 'high' : 'auto'}
        onLoad={() => setLoaded(true)}
        onError={() => {
          setFailed(true);
          setLoaded(true);
        }}
        className={cn(
          'relative z-10 w-full h-full object-cover opacity-100 transition-transform duration-500',
          className
        )}
      />
    </div>
  );
}
