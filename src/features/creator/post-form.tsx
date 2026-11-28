'use client';

import { Film, ImageIcon, Loader2, Plus, Search, X } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useEffect, useRef, useState, useTransition } from 'react';
import { loc, money } from '@/shared/lib/format';
import type { Post, ProductHit } from '@/shared/types';
import { uploadImage } from '@/services/http/upload';
import { useLocale, useT } from '@/shared/i18n/client';
import { cn } from '@/shared/lib/utils';
import { Card } from '@/shared/ui/m/card';
import { showError } from '@/shared/ui/m/error-dialog';
import { savePost, searchProducts } from './actions';

type Tag = { id: string; title: ProductHit['title']; price: number; imageUrl?: string };
const MAX_MB = 50;

/** Grabs a frame of a video as a JPEG (the cover). */
async function frameOf(video: HTMLVideoElement): Promise<Blob | null> {
  const c = document.createElement('canvas');
  c.width = video.videoWidth;
  c.height = video.videoHeight;
  c.getContext('2d')?.drawImage(video, 0, 0, c.width, c.height);
  return new Promise((r) => c.toBlob(r, 'image/jpeg', 0.85));
}

/**
 * New / edit video: upload (progress), cover taken from the video (any frame), caption and up to 6 tagged
 * products. The video itself cannot be swapped after publishing (views and sales are tied to it).
 */
