import Link from 'next/link';

/** The Meşhur app icon + wordmark. */
export function Logo({ href = '/', suffix, compact }: { href?: string; suffix?: string; compact?: boolean }) {
  return (
    <Link href={href} className="flex shrink-0 items-center gap-2.5" aria-label="Meşhur">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/logo.png" alt="" width={36} height={36} className="size-9 rounded-[10px]" />
      {!compact && <span className="font-sans text-[19px] leading-none font-bold tracking-[-0.02em] text-primary">Meşhur</span>}
      {suffix && <span className="hidden rounded-full bg-secondary sm:inline px-2 py-0.5 text-[11px] font-semibold text-muted-foreground">{suffix}</span>}
    </Link>
  );
}
