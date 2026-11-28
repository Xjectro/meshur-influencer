'use client';

import { createContext, useContext, useMemo } from 'react';
import { messages } from '@/messages';
import { createT, type Locale } from './config';

const Ctx = createContext<Locale>('tr');

export function I18nProvider({ locale, children }: { locale: Locale; children: React.ReactNode }) {
  return <Ctx.Provider value={locale}>{children}</Ctx.Provider>;
}

export function useLocale() {
  return useContext(Ctx);
}

export function useT() {
  const locale = useContext(Ctx);
  return useMemo(() => createT(messages[locale]), [locale]);
}
