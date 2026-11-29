'use client';

import { useState, useTransition } from 'react';
import { useT } from '@/shared/i18n/client';
import { toast } from '@/shared/ui/m/toast';
import { respondCollab } from './actions';

export function Respond({ id }: { id: string }) {
  const t = useT();
  const [reply, setReply] = useState('');
  const [busy, start] = useTransition();
  const go = (action: 'accept' | 'decline') => start(async () => {
    const r = await respondCollab(id, action, reply || undefined);
    if (r?.error) toast.error(r.message ?? ''); else toast.success(action === 'accept' ? t('collab.accepted') : t('collab.declined'));
  });
  return (
    <div className="mt-3 space-y-2">
      <input value={reply} onChange={(e) => setReply(e.target.value)} maxLength={500} placeholder={t('collab.replyPh')} className="m-input h-10 w-full" />
      <div className="flex gap-2">
        <button type="button" disabled={busy} onClick={() => go('accept')} className="h-9 rounded-full bg-primary px-4 text-[13px] font-semibold text-primary-foreground disabled:opacity-50">{t('collab.accept')}</button>
        <button type="button" disabled={busy} onClick={() => go('decline')} className="h-9 rounded-full bg-secondary px-4 text-[13px] font-semibold hover:bg-accent disabled:opacity-50">{t('collab.decline')}</button>
      </div>
    </div>
  );
}
