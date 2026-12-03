import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { HINGLISH_SYNONYMS } from './constants';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatPKRPrice(price: number): string {
  if (!price || isNaN(price)) return 'Confirm Rate';

  if (price >= 10000000) {
    const crore = price / 10000000;
    return `${crore % 1 === 0 ? crore : crore.toFixed(2)} Crore`;
  } else if (price >= 100000) {
    const lac = price / 100000;
    return `${lac % 1 === 0 ? lac : lac.toFixed(2)} Lac`;
  } else if (price >= 1000) {
    const thousand = price / 1000;
    return `${thousand % 1 === 0 ? thousand : thousand.toFixed(1)} Thousand`;
  }
  return price.toLocaleString('en-PK');
}

export function formatNumber(val: number): string {
  return (val || 0).toLocaleString('en-PK');
}

export function slugify(text: string): string {
  return text
    .toString()
    .toLowerCase()
    .trim()
    .replace(/\s+/g, '-')
    .replace(/[^\w\-]+/g, '')
    .replace(/\-\-+/g, '-')
    .replace(/^-+/, '')
    .replace(/-+$/, '');
}

export function normalizeWhatsAppNumber(phone?: string): string {
  const digits = (phone || '923028658450').replace(/[^0-9]/g, '');
  if (!digits) return '923028658450';
  if (digits.startsWith('03') && digits.length >= 10) return `92${digits.slice(1)}`;
  if (digits.startsWith('92')) return digits;
  return '923028658450';
}

export function buildWhatsAppHref(message: string, phone?: string): string {
  const wa = normalizeWhatsAppNumber(phone);
  return `https://wa.me/${wa}?text=${encodeURIComponent(message)}`;
}

/**
 * Expands Pakistani Hinglish / Roman-Urdu search tokens into matching search terms
 */
export function expandHinglishQuery(rawQuery: string): string[] {
  const cleaned = rawQuery.toLowerCase().trim();
  if (!cleaned) return [];
  const tokens = cleaned.split(/\s+/).filter(Boolean);
  const terms = new Set<string>([cleaned, ...tokens]);

  for (const token of tokens) {
    if (HINGLISH_SYNONYMS[token]) {
      HINGLISH_SYNONYMS[token].forEach((syn) => terms.add(syn));
    }
    // Check partial key match for common spelling variants
    for (const [k, syns] of Object.entries(HINGLISH_SYNONYMS)) {
      if (k.startsWith(token) && token.length >= 3) {
        terms.add(k);
        syns.forEach((s) => terms.add(s));
      }
    }
  }
  return Array.from(terms);
}
