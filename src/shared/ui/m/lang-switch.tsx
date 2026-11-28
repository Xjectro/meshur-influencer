'use client';

import { Globe } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useTransition } from 'react';
import { setLocale } from '@/shared/i18n/actions';
import { useLocale } from '@/shared/i18n/client';

export function LangSwitch() {
  const locale = useLocale();
  const router = useRouter();
  const [pending, start] = useTransition();
  const next = locale === 'tr' ? 'en' : 'tr';
  return (
    <button
      type="button"
      disabled={pending}
      onClick={() => start(async () => { await setLocale(next); router.refresh(); })}
      className="inline-flex h-9 items-center gap-1.5 rounded-full px-3 text-[13px] font-semibold text-muted-foreground transition hover:bg-secondary hover:text-foreground"
      aria-label="Language"
    >
      <Globe className="size-4" />
      {locale.toUpperCase()}
    </button>
  );
}
