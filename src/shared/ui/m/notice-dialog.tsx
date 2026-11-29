'use client';

import { Check, CheckCircle2, CircleAlert, Copy, Info } from 'lucide-react';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { useT } from '@/shared/i18n/client';
import { cn } from '@/shared/lib/utils';
import {
  AlertDialog, AlertDialogAction, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle,
} from '@/shared/ui/primitives/alert-dialog';
import { type Notice, NOTICE_EVENT } from './toast';

const TONE = {
  success: { icon: CheckCircle2, ring: 'bg-success/10 text-success' },
  error: { icon: CircleAlert, ring: 'bg-destructive/10 text-destructive' },
  info: { icon: Info, ring: 'bg-accent text-primary' },
} as const;

/** App-wide notice dialog: every success / error / info message (formerly toasts) shows here. */
export function NoticeDialog() {
  const t = useT();
  const [n, setN] = useState<Notice | null>(null);
  const [copied, setCopied] = useState(false);
  useEffect(() => {
    const on = (e: Event) => { setCopied(false); setN((e as CustomEvent<Notice>).detail); };
    window.addEventListener(NOTICE_EVENT, on);
    return () => window.removeEventListener(NOTICE_EVENT, on);
  }, []);
  const tone = TONE[n?.tone ?? 'info'];
  const Icon = tone.icon;
  return (
    <AlertDialog open={!!n} onOpenChange={(o) => !o && setN(null)}>
      <AlertDialogContent className="z-[100] gap-0 rounded-2xl border-border bg-card p-6 sm:max-w-sm">
        <AlertDialogHeader className="items-center text-center">
          <span className={cn('grid size-14 place-items-center rounded-full', tone.ring)}><Icon className="size-7" /></span>
          <AlertDialogTitle className="mt-2 text-[17px]">{n?.title}</AlertDialogTitle>
          {n?.description ? <AlertDialogDescription className="text-[14px] leading-relaxed text-muted-foreground">{n.description}</AlertDialogDescription> : <AlertDialogDescription className="sr-only">{n?.title}</AlertDialogDescription>}
        </AlertDialogHeader>
        {n?.copy && (
          <button type="button" onClick={() => { void navigator.clipboard.writeText(n.copy!); setCopied(true); }}
            className="mt-4 flex items-center justify-center gap-2 rounded-xl border border-dashed border-primary/50 bg-accent/40 px-4 py-3 font-mono text-[18px] font-bold tracking-wide">
            {n.copy}{copied ? <Check className="size-4 text-success" /> : <Copy className="size-4 text-muted-foreground" />}
          </button>
        )}
        <AlertDialogFooter className="mt-5 gap-2">
          {n?.action && <Link href={n.action.href} onClick={() => setN(null)} className="inline-flex h-11 items-center justify-center rounded-xl border border-border text-[14.5px] font-semibold hover:bg-secondary">{n.action.label}</Link>}
          <AlertDialogAction onClick={() => setN(null)} className="h-11 rounded-xl text-[14.5px]">{t('errors.ok')}</AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
