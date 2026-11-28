import { Banknote, CheckCircle2, Clock, Hourglass, Wallet as WalletIcon } from 'lucide-react';
import { requestPayout, saveIban } from '@/features/creator/actions';
import { apiOr } from '@/services/http/api';
import { date, money } from '@/shared/lib/format';
import type { Payout, Wallet } from '@/shared/types';
import Link from 'next/link';
import { getT } from '@/shared/i18n/server';
import { cn } from '@/shared/lib/utils';
import { Flag } from '@/shared/ui/m/flag';
import { ActionForm } from '@/shared/ui/m/action-form';
import { Badge, type Tone } from '@/shared/ui/m/badge';
import { Card, Empty, PageHeader } from '@/shared/ui/m/card';
import { Field } from '@/shared/ui/m/field';
import { Submit } from '@/shared/ui/m/submit';

const TONE: Record<Payout['status'], Tone> = { requested: 'orange', approved: 'blue', paid: 'green', rejected: 'red' };

/** Balance (withdrawable / waiting for the return window / in progress / paid), payout request and history. */
export default async function WalletPage({ searchParams }: { searchParams: Promise<{ currency?: string }> }) {
  const { t, locale } = await getT();
  const sp = await searchParams;
  const currency = /^[A-Z]{3}$/.test(sp.currency ?? '') ? sp.currency! : 'TRY';
  const w = await apiOr<Wallet | null>('/influencer/wallet', null, { query: { currency } });
  if (!w) return <PageHeader title={t('errors.NETWORK')} />;
  const m = (n: number, c = currency) => money(n, locale, c);
  // Orders abroad pay out in that country's currency: one balance per currency.
  const FLAG: Record<string, string> = { TRY: 'TR', USD: 'US', EUR: 'EU', GBP: 'GB' };
  const tiles: [string, number, string, React.ReactNode, string][] = [
    [t('wallet.available'), w.available, t('wallet.availableHint'), <WalletIcon key="a" />, 'bg-success/10 text-success'],
    [t('wallet.pending'), w.pending, t('wallet.pendingHint', { n: w.holdDays }), <Hourglass key="p" />, 'bg-accent text-primary'],
    [t('wallet.inProgress'), w.inProgress, t('wallet.inProgressHint'), <Clock key="i" />, 'bg-info/10 text-info'],
    [t('wallet.paid'), w.paid, t('wallet.paidHint'), <CheckCircle2 key="d" />, 'bg-secondary text-muted-foreground'],
  ];
  const open = w.payouts.some((p) => p.status === 'requested' && (p.currency ?? 'TRY') === currency);
  return (
    <>
      <PageHeader title={t('wallet.title')} subtitle={t('wallet.subtitle')} />
      {w.balances.length > 1 && (
        <div className="mb-3 flex flex-wrap gap-2">
          {w.balances.map((b) => (
            <Link key={b.currency} href={`/wallet?currency=${b.currency}`}
              className={cn('flex items-center gap-2.5 rounded-2xl border px-3.5 py-2', b.currency === currency ? 'border-primary bg-primary/5' : 'border-border bg-card hover:bg-secondary')}>
              <Flag code={FLAG[b.currency] ?? 'TR'} />
              <span className="leading-tight">
                <span className="block text-[12px] font-semibold text-muted-foreground">{b.currency}</span>
                <span className="block text-[14px] font-bold">{m(b.available, b.currency)}</span>
              </span>
            </Link>
          ))}
        </div>
      )}
      <div className="grid grid-cols-2 gap-2.5 sm:gap-3 xl:grid-cols-4">
        {tiles.map(([label, v, hint, icon, cls]) => (
          <div key={label} className="m-card min-w-0 p-4">
            <div className="flex items-center gap-2.5"><span className={`grid size-9 place-items-center rounded-xl [&_svg]:size-[18px] ${cls}`}>{icon}</span><span className="truncate text-[13px] font-medium text-muted-foreground">{label}</span></div>
            <p className="mt-3 truncate text-[22px] leading-none font-bold">{m(v)}</p>
            <p className="mt-1.5 text-[11.5px] text-muted-foreground">{hint}</p>
          </div>
        ))}
      </div>

      <div className="mt-3 grid grid-cols-1 gap-3 lg:grid-cols-3">
        <div className="min-w-0 space-y-3 lg:col-span-2">
          <Card title={t('wallet.history')} padded={false}>
            {w.payouts.length ? (
              <ul className="divide-y divide-border">{w.payouts.map((p) => (
                <li key={p.id} className="flex flex-wrap items-center gap-3 px-4 py-3 sm:px-5">
                  <span className="grid size-10 place-items-center rounded-xl bg-secondary text-muted-foreground"><Banknote className="size-5" /></span>
                  <div className="min-w-0 flex-1">
                    <p className="text-[15px] font-semibold">{m(p.amount, p.currency ?? 'TRY')}</p>
                    <p className="text-[12px] text-muted-foreground">{date(p.createdAt, locale, true)} · {p.iban.replace(/(.{4})/g, '$1 ').trim().replace(/^(.{7}).*(.{7})$/, '$1 •••• $2')}</p>
                    {p.note && <p className="mt-0.5 text-[12px] text-muted-foreground">{p.note}</p>}
                  </div>
                  <Badge tone={TONE[p.status]}>{t(`wallet.status.${p.status}`)}</Badge>
                </li>
              ))}</ul>
            ) : <Empty icon={<Banknote />} title={t('wallet.noPayouts')} text={t('wallet.noPayoutsText')} />}
          </Card>
          <p className="px-1 text-[12px] leading-relaxed text-muted-foreground">{t('wallet.rules', { n: w.holdDays, min: m(w.minPayout) })}</p>
        </div>

        <div className="min-w-0 space-y-3">
          <Card title={t('wallet.request')}>
            {w.iban ? (
              <ActionForm action={requestPayout} className="space-y-3" success={t('wallet.requested')} resetOnSuccess>
                <input type="hidden" name="currency" value={currency} />
                <Field name="amount" type="number" step="0.01" min={w.minPayout} max={w.available} label={t('wallet.amount')} defaultValue={w.available >= w.minPayout ? w.available : ''}
                  hint={t('wallet.amountHint', { max: m(w.available), min: m(w.minPayout) })} required disabled={open || w.available < w.minPayout} />
                <Submit className="w-full" disabled={open || w.available < w.minPayout}>{t('wallet.requestBtn')}</Submit>
                {open && <p className="text-[12px] text-muted-foreground">{t('wallet.openRequest')}</p>}
                {!open && w.available < w.minPayout && <p className="text-[12px] text-muted-foreground">{t('wallet.belowMin', { min: m(w.minPayout) })}</p>}
              </ActionForm>
            ) : <p className="text-[13px] text-muted-foreground">{t('wallet.ibanFirst')}</p>}
          </Card>
          <Card title={t('wallet.bank')}>
            <ActionForm action={saveIban} className="space-y-3" success={t('wallet.ibanSaved')}>
              <Field name="ibanHolder" label={t('wallet.holder')} defaultValue={w.ibanHolder} required minLength={3} maxLength={80} />
              <Field name="iban" label="IBAN" defaultValue={w.iban} required placeholder="TR00 0000 0000 0000 0000 0000 00" pattern="\s*[Tt][Rr](\s*\d){24}\s*" />
              <Submit variant="secondary" className="w-full">{t('common.save')}</Submit>
            </ActionForm>
          </Card>
        </div>
      </div>
    </>
  );
}
