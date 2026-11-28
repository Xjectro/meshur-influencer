import { ArrowDownRight, ArrowUpRight, ChevronRight, Clapperboard, Eye, Heart, Link2, MapPin, MessageCircle, MousePointerClick, Plus, ShoppingBag, Tag, TicketPercent, TrendingUp, UserRoundPlus, Users, Wallet } from 'lucide-react';
import Link from 'next/link';
import { CopyField } from '@/features/creator/copy-field';
import { apiOr } from '@/services/http/api';
import { money } from '@/shared/lib/format';
import type { Creator, Insights } from '@/shared/types';
import { getT } from '@/shared/i18n/server';
import { cn } from '@/shared/lib/utils';
import { Btn } from '@/shared/ui/m/button';
import { Card, Empty, PageHeader } from '@/shared/ui/m/card';
import { BarChart, LineChart } from '@/shared/ui/m/charts';

const STOREFRONT = process.env.STOREFRONT_URL ?? 'http://localhost:3001';

/** "+12%" / "−8%" next to a number, like Instagram insights. */
function Delta({ v }: { v: number }) {
  if (!v) return <span className="text-[12px] text-muted-foreground">—</span>;
  const up = v > 0;
  return (
    <span className={cn('inline-flex items-center gap-0.5 text-[12px] font-semibold', up ? 'text-success' : 'text-destructive')}>
      {up ? <ArrowUpRight className="size-3.5" /> : <ArrowDownRight className="size-3.5" />}%{Math.abs(v)}
    </span>
  );
}

/**
 * Professional dashboard (Instagram-style insights): account overview with period-over-period change, the
 * creator's code performance, daily charts, sales by source, audience and a per-video table.
 */
