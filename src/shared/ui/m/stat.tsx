import { ArrowDownRight, ArrowUpRight } from 'lucide-react';
import { cn } from '@/shared/lib/utils';

export function StatCard({ label, value, change, icon, hint }: {
  label: string; value: string; change?: number; icon?: React.ReactNode; hint?: string;
}) {
  const up = (change ?? 0) >= 0;
  return (
    <div className="m-card min-w-0 p-4 sm:p-5">
      <div className="flex items-center gap-2.5">
        {icon && <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-accent text-primary [&_svg]:size-[18px]">{icon}</span>}
        <span className="truncate text-[13px] font-medium text-muted-foreground sm:text-[14px]">{label}</span>
      </div>
      <div className="mt-3 truncate text-[20px] leading-none font-bold tracking-tight sm:text-[26px]">{value}</div>
      {change !== undefined && (
        <div className="mt-2.5 flex items-center gap-1.5 text-[12px] text-muted-foreground">
          <span className={cn('inline-flex items-center gap-0.5 rounded-full px-1.5 py-0.5 font-semibold', up ? 'bg-success/10 text-success' : 'bg-destructive/10 text-destructive')}>
            {up ? <ArrowUpRight className="size-3" /> : <ArrowDownRight className="size-3" />}{Math.abs(change)}%
          </span>
          {hint && <span className="hidden truncate sm:inline">{hint}</span>}
        </div>
      )}
    </div>
  );
}
