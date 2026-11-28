import { cn } from '@/shared/lib/utils';

const tones = {
  neutral: 'bg-secondary text-muted-foreground',
  orange: 'bg-accent text-accent-foreground',
  green: 'bg-success/10 text-success',
  red: 'bg-destructive/10 text-destructive',
  blue: 'bg-info/10 text-info',
};
export type Tone = keyof typeof tones;

export function Badge({ tone = 'neutral', className, children }: { tone?: Tone; className?: string; children: React.ReactNode }) {
  return (
    <span className={cn('inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[12px] font-semibold whitespace-nowrap', tones[tone], className)}>
      {children}
    </span>
  );
}

const STATUS_TONE: Record<string, Tone> = {
  active: 'green', approved: 'green', delivered: 'green', paid: 'blue', visible: 'green', true: 'green',
  pending: 'orange', pending_payment: 'orange', processing: 'blue', shipped: 'blue', draft: 'neutral',
  rejected: 'red', suspended: 'red', cancelled: 'red', payment_failed: 'red', archived: 'neutral', hidden: 'neutral', false: 'neutral',
};

export function StatusBadge({ status, label }: { status: string; label: string }) {
  return <Badge tone={STATUS_TONE[status] ?? 'neutral'}>{label}</Badge>;
}
