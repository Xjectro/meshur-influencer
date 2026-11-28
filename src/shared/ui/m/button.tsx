import Link from 'next/link';
import { cn } from '@/shared/lib/utils';

const variants = {
  primary: 'bg-primary text-primary-foreground hover:brightness-105 active:brightness-95',
  secondary: 'bg-secondary text-secondary-foreground hover:bg-secondary/70',
  outline: 'border border-border bg-card hover:bg-secondary',
  ghost: 'hover:bg-secondary',
  danger: 'bg-destructive/10 text-destructive hover:bg-destructive/15',
  dark: 'bg-foreground text-background hover:opacity-90',
};
const sizes = { sm: 'h-8 px-3.5 text-[13px]', md: 'h-10 px-5 text-sm', lg: 'h-12 px-7 text-[15px]', icon: 'size-10' };

export type BtnProps = {
  variant?: keyof typeof variants;
  size?: keyof typeof sizes;
  href?: string;
  className?: string;
  children?: React.ReactNode;
} & Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, 'className'>;

export function btnClass(variant: keyof typeof variants = 'primary', size: keyof typeof sizes = 'md', className?: string) {
  return cn(
    'inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 rounded-full font-semibold whitespace-nowrap transition duration-200 ease-[cubic-bezier(.25,.1,.25,1)] select-none disabled:pointer-events-none disabled:opacity-50 [&_svg]:size-4',
    variants[variant],
    sizes[size],
    className,
  );
}

export function Btn({ variant, size, href, className, children, ...rest }: BtnProps) {
  const cls = btnClass(variant, size, className);
  if (href) return <Link href={href} className={cls}>{children}</Link>;
  return <button className={cls} {...rest}>{children}</button>;
}
