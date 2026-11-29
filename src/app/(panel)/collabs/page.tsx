import { Handshake } from 'lucide-react';
import { Respond } from '@/features/collab/respond';
import { apiOr } from '@/services/http/api';
import { getT } from '@/shared/i18n/server';
import { date, loc } from '@/shared/lib/format';
import { Card, Empty, PageHeader } from '@/shared/ui/m/card';

type Req = { id: string; storeName: string; message?: string; offer: number; status: string; reply?: string; createdAt: string; products: { id: string; title: { tr: string; en?: string }; slug: string; images: string[] }[] };

/** Offers from sellers: feature their products, earn extra commission on the sales you bring. */
export default async function Collabs() {
  const { t, locale } = await getT();
  const list = await apiOr<Req[]>('/creator/collabs', []);
  return (
    <>
      <PageHeader title={t('collab.title')} subtitle={t('collab.subtitle')} />
      {list.length ? (
        <div className="space-y-3">
          {list.map((r) => (
            <Card key={r.id}>
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div>
                  <p className="text-[16px] font-semibold">{r.storeName}</p>
                  <p className="text-[12.5px] text-muted-foreground">{date(r.createdAt, locale)} · {t('collab.extra', { n: r.offer })}</p>
                </div>
                <span className="rounded-full bg-secondary px-2.5 py-0.5 text-[12px] font-semibold">{t(`collab.st.${r.status}`)}</span>
              </div>
              {r.message && <p className="mt-2 text-[14px]">{r.message}</p>}
              {r.products.length > 0 && (
                <div className="mt-3 flex flex-wrap gap-2">
                  {r.products.map((p) => (
                    <span key={p.id} className="inline-flex items-center gap-2 rounded-xl border border-border px-2 py-1 text-[12.5px]">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={p.images[0]} alt="" className="size-7 rounded object-cover" />{loc(p.title, locale)}
                    </span>
                  ))}
                </div>
              )}
              {r.reply && <p className="mt-2 text-[13px] text-muted-foreground">“{r.reply}”</p>}
              {r.status === 'pending' && <Respond id={r.id} />}
            </Card>
          ))}
        </div>
      ) : <Card><Empty icon={<Handshake />} title={t('collab.empty')} text={t('collab.emptyText')} /></Card>}
    </>
  );
}
