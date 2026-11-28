import * as Flags from 'country-flag-icons/react/3x2';
import { cn } from '@/shared/lib/utils';

/** Country flag as a crisp SVG (emoji flags don't render on Windows), rounded with a hairline border. */
export function Flag({ code, className }: { code: string; className?: string }) {
  const Svg = (Flags as Record<string, React.ComponentType<React.SVGProps<SVGSVGElement>>>)[code?.toUpperCase()];
  return (
    <span className={cn('inline-flex h-4 w-6 shrink-0 overflow-hidden rounded-[3px] bg-secondary ring-1 ring-foreground/10', className)}>
      {Svg ? <Svg className="size-full object-cover" aria-label={code} /> : null}
    </span>
  );
}
