import { Inbox } from 'lucide-react';
import { cn } from '@/shared/lib/utils';
import { Empty as EmptyRoot, EmptyContent, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from '@/shared/ui/primitives/empty';

export function Card({ id, className, children, title, action, padded = true }: {
  id?: string; className?: string; children?: React.ReactNode; title?: React.ReactNode; action?: React.ReactNode; padded?: boolean;
}) {
  return (
    <section id={id} className={cn('m-card scroll-mt-24', padded && 'p-4 sm:p-5', className)}>
      {(title || action) && (
        <header className={cn('mb-4 flex items-center justify-between gap-3', !padded && 'px-4 pt-4 sm:px-5 sm:pt-5')}>
          {title && <h2 className="text-[16px] font-semibold">{title}</h2>}
          {action}
        </header>
      )}
      {children}
    </section>
  );
}

export function PageHeader({ title, subtitle, actions }: { title: string; subtitle?: string; actions?: React.ReactNode }) {
  return (
    <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
      <div>
        <h1 className="text-[22px] leading-tight font-bold sm:text-[28px]">{title}</h1>
        {subtitle && <p className="mt-1 text-[14px] text-muted-foreground">{subtitle}</p>}
      </div>
      {actions && <div className="flex flex-wrap items-center gap-2">{actions}</div>}
    </div>
  );
}

/** Empty state on shadcn's Empty, in the Meşhur theme (orange icon tile, short title + hint, optional CTA). */
export function Empty({ icon, title, text, action, className }: { icon?: React.ReactNode; title: string; text?: string; action?: React.ReactNode; className?: string }) {
  return (
    <EmptyRoot className={cn('py-12 md:py-16', className)}>
      <EmptyHeader>
        <EmptyMedia variant="icon" className="size-14 rounded-2xl bg-accent text-primary [&_svg:not([class*='size-'])]:size-7">{icon ?? <Inbox />}</EmptyMedia>
        <EmptyTitle className="text-[16px] font-semibold">{title}</EmptyTitle>
        {text && <EmptyDescription className="text-[13.5px]">{text}</EmptyDescription>}
      </EmptyHeader>
      {action && <EmptyContent>{action}</EmptyContent>}
    </EmptyRoot>
  );
}

export function Stars({ value, size = 14 }: { value: number; size?: number }) {
  return (
    <span className="inline-flex items-center gap-0.5 text-rating" aria-label={`${value} / 5`}>
      {[1, 2, 3, 4, 5].map((i) => (
        <svg key={i} width={size} height={size} viewBox="0 0 24 24" fill={i <= Math.round(value) ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="2">
          <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
        </svg>
      ))}
    </span>
  );
}
