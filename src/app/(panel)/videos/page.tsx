import { Clapperboard, ExternalLink, Eye, Heart, MessageCircle, MousePointerClick, Pencil, Plus, ShoppingBag } from 'lucide-react';
import Link from 'next/link';
import { deletePost, setPostStatus } from '@/features/creator/actions';
import { apiOr } from '@/services/http/api';
import type { CreatorStats, Post } from '@/shared/types';
import { getT } from '@/shared/i18n/server';
import { ActButton } from '@/shared/ui/m/act-button';
import { Badge, type Tone } from '@/shared/ui/m/badge';
import { Btn } from '@/shared/ui/m/button';
import { Card, Empty, PageHeader } from '@/shared/ui/m/card';

const STOREFRONT = process.env.STOREFRONT_URL ?? 'http://localhost:3001';
const TONE: Record<Post['status'], Tone> = { published: 'green', hidden: 'neutral', removed: 'red' };

export default async function Videos() {
  const { t } = await getT();
  const [posts, stats] = await Promise.all([apiOr<Post[]>('/influencer/posts', []), apiOr<CreatorStats | null>('/influencer/stats', null, { query: { days: 365 } })]);
  const per = new Map((stats?.posts ?? []).map((p) => [p.id, p]));
  return (
    <>
      <PageHeader title={t('videos.title')} subtitle={t('videos.subtitle')} actions={<Btn href="/videos/new"><Plus />{t('videos.new')}</Btn>} />
      {posts.length ? (
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 xl:grid-cols-4">
          {posts.map((p) => {
            const s = per.get(p.id);
            return (
              <div key={p.id} className="m-card overflow-hidden">
                <div className="relative aspect-[9/16] bg-secondary">
                  {p.posterUrl
                    // eslint-disable-next-line @next/next/no-img-element
                    ? <img src={p.posterUrl} alt="" className="size-full object-cover" />
                    : <video src={`${p.videoUrl}#t=0.5`} muted playsInline preload="metadata" className="size-full object-cover" />}
                  <span className="absolute top-2 left-2 rounded-full bg-card"><Badge tone={TONE[p.status]}>{t(`videos.status.${p.status}`)}</Badge></span>
                  {p.products.length > 0 && <span className="absolute top-2 right-2 flex items-center gap-1 rounded-full bg-overlay/55 px-1.5 py-0.5 text-[11px] font-semibold text-overlay-foreground"><ShoppingBag className="size-3" />{p.products.length}</span>}
                  <span className="absolute inset-x-0 bottom-0 flex justify-between bg-gradient-to-t from-overlay/75 to-transparent p-2.5 pt-8 text-[11.5px] font-semibold text-overlay-foreground">
                    <span className="flex items-center gap-1"><Eye className="size-3.5" />{p.views}</span>
                    <span className="flex items-center gap-1"><Heart className="size-3.5" />{p.likes ?? 0}</span>
                    <span className="flex items-center gap-1"><MessageCircle className="size-3.5" />{p.comments ?? 0}</span>
                    <span className="flex items-center gap-1"><MousePointerClick className="size-3.5" />{s?.clicks ?? 0}</span>
                    <span className="flex items-center gap-1"><ShoppingBag className="size-3.5" />{s?.orders ?? 0}</span>
                  </span>
                </div>
                <div className="space-y-2 p-3">
                  <p className="line-clamp-2 min-h-[2.5em] text-[13px] leading-snug">{p.caption || '—'}</p>
                  {p.status === 'removed' && p.removedReason && <p className="rounded-lg bg-destructive/10 px-2 py-1.5 text-[11.5px] text-destructive">{t('videos.removedNote', { reason: p.removedReason })}</p>}
                  <div className="flex flex-wrap items-center gap-1">
                    <Link href={`/videos/${p.id}`} className="grid size-8 place-items-center rounded-full border border-border hover:border-primary hover:text-primary" title={t('videos.edit')}><Pencil className="size-3.5" /></Link>
                    {p.status === 'published' && <a href={`${STOREFRONT}/kesfet/${p.id}`} target="_blank" className="grid size-8 place-items-center rounded-full border border-border hover:border-primary hover:text-primary" title={t('videos.open')}><ExternalLink className="size-3.5" /></a>}
                    {p.status !== 'removed' && (
                      <ActButton action={setPostStatus} fields={{ id: p.id, status: p.status === 'published' ? 'hidden' : 'published' }} variant="ghost">
                        {p.status === 'published' ? t('videos.hide') : t('videos.show')}
                      </ActButton>
                    )}
                    <ActButton action={deletePost} fields={{ id: p.id }} variant="ghost" confirm={t('videos.deleteConfirm')}>{t('videos.delete')}</ActButton>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <Card><Empty icon={<Clapperboard />} title={t('videos.emptyTitle')} text={t('videos.emptyText')} action={<Btn href="/videos/new"><Plus />{t('videos.new')}</Btn>} /></Card>
      )}
    </>
  );
}