export default async function Dashboard({ searchParams }: { searchParams: Promise<{ days?: string }> }) {
  const { t, locale } = await getT();
  const asked = Number((await searchParams).days);
  const days = [7, 30, 90].includes(asked) ? asked : 30;
  const [c, d] = await Promise.all([apiOr<Creator | null>('/influencer/me', null), apiOr<Insights | null>('/influencer/insights', null, { query: { days } })]);
  if (!c || !d) return <PageHeader title={t('errors.NETWORK')} />;
  const m = (n: number) => money(n, locale);
  const n = (x: number) => x.toLocaleString(locale === 'en' ? 'en-US' : 'tr-TR');
  const codeSales = d.sources.find((s) => s.source === 'code');
  const overview: [string, number, number, React.ReactNode][] = [
    [t('pano.reach'), d.totals.reach, d.change.reach, <Users key="r" />],
    [t('pano.engaged'), d.totals.engaged, d.change.engaged, <Heart key="e" />],
    [t('pano.followers'), d.followers, d.followersChange, <UserRoundPlus key="f" />],
  ];
  const metrics: [string, string, number, React.ReactNode][] = [
    [t('pano.views'), n(d.totals.views), d.change.views, <Eye key="v" />],
    [t('pano.likes'), n(d.totals.likes), d.change.likes, <Heart key="l" />],
    [t('pano.comments'), n(d.totals.comments), d.change.comments, <MessageCircle key="c" />],
    [t('pano.taps'), n(d.totals.productTaps), d.change.productTaps, <MousePointerClick key="t" />],
    [t('pano.linkVisits'), n(d.totals.linkVisits), d.change.linkVisits, <Link2 key="k" />],
    [t('pano.orders'), n(d.totals.orders), d.change.orders, <ShoppingBag key="o" />],
    [t('pano.revenue'), m(d.totals.revenue), d.change.revenue, <TrendingUp key="rv" />],
    [t('pano.earnings'), m(d.totals.earnings), d.change.earnings, <Wallet key="w" />],
  ];
  const srcLabel = { code: t('pano.viaCode'), video: t('pano.viaVideo'), link: t('pano.viaLink') };
  const srcTotal = Math.max(1, d.sources.reduce((a, s) => a + s.orders, 0));

  return (
    <>
      <PageHeader title={t('pano.title')} subtitle={t('pano.subtitle')} actions={<>
        <div className="flex rounded-full border border-border bg-card p-1">
          {[7, 30, 90].map((k) => (
            <Link key={k} href={`/?days=${k}`} className={`rounded-full px-3 py-1.5 text-[13px] font-medium ${days === k ? 'bg-primary text-primary-foreground' : 'text-muted-foreground hover:text-foreground'}`}>{t(`common.last${k}`)}</Link>
          ))}
        </div>
        <Btn href="/videos/new"><Plus />{t('dash.newVideo')}</Btn>
      </>} />

      {/* profile strip */}
      <div className="m-card flex flex-wrap items-center gap-4 p-4 sm:p-5">
        {c.avatarUrl
          // eslint-disable-next-line @next/next/no-img-element
          ? <img src={c.avatarUrl} alt="" className="size-16 shrink-0 rounded-full object-cover ring-2 ring-primary ring-offset-2 ring-offset-card" />
          : <span className="grid size-16 shrink-0 place-items-center rounded-full bg-primary text-[24px] font-bold text-primary-foreground">{c.displayName[0]}</span>}
        <div className="min-w-0 flex-1">
          <p className="text-[17px] font-semibold">{c.displayName}</p>
          <p className="text-[13px] text-muted-foreground">@{c.handle}</p>
        </div>
        <div className="flex gap-6 text-center">
          <div><p className="text-[18px] font-bold">{d.content.filter((x) => x.status === 'published').length}</p><p className="text-[12px] text-muted-foreground">{t('pano.videos')}</p></div>
          <div><p className="text-[18px] font-bold">{n(d.followers)}</p><p className="text-[12px] text-muted-foreground">{t('pano.followers')}</p></div>
          <div><p className="text-[18px] font-bold">{n(d.totals.orders)}</p><p className="text-[12px] text-muted-foreground">{t('pano.orders')}</p></div>
        </div>
      </div>

      <div className="mt-3 grid grid-cols-1 gap-3 xl:grid-cols-3">
        <div className="min-w-0 space-y-3 xl:col-span-2">
          <Card title={t('pano.overview')} action={<span className="text-[12px] text-muted-foreground">{t('pano.vsPrev', { n: days })}</span>}>
            <ul className="divide-y divide-border">
              {overview.map(([label, v, ch, icon]) => (
                <li key={label} className="flex items-center gap-3 py-3 first:pt-0 last:pb-0">
                  <span className="grid size-9 place-items-center rounded-xl bg-accent text-primary [&_svg]:size-[18px]">{icon}</span>
                  <span className="flex-1 text-[14px] font-medium">{label}</span>
                  <span className="text-[16px] font-bold">{n(v)}</span>
                  <span className="w-14 text-right"><Delta v={ch} /></span>
                </li>
              ))}
            </ul>
            {d.newFollowers > 0 && <p className="mt-3 rounded-xl bg-success/10 px-3 py-2 text-[12.5px] text-success">{t('pano.newFollowers', { n: d.newFollowers })}</p>}
          </Card>

          <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4 sm:gap-3">
            {metrics.map(([label, v, ch, icon]) => (
              <div key={label} className="m-card min-w-0 p-3.5">
                <div className="flex items-center gap-2 text-[12.5px] text-muted-foreground [&_svg]:size-4">{icon}<span className="truncate">{label}</span></div>
                <p className="mt-2 truncate text-[19px] leading-none font-bold">{v}</p>
                <div className="mt-1.5"><Delta v={ch} /></div>
              </div>
            ))}
          </div>

          <Card title={t('pano.viewsChart')}>
            <LineChart points={d.series.map((p) => ({ date: p.date, value: p.views }))} labels={{ current: t('pano.views'), previous: '' }} format={(x) => (Number.isInteger(x) ? String(x) : x.toFixed(1))} />
          </Card>
          <Card title={t('pano.engagementChart')}>
            <BarChart data={d.series.slice(-14).map((p) => ({ label: p.date.slice(8), value: p.likes + p.comments }))} />
          </Card>

          <Card title={t('pano.content')} padded={false} action={<Link href="/videos" className="m-link text-sm">{t('common.seeAll')}</Link>}>
            {d.content.length ? (
              <div className="overflow-x-auto"><table className="m-table">
                <thead><tr><th>{t('pano.video')}</th><th className="text-right">{t('pano.reachShort')}</th><th className="text-right">{t('pano.views')}</th><th className="text-right">{t('pano.likes')}</th><th className="text-right">{t('pano.comments')}</th><th className="text-right">{t('pano.taps')}</th><th className="text-right">{t('pano.orders')}</th><th className="text-right">{t('pano.rate')}</th></tr></thead>
                <tbody>{d.content.map((p) => (
                  <tr key={p.id}>
                    <td><Link href={`/videos/${p.id}`} className="flex items-center gap-2.5">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={p.posterUrl || '/logo.png'} alt="" className="h-12 w-9 shrink-0 rounded-md bg-secondary object-cover" />
                      <span className="line-clamp-1 max-w-[180px] text-[13px] font-medium whitespace-normal">{p.caption || '—'}</span>
                    </Link></td>
                    <td className="text-right">{p.reach}</td><td className="text-right">{p.views}</td><td className="text-right">{p.likes}</td><td className="text-right">{p.comments}</td>
                    <td className="text-right">{p.taps}</td><td className="text-right font-semibold">{p.orders}</td><td className="text-right">%{p.engagementRate}</td>
                  </tr>
                ))}</tbody>
              </table></div>
            ) : <Empty icon={<Clapperboard />} title={t('videos.emptyTitle')} action={<Btn href="/videos/new" size="sm">{t('dash.newVideo')}</Btn>} />}
          </Card>
        </div>

        <div className="grid min-w-0 grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-1 xl:content-start">
          <Card title={t('pano.codeTitle')}>
            <div className="flex items-center gap-3 rounded-2xl bg-accent p-3.5">
              <span className="grid size-11 place-items-center rounded-xl bg-primary text-primary-foreground"><TicketPercent className="size-5" /></span>
              <div className="min-w-0 flex-1">
                <p className="font-mono text-[20px] font-bold tracking-wider text-primary">{d.refCode}</p>
                <p className="text-[12px] text-accent-foreground">{d.codeDiscount ? t('pano.codeDiscount', { n: d.codeDiscount }) : t('pano.codeNoDiscount')}</p>
              </div>
            </div>
            <dl className="mt-3 grid grid-cols-3 gap-2 text-center">
              <div className="rounded-xl bg-secondary/60 p-2"><dt className="text-[11.5px] text-muted-foreground">{t('pano.orders')}</dt><dd className="text-[16px] font-bold">{codeSales?.orders ?? 0}</dd></div>
              <div className="rounded-xl bg-secondary/60 p-2"><dt className="text-[11.5px] text-muted-foreground">{t('pano.revenue')}</dt><dd className="truncate text-[14px] font-bold">{m(codeSales?.revenue ?? 0)}</dd></div>
              <div className="rounded-xl bg-secondary/60 p-2"><dt className="text-[11.5px] text-muted-foreground">{t('pano.earnings')}</dt><dd className="truncate text-[14px] font-bold text-success">{m(((codeSales?.revenue ?? 0) * d.commissionRate) / 100)}</dd></div>
            </dl>
            <p className="mt-3 text-[12px] leading-relaxed text-muted-foreground">{t('pano.codeHint')}</p>
            <div className="mt-3"><CopyField label={t('dash.refTitle')} value={`${STOREFRONT}/?ref=${d.refCode}`} /></div>
          </Card>

          <Card title={t('pano.sources')}>
            <ul className="space-y-3">
              {d.sources.map((s) => (
                <li key={s.source}>
                  <div className="flex items-center justify-between text-[13px]">
                    <span className="flex items-center gap-1.5 font-medium">{s.source === 'code' ? <Tag className="size-4 text-primary" /> : s.source === 'video' ? <Clapperboard className="size-4 text-primary" /> : <Link2 className="size-4 text-primary" />}{srcLabel[s.source]}</span>
                    <span><b>{s.orders}</b> · {m(s.revenue)}</span>
                  </div>
                  <span className="mt-1.5 block h-2 overflow-hidden rounded-full bg-secondary"><span className="block h-full rounded-full bg-primary" style={{ width: `${(s.orders / srcTotal) * 100}%` }} /></span>
                </li>
              ))}
            </ul>
          </Card>

          <Card title={t('pano.audience')}>
            <div className="mb-3 grid grid-cols-2 gap-2 text-center">
              <div className="rounded-xl bg-secondary/60 p-2"><p className="text-[11.5px] text-muted-foreground">{t('pano.buyers')}</p><p className="text-[16px] font-bold">{d.audience.buyers}</p></div>
              <div className="rounded-xl bg-secondary/60 p-2"><p className="text-[11.5px] text-muted-foreground">{t('pano.repeat')}</p><p className="text-[16px] font-bold">{d.audience.repeatBuyers}</p></div>
            </div>
            {d.audience.cities.length ? (
              <ul className="space-y-2">{d.audience.cities.map((x) => (
                <li key={x.city} className="flex items-center gap-2 text-[13px]"><MapPin className="size-4 text-muted-foreground" /><span className="flex-1">{x.city}</span><b>{x.orders}</b></li>
              ))}</ul>
            ) : <p className="text-[13px] text-muted-foreground">{t('pano.noAudience')}</p>}
          </Card>

          <Link href="/wallet" className="m-card flex items-center gap-3 p-4 hover:border-primary">
            <span className="grid size-10 place-items-center rounded-xl bg-success/10 text-success"><Wallet className="size-5" /></span>
            <span className="flex-1"><span className="block text-[14px] font-semibold">{t('nav.wallet')}</span><span className="text-[12.5px] text-muted-foreground">{t('pano.walletHint')}</span></span>
            <ChevronRight className="size-4 text-muted-foreground" />
          </Link>
        </div>
      </div>
    </>
  );
}
