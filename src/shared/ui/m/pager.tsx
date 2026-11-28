import { ChevronLeft, ChevronRight } from 'lucide-react';
import Link from 'next/link';

export function Pager({ meta, params, base }: {
  meta: { page: number; totalPages: number; hasNextPage: boolean; hasPreviousPage: boolean };
  params: Record<string, string | undefined>;
  base: string;
}) {
  if (meta.totalPages <= 1) return null;
  const href = (page: number) => {
    const sp = new URLSearchParams(Object.entries(params).filter(([, v]) => v) as [string, string][]);
    sp.set('page', String(page));
    return `${base}?${sp}`;
  };
  const cls = 'grid size-9 place-items-center rounded-full bg-card border text-sm hover:bg-secondary';
  return (
    <nav className="mt-6 flex items-center justify-center gap-2">
      {meta.hasPreviousPage && <Link className={cls} href={href(meta.page - 1)}><ChevronLeft className="size-4" /></Link>}
      <span className="px-3 text-sm text-muted-foreground">{meta.page} / {meta.totalPages}</span>
      {meta.hasNextPage && <Link className={cls} href={href(meta.page + 1)}><ChevronRight className="size-4" /></Link>}
    </nav>
  );
}