export function PostForm({ post }: { post?: Post }) {
  const t = useT();
  const locale = useLocale();
  const router = useRouter();
  const [videoUrl, setVideoUrl] = useState(post?.videoUrl ?? '');
  const [localSrc, setLocalSrc] = useState<string>();
  const [posterUrl, setPosterUrl] = useState(post?.posterUrl);
  const [progress, setProgress] = useState<number>();
  const [coverBusy, setCoverBusy] = useState(false);
  const [caption, setCaption] = useState(post?.caption ?? '');
  const [tags, setTags] = useState<Tag[]>(post?.products.map((p) => ({ id: p.id, title: p.title, price: p.price, imageUrl: p.imageUrl })) ?? []);
  const [q, setQ] = useState('');
  const [hits, setHits] = useState<ProductHit[]>([]);
  const [searching, startSearch] = useTransition();
  const [saving, startSave] = useTransition();
  const preview = useRef<HTMLVideoElement>(null);
  const file = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const h = setTimeout(() => { if (q.trim().length >= 2) startSearch(async () => setHits(await searchProducts(q.trim()))); else setHits([]); }, 300);
    return () => clearTimeout(h);
  }, [q]);

  const setCover = async () => {
    const v = preview.current;
    if (!v || !v.videoWidth) return;
    setCoverBusy(true);
    try {
      const blob = await frameOf(v);
      if (!blob) return;
      const fd = new FormData();
      fd.append('file', new File([blob], 'cover.jpg', { type: 'image/jpeg' }));
      const r = await uploadImage(fd);
      if (r.url) setPosterUrl(r.url);
    } catch { /* cross-origin frame: keep the old cover */ } finally { setCoverBusy(false); }
  };

  const upload = (f?: File) => {
    if (!f) return;
    if (!/^video\/(mp4|webm|quicktime)$/.test(f.type)) return showError('UPLOAD_INVALID', t('videos.videoType'));
    if (f.size > MAX_MB * 1024 * 1024) return showError('UPLOAD_INVALID', t('videos.videoSize'));
    setLocalSrc(URL.createObjectURL(f));
    setPosterUrl(undefined);
    const fd = new FormData();
    fd.append('file', f);
    const xhr = new XMLHttpRequest();
    xhr.open('POST', '/api/upload/video');
    xhr.upload.onprogress = (e) => e.lengthComputable && setProgress(Math.round((e.loaded / e.total) * 100));
    xhr.onload = () => {
      setProgress(undefined);
      const r = JSON.parse(xhr.responseText || '{}') as { url?: string; error?: string };
      if (r.url) setVideoUrl(r.url); else showError('UPLOAD_INVALID', r.error ?? t('videos.failed'));
    };
    xhr.onerror = () => { setProgress(undefined); showError('NETWORK'); };
    setProgress(0);
    xhr.send(fd);
  };

  const add = (p: ProductHit) => {
    if (tags.some((x) => x.id === p.id)) return;
    if (tags.length >= 6) return showError(undefined, t('videos.max'));
    setTags([...tags, { id: p.id, title: p.title, price: p.price, imageUrl: p.images[0] }]);
  };

  const submit = () => startSave(async () => {
    if (!videoUrl) return showError(undefined, t('videos.needVideo'));
    const r = await savePost({ id: post?.id, videoUrl, posterUrl, caption: caption.trim(), productIds: tags.map((x) => x.id) });
    if (!r.ok) return showError(r.message ? undefined : r.error, r.message);
    router.push('/videos');
  });

  const src = localSrc ?? (videoUrl || undefined);

  return (
    <div className="grid grid-cols-1 gap-4 lg:grid-cols-[360px_1fr]">
      <Card title={t('videos.video')}>
        {src ? (
          <div className="space-y-3">
            <div className="relative mx-auto aspect-[9/16] w-full max-w-[300px] overflow-hidden rounded-2xl bg-overlay">
              {/* Local file: frames can be captured for the cover (same-origin). */}
              <video ref={preview} src={src} controls playsInline crossOrigin={localSrc ? undefined : 'anonymous'} className="size-full object-cover"
                onLoadedData={() => { if (localSrc && !posterUrl) { preview.current!.currentTime = Math.min(1, (preview.current!.duration || 2) / 2); } }}
                onSeeked={() => { if (localSrc && !posterUrl && !coverBusy) void setCover(); }} />
              {progress !== undefined && (
                <div className="absolute inset-x-3 bottom-3 rounded-xl bg-overlay/70 p-2.5 text-[12px] font-medium text-overlay-foreground">
                  {t('videos.uploading', { n: progress })}
                  <span className="mt-1.5 block h-1.5 overflow-hidden rounded-full bg-overlay-foreground/25"><span className="block h-full bg-primary transition-all" style={{ width: `${progress}%` }} /></span>
                </div>
              )}
            </div>
            <div className="flex flex-wrap items-center gap-3 rounded-xl bg-secondary/60 p-2.5">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              {posterUrl ? <img src={posterUrl} alt="" className="h-16 w-12 shrink-0 rounded-lg object-cover" /> : <span className="grid h-16 w-12 shrink-0 place-items-center rounded-lg bg-secondary text-muted-foreground">{coverBusy ? <Loader2 className="size-4 animate-spin" /> : <ImageIcon className="size-4" />}</span>}
              <div className="min-w-[140px] flex-1">
                <p className="text-[13px] font-semibold">{t('videos.cover')}</p>
                <p className="text-[11.5px] text-muted-foreground">{t('videos.coverAuto')}</p>
              </div>
              {localSrc && <button type="button" onClick={() => void setCover()} disabled={coverBusy} className="w-full rounded-full border border-border bg-card px-3 py-1.5 text-[12px] font-semibold hover:border-primary hover:text-primary">{t('videos.coverPick')}</button>}
            </div>
            {!post && <button type="button" onClick={() => file.current?.click()} disabled={progress !== undefined} className="w-full rounded-xl border border-border py-2 text-[13px] font-medium hover:border-foreground/40">{t('videos.replace')}</button>}
          </div>
        ) : (
          <button type="button" onClick={() => file.current?.click()} onDragOver={(e) => e.preventDefault()} onDrop={(e) => { e.preventDefault(); upload(e.dataTransfer.files[0]); }}
            className="flex aspect-[9/16] w-full max-w-[300px] flex-col items-center justify-center gap-3 rounded-2xl border-2 border-dashed border-primary/50 bg-accent/30 p-6 text-center hover:bg-accent">
            <span className="grid size-14 place-items-center rounded-2xl bg-primary text-primary-foreground"><Film className="size-7" /></span>
            <span className="text-[15px] font-semibold">{t('videos.pick')}</span>
            <span className="text-[12.5px] text-muted-foreground">{t('videos.videoHint')}</span>
          </button>
        )}
        <input ref={file} type="file" accept="video/mp4,video/webm,video/quicktime" hidden onChange={(e) => { upload(e.target.files?.[0]); e.target.value = ''; }} />
      </Card>

      <div className="min-w-0 space-y-4">
        <Card title={t('videos.caption')}>
          <textarea value={caption} onChange={(e) => setCaption(e.target.value)} maxLength={500} rows={4} placeholder={t('videos.captionPh')} className="m-input h-auto py-3" />
          <p className="mt-1 text-right text-[11.5px] text-muted-foreground">{caption.length}/500</p>
        </Card>

        <Card title={`${t('videos.products')} (${tags.length}/6)`}>
          <p className="-mt-2 mb-3 text-[12.5px] text-muted-foreground">{t('videos.productsHint')}</p>
          {tags.length > 0 && (
            <ul className="mb-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
              {tags.map((p) => (
                <li key={p.id} className="flex items-center gap-2.5 rounded-xl border border-border p-2">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={p.imageUrl || '/logo.png'} alt="" className="size-11 shrink-0 rounded-lg bg-secondary object-cover" />
                  <span className="min-w-0 flex-1"><span className="line-clamp-1 text-[13px] font-medium">{loc(p.title, locale)}</span><span className="text-[12px] text-muted-foreground">{money(p.price, locale)}</span></span>
                  <button type="button" onClick={() => setTags(tags.filter((x) => x.id !== p.id))} className="grid size-8 shrink-0 place-items-center rounded-full text-destructive hover:bg-destructive/10" aria-label={t('videos.remove')}><X className="size-4" /></button>
                </li>
              ))}
            </ul>
          )}
          <label className="relative block">
            <Search className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-muted-foreground" />
            <input value={q} onChange={(e) => setQ(e.target.value)} placeholder={t('videos.search')} className="m-input h-11 rounded-full pl-10" />
            {searching && <Loader2 className="absolute top-1/2 right-3.5 size-4 -translate-y-1/2 animate-spin text-muted-foreground" />}
          </label>
          {hits.length > 0 && (
            <ul className="mt-2 max-h-80 divide-y divide-border overflow-y-auto rounded-xl border border-border">
              {hits.map((p) => {
                const on = tags.some((x) => x.id === p.id);
                return (
                  <li key={p.id} className="flex items-center gap-3 p-2.5">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={p.images[0] || '/logo.png'} alt="" className="size-11 shrink-0 rounded-lg bg-secondary object-cover" />
                    <span className="min-w-0 flex-1"><span className="line-clamp-1 text-[13px] font-medium">{loc(p.title, locale)}</span><span className="text-[12px] text-muted-foreground">{p.brand ? `${p.brand} · ` : ''}{money(p.price, locale)}</span></span>
                    <button type="button" disabled={on} onClick={() => add(p)} className={cn('flex shrink-0 items-center gap-1 rounded-full px-3 py-1.5 text-[12.5px] font-semibold', on ? 'bg-secondary text-muted-foreground' : 'bg-primary text-primary-foreground hover:brightness-105')}>
                      {on ? '✓' : <><Plus className="size-3.5" />{t('videos.add')}</>}
                    </button>
                  </li>
                );
              })}
            </ul>
          )}
        </Card>

        <div className="flex justify-end gap-2">
          {post && <button type="button" onClick={() => router.push('/videos')} className="h-11 rounded-xl px-4 text-[14px] font-medium hover:bg-secondary">{t('common.cancel')}</button>}
          <button type="button" onClick={submit} disabled={saving || progress !== undefined || !videoUrl}
            className="flex h-11 items-center gap-2 rounded-xl bg-primary px-6 text-[14px] font-semibold text-primary-foreground hover:brightness-105 disabled:opacity-50">
            {saving && <Loader2 className="size-4 animate-spin" />}{post ? t('videos.save') : t('videos.publish')}
          </button>
        </div>
      </div>
    </div>
  );
}

