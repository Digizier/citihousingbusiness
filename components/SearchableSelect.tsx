'use client';

import React, { useState, useRef, useEffect } from 'react';
import { ChevronDown, Search, Check } from 'lucide-react';
import { cn } from '@/lib/utils';

interface SearchableSelectProps {
  value: string;
  onChange: (val: string) => void;
  options: string[];
  placeholder?: string;
  searchPlaceholder?: string;
  className?: string;
  allowCustom?: boolean;
  dark?: boolean;
}

export default function SearchableSelect({
  value,
  onChange,
  options,
  placeholder = 'Select option...',
  searchPlaceholder = 'Type to search...',
  className,
  allowCustom = false,
  dark = false,
}: SearchableSelectProps) {
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState('');
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onOutside = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener('mousedown', onOutside);
    return () => document.removeEventListener('mousedown', onOutside);
  }, []);

  const filtered = options.filter((o) => o.toLowerCase().includes(search.toLowerCase()));
  const trimmedSearch = search.trim();
  const showCustomAdd =
    allowCustom &&
    trimmedSearch.length > 0 &&
    !options.some((o) => o.toLowerCase() === trimmedSearch.toLowerCase());

  return (
    <div ref={ref} className={cn('relative', className)}>
      <button
        type="button"
        onClick={() => setOpen((p) => !p)}
        className={cn(
          'w-full flex items-center justify-between gap-2 rounded-xl px-3.5 py-2.5 text-xs font-semibold transition-colors text-left min-h-[40px] border',
          dark
            ? 'bg-slate-950 border-slate-700 text-white hover:border-brassGold-500'
            : 'bg-stoneCream-50 border-stoneCream-200 text-emeraldDeep-950 hover:border-brassGold-500'
        )}
      >
        <span className="truncate">{value || placeholder}</span>
        <ChevronDown
          className={cn(
            'w-4 h-4 flex-shrink-0 transition-transform',
            dark ? 'text-slate-400' : 'text-emeraldDeep-700',
            open && 'rotate-180'
          )}
        />
      </button>

      {open && (
        <div
          className={cn(
            'absolute left-0 right-0 top-full mt-1.5 z-50 rounded-2xl shadow-xl overflow-hidden border',
            dark ? 'bg-slate-900 border-slate-700' : 'bg-white border-stoneCream-200'
          )}
        >
          <div
            className={cn(
              'p-2 border-b flex items-center gap-2',
              dark ? 'border-slate-800 bg-slate-950' : 'border-stoneCream-100 bg-stoneCream-50'
            )}
          >
            <Search className={cn('w-3.5 h-3.5', dark ? 'text-slate-400' : 'text-emeraldDeep-700')} />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={searchPlaceholder}
              className={cn(
                'w-full bg-transparent text-xs focus:outline-none',
                dark ? 'text-white placeholder:text-slate-500' : 'text-emeraldDeep-950'
              )}
            />
          </div>
          <div className="max-h-56 overflow-y-auto p-1">
            {showCustomAdd && (
              <button
                type="button"
                onClick={() => {
                  onChange(trimmedSearch);
                  setOpen(false);
                  setSearch('');
                }}
                className={cn(
                  'w-full flex items-center justify-between px-3 py-2 rounded-lg text-xs text-left font-bold mb-1',
                  dark ? 'bg-brassGold-500/20 text-brassGold-300 hover:bg-brassGold-500/30' : 'bg-brassGold-50 text-emeraldDeep-900'
                )}
              >
                <span>Use &ldquo;{trimmedSearch}&rdquo;</span>
              </button>
            )}
            {filtered.length === 0 && !showCustomAdd ? (
              <div className="px-3 py-2 text-xs text-slate-500">No match found</div>
            ) : (
              filtered.map((opt) => (
                <button
                  key={opt}
                  type="button"
                  onClick={() => {
                    onChange(opt);
                    setOpen(false);
                    setSearch('');
                  }}
                  className={cn(
                    'w-full flex items-center justify-between px-3 py-2 rounded-lg text-xs text-left transition-colors',
                    value === opt
                      ? 'bg-brassGold-500 text-slate-950 font-bold'
                      : dark
                      ? 'text-slate-200 hover:bg-slate-800'
                      : 'text-slate-700 hover:bg-stoneCream-100'
                  )}
                >
                  <span className="truncate">{opt}</span>
                  {value === opt && <Check className="w-3.5 h-3.5 flex-shrink-0" />}
                </button>
              ))
            )}
          </div>
        </div>
      )}
    </div>
  );
}
