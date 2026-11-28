'use client';

import { ImagePlus, Loader2, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { uploadImage } from '@/services/http/upload';
import { useT } from '@/shared/i18n/client';
import { cn } from '@/shared/lib/utils';

/**
 * Uploads images to MinIO through the API. Either submits the URLs as a JSON hidden input (`name`)
 * or reports them to the parent (`onChange`).
 */
export function ImageUpload({ name, initial = [], max = 8, onChange, size = 'md' }: {
  name?: string; initial?: string[]; max?: number; onChange?: (urls: string[]) => void; size?: 'sm' | 'md';
}) {
  const t = useT();
  const [urls, setUrls] = useState<string[]>(initial);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string>();
  const first = useRef(true);
  useEffect(() => {
    if (first.current) { first.current = false; return; }
    onChange?.(urls);
  }, [urls]); // eslint-disable-line react-hooks/exhaustive-deps

  async function onFiles(files: FileList | null) {
    if (!files) return;
    setBusy(true);
    setError(undefined);
    for (const file of Array.from(files).slice(0, max - urls.length)) {
      const fd = new FormData();
      fd.append('file', file);
      const r = await uploadImage(fd);
      if (r.url) setUrls((u) => [...u, r.url!]);
      else setError(r.error);
    }
    setBusy(false);
  }
  const box = size === 'sm' ? 'size-16 rounded-xl' : 'size-24 rounded-2xl';

  return (
    <div>
      {name && <input type="hidden" name={name} value={JSON.stringify(urls)} />}
      <div className="flex flex-wrap gap-2.5">
        {urls.map((u, i) => (
          <div key={u} className={cn('group relative overflow-hidden bg-secondary', box)}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={u} alt="" className="size-full object-cover" />
            {i === 0 && size === 'md' && <span className="absolute bottom-1 left-1 rounded-full bg-overlay/60 px-1.5 text-[10px] text-overlay-foreground">{t('common.cover')}</span>}
            <div className="absolute inset-x-0 top-0 flex justify-between p-1 opacity-0 transition group-hover:opacity-100">
              {i > 0 ? <button type="button" title="←" onClick={() => setUrls([...urls.slice(0, i - 1), u, urls[i - 1], ...urls.slice(i + 1)])} className="grid size-6 place-items-center rounded-full bg-overlay/60 text-xs text-overlay-foreground">←</button> : <span />}
              <button type="button" onClick={() => setUrls(urls.filter((x) => x !== u))} className="grid size-6 place-items-center rounded-full bg-overlay/60 text-overlay-foreground"><X className="size-3.5" /></button>
            </div>
          </div>
        ))}
        {urls.length < max && (
          <label className={cn('grid cursor-pointer place-items-center border-2 border-dashed text-muted-foreground transition hover:border-primary hover:text-primary', box)}>
            {busy ? <Loader2 className="size-6 animate-spin" /> : <ImagePlus className="size-6" />}
            <input type="file" accept="image/*" multiple className="hidden" onChange={(e) => onFiles(e.target.files)} />
          </label>
        )}
      </div>
      {error && <p className="mt-2 text-sm text-destructive">{error}</p>}
    </div>
  );
}
