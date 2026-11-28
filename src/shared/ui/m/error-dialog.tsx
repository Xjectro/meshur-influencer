'use client';

import { CircleAlert, TriangleAlert } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useT } from '@/shared/i18n/client';
import {
  AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription,
  AlertDialogFooter, AlertDialogHeader, AlertDialogTitle,
} from '@/shared/ui/primitives/alert-dialog';

type Req =
  | { kind: 'error'; code?: string; message?: string }
  | { kind: 'confirm'; message: string; confirmLabel?: string; danger?: boolean; resolve: (ok: boolean) => void };
const EVENT = 'meshur:alert';
/** Codes whose API message is a useful detail under the translated text. */
const DETAIL = new Set(['PAYMENT_PROVIDER_ERROR', 'PRODUCT_FIELDS_INVALID']);

/** Shows an error in the app-wide alert dialog. `code` is an API error code (translated), `message` the fallback/detail. */
export function showError(code?: string, message?: string) {
  window.dispatchEvent(new CustomEvent<Req>(EVENT, { detail: { kind: 'error', code, message } }));
}

/** Asks for confirmation in the app-wide alert dialog (replaces window.confirm). */
export function confirmDialog(message: string, opts?: { confirmLabel?: string; danger?: boolean }) {
  return new Promise<boolean>((resolve) => {
    window.dispatchEvent(new CustomEvent<Req>(EVENT, { detail: { kind: 'confirm', message, ...opts, resolve } }));
  });
}

/** App-wide alert dialog host — every error and confirmation goes through here, never toasts or browser dialogs. */
export function ErrorDialog() {
  const t = useT();
  const [req, setReq] = useState<Req | null>(null);
  useEffect(() => {
    const on = (e: Event) => setReq((e as CustomEvent<Req>).detail);
    window.addEventListener(EVENT, on);
    return () => window.removeEventListener(EVENT, on);
  }, []);

  const close = (ok: boolean) => {
    if (req?.kind === 'confirm') req.resolve(ok);
    setReq(null);
  };

  let icon = <CircleAlert className="size-7" />, title = t('errors.title'), text = '', detail: string | null = null;
  if (req?.kind === 'error') {
    const key = `errors.${req.code}`;
    const known = !!req.code && t(key) !== key;
    text = known ? t(key) : (req.message ?? t('errors.GENERIC'));
    detail = known && req.code && DETAIL.has(req.code) && req.message ? req.message.replace(/^iyzico:\s*/i, '') : null;
  } else if (req?.kind === 'confirm') {
    icon = <TriangleAlert className="size-7" />;
    title = req.message;
    text = t('errors.confirmText');
  }

  return (
    <AlertDialog open={!!req} onOpenChange={(o) => !o && close(false)}>
      <AlertDialogContent className="z-[100] gap-0 rounded-2xl border-border bg-card p-6 sm:max-w-sm">
        <AlertDialogHeader className="items-center">
          <span className={req?.kind === 'confirm' && !req.danger ? 'grid size-14 place-items-center rounded-full bg-accent text-primary' : 'grid size-14 place-items-center rounded-full bg-destructive/10 text-destructive'}>{icon}</span>
          <AlertDialogTitle className="mt-2 text-[17px]">{title}</AlertDialogTitle>
          <AlertDialogDescription className="text-[14px] leading-relaxed text-muted-foreground">{text}</AlertDialogDescription>
        </AlertDialogHeader>
        {detail && <p className="mt-3 rounded-lg bg-secondary px-3 py-2 text-center text-[12.5px] whitespace-pre-line text-muted-foreground">{detail}</p>}
        <AlertDialogFooter className="mt-5 gap-2">
          <AlertDialogAction onClick={() => close(true)}
            className={req?.kind === 'confirm' && req.danger ? 'h-11 rounded-xl bg-destructive text-[14.5px] text-primary-foreground hover:bg-destructive/90' : 'h-11 rounded-xl text-[14.5px]'}>
            {req?.kind === 'confirm' ? (req.confirmLabel ?? t('common.confirm')) : t('errors.ok')}
          </AlertDialogAction>
          {req?.kind === 'confirm' && <AlertDialogCancel className="h-11 rounded-xl text-[14.5px]">{t('common.cancel')}</AlertDialogCancel>}
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
