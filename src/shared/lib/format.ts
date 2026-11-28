import type { Locale } from '@/shared/i18n/config';
import { LANG_TAG } from '@/shared/i18n/config';
import type { L } from '@/shared/types';

export function loc(v: L | undefined | null, locale: Locale) {
  if (!v) return '';
  return (locale === 'en' && v.en) || v.tr;
}

export function money(value: number, locale: Locale = 'tr', currency = 'TRY') {
  return new Intl.NumberFormat(LANG_TAG[locale], { style: 'currency', currency, maximumFractionDigits: 2 }).format(value ?? 0);
}

export function compact(value: number, locale: Locale = 'tr') {
  return new Intl.NumberFormat(LANG_TAG[locale], { notation: 'compact', maximumFractionDigits: 1 }).format(value ?? 0);
}

export function date(value: string | Date | undefined, locale: Locale = 'tr', withTime = false) {
  if (!value) return '';
  return new Intl.DateTimeFormat(LANG_TAG[locale], {
    day: 'numeric', month: 'short', year: 'numeric', ...(withTime ? { hour: '2-digit', minute: '2-digit' } : {}),
  }).format(new Date(value));
}

export function discountPct(price: number, compareAt?: number) {
  return compareAt && compareAt > price ? Math.round(((compareAt - price) / compareAt) * 100) : 0;
}
