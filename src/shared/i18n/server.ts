import 'server-only';
import { cookies, headers } from 'next/headers';
import { messages } from '@/messages';
import { createT, DEFAULT_LOCALE, isLocale, LOCALE_COOKIE, type Locale } from './config';

/** Cookie first, then the browser's language, then Turkish. */
export async function getLocale(): Promise<Locale> {
  const fromCookie = (await cookies()).get(LOCALE_COOKIE)?.value;
  if (isLocale(fromCookie)) return fromCookie;
  const accept = (await headers()).get('accept-language')?.slice(0, 2).toLowerCase();
  return isLocale(accept) ? accept : DEFAULT_LOCALE;
}

export async function getT() {
  const locale = await getLocale();
  return { t: createT(messages[locale]), locale };
}
