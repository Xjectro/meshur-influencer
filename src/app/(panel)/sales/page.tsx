import { Clapperboard, Link2, ShoppingBag, Tag } from 'lucide-react';
import { apiOr } from '@/services/http/api';
import { date, money } from '@/shared/lib/format';
import type { Paged, ReferredOrder } from '@/shared/types';
import { getT } from '@/shared/i18n/server';
import { StatusBadge } from '@/shared/ui/m/badge';
import { Card, Empty, PageHeader } from '@/shared/ui/m/card';
import { Pager } from '@/shared/ui/m/pager';

const EMPTY: Paged<ReferredOrder> = { items: [], meta: { page: 1, limit: 20, totalItems: 0, totalPages: 0, hasNextPage: false, hasPreviousPage: false } };

export default async function Sales({ searchParams }: { searchParams: Promise<Record<string, string | undefined>> }) {
  const sp = await searchParams;
  const { t, locale } = await getT();
  const data = await apiOr<Paged<ReferredOrder>>('/influencer/orders', EMPTY, { query: { page: sp.page, limit: 20 } });
  const m = (n: number) => money(n, locale);
  const source = (o: ReferredOrder) => (
    <span className="inline-flex items-center gap-1 text-[12px] text-muted-foreground">{o.via === 'code' ? <Tag className="size-3.5" /> : o.postId ? <Clapperboard className="size-3.5" /> : <Link2 className="size-3.5" />}{t(o.via === 'code' ? 'sales.fromCode' : o.postId ? 'sales.fromVideo' : 'sales.fromLink')}</span>
  );
  return (
    <>
      <PageHeader title={t('sales.title')} subtitle={t('sales.subtitle')} />
      <Card padded={false}>
        {data.items.length ? (
          <>
            <ul className="divide-y divide-border sm:hidden">{data.items.map((o) => (
              <li key={o.id} className="p-3.5">
                <div className="flex items-center justify-between gap-2"><span className="font-mono text-[13px] font-semibold">#{o.orderNumber}</span><StatusBadge status={o.status} label={t(`status.${o.status}`)} /></div>
                <div className="mt-1.5 flex items-end justify-between gap-2 text-[13px]">
                  <span className="text-muted-foreground">{date(o.createdAt, locale)} · {o.items} {t('sales.items').toLowerCase()}<br />{source(o)}</span>
                  <span className="text-right"><b>{m(o.revenue)}</b><span className="block text-[12px] font-semibold text-success">+{m(o.earning)}</span></span>
                </div>
              </li>
            ))}</ul>
            <div className="hidden overflow-x-auto sm:block"><table className="m-table">
              <thead><tr><th>{t('sales.order')}</th><th>{t('sales.date')}</th><th>{t('sales.items')}</th><th /><th>{t('common.status')}</th><th className="text-right">{t('sales.amount')}</th><th className="text-right">{t('sales.earning')}</th></tr></thead>
              <tbody>{data.items.map((o) => (
                <tr key={o.id}>
                  <td className="font-mono text-[13px] font-semibold">#{o.orderNumber}</td>
                  <td className="text-muted-foreground">{date(o.createdAt, locale, true)}</td>
                  <td>{o.items}</td>
                  <td>{source(o)}</td>
                  <td><StatusBadge status={o.status} label={t(`status.${o.status}`)} /></td>
                  <td className="text-right font-semibold">{m(o.revenue)}</td>
                  <td className="text-right font-semibold text-success">+{m(o.earning)}</td>
                </tr>
              ))}</tbody>
            </table></div>
          </>
        ) : <Empty icon={<ShoppingBag />} title={t('sales.emptyTitle')} text={t('sales.emptyText')} />}
      </Card>
      <Pager meta={data.meta} params={sp} base="/sales" />
    </>
  );
}
