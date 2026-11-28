'use client';

import { useT } from '@/shared/i18n/client';
import type { ActionState } from '@/shared/lib/form';

/** Shows an action's error (translated from its API error code) or success message. */
export function FormMessage({ state }: { state: ActionState }) {
  const t = useT();
  if (!state) return null;
  if (state.error) {
    const key = `errors.${state.error}`;
    const text = t(key);
    return <p className="rounded-xl bg-destructive/10 px-3.5 py-2.5 text-sm text-destructive">{text === key ? state.message ?? t('errors.GENERIC') : text}</p>;
  }
  if (state.message) return <p className="rounded-xl bg-success/10 px-3.5 py-2.5 text-sm text-success">{state.message}</p>;
  return null;
}
