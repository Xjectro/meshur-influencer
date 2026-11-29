'use client';

import { useActionState, useEffect, useRef } from 'react';
import { toast } from '@/shared/ui/m/toast';
import { showError } from './error-dialog';
import type { ActionState } from '@/shared/lib/form';
import { useT } from '@/shared/i18n/client';

/** A form bound to a server action; shows a toast with the (translated) result. */
export function ActionForm({ action, children, className, success, resetOnSuccess, onDone, id }: {
  id?: string;
  action: (prev: ActionState, fd: FormData) => Promise<ActionState>;
  children: React.ReactNode;
  className?: string;
  success?: string;
  resetOnSuccess?: boolean;
  onDone?: () => void;
}) {
  const t = useT();
  const [state, run] = useActionState(action, null);
  const ref = useRef<HTMLFormElement>(null);
  useEffect(() => {
    if (!state) return;
    if (state.error) {
      showError(state.error, state.message);
    } else if (state.ok) {
      toast.success(state.message ?? success ?? t('common.saved'));
      if (resetOnSuccess) ref.current?.reset();
      onDone?.();
    }
  }, [state]); // eslint-disable-line react-hooks/exhaustive-deps
  return <form ref={ref} id={id} action={run} className={className}>{children}</form>;
}
