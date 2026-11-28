export const LOCALES = ['tr', 'en'] as const;
export type Locale = (typeof LOCALES)[number];
export const DEFAULT_LOCALE: Locale = 'tr';
export const LOCALE_COOKIE = 'locale';
export const LANG_TAG: Record<Locale, string> = { tr: 'tr-TR', en: 'en-US' };
export const LANGUAGE_NAME: Record<Locale, string> = { tr: 'Türkçe', en: 'English' };

export function isLocale(v: unknown): v is Locale {
  return (LOCALES as readonly unknown[]).includes(v);
}

type Dict = { [k: string]: string | Dict };

/** `t('a.b', { n: 1 })` — dotted keys, `{name}` placeholders, falls back to the key. */
export function createT(dict: Dict) {
  return (key: string, vars?: Record<string, string | number>): string => {
    let cur: string | Dict | undefined = dict;
    for (const part of key.split('.')) cur = typeof cur === 'object' ? cur[part] : undefined;
    let out = typeof cur === 'string' ? cur : key;
    if (vars) for (const [k, v] of Object.entries(vars)) out = out.replaceAll(`{${k}}`, String(v));
    return out;
  };
}
export type T = ReturnType<typeof createT>;

/**
 * Languages content is written product/store content in. Adding a language = one line here (+ the API's
 * SUPPORTED_LOCALES). The first `required` one must always be filled; the rest are optional translations.
 */
export const CONTENT_LOCALES: { code: string; name: string; required?: boolean }[] = [
  { code: 'tr', name: 'Türkçe', required: true },
  { code: 'en', name: 'English' },
];
export const REQUIRED_LOCALE = CONTENT_LOCALES.find((l) => l.required)?.code ?? 'tr';
export type Localized = Record<string, string>;
/** Drops empty translations so the API only receives what was written. */
export const compact = (v: Localized): Localized => Object.fromEntries(Object.entries(v).filter(([, s]) => s.trim()));
