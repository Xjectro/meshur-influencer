'use client';

import { Check, Copy } from 'lucide-react';
import { useState } from 'react';
import { useT } from '@/shared/i18n/client';

/** Read-only value with a copy button (referral link, profile link). */
export function CopyField({ label, value }: { label: string; value: string }) {
  const t = useT();
  const [done, setDone] = useState(false);
  return (
    <div>
      <span className="m-label">{label}</span>
      <div className="flex gap-2">
        <input readOnly value={value} onFocus={(e) => e.currentTarget.select()} className="m-input h-10 min-w-0 flex-1 font-mono text-[13px]" />
        <button type="button" onClick={() => { void navigator.clipboard.writeText(value); setDone(true); setTimeout(() => setDone(false), 1500); }}
          className="flex h-10 shrink-0 items-center gap-1.5 rounded-xl bg-primary px-3.5 text-[13px] font-semibold text-primary-foreground hover:brightness-105">
          {done ? <Check className="size-4" /> : <Copy className="size-4" />}<span className="hidden sm:inline">{t(done ? 'dash.copied' : 'dash.copy')}</span>
        </button>
      </div>
    </div>
  );
}
