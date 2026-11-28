import { Logo } from '@/shared/ui/m/logo';
import { LangSwitch } from '@/shared/ui/m/lang-switch';

export function AuthCard({ title, subtitle, suffix, children }: { title: string; subtitle?: string; suffix?: string; children: React.ReactNode }) {
  return (
    <div className="relative flex min-h-screen flex-col items-center justify-center px-4 py-12">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[420px] bg-[radial-gradient(60%_60%_at_50%_0%,hsl(var(--primary)/0.14),transparent)]" />
      <div className="absolute top-4 right-4"><LangSwitch /></div>
      <div className="relative w-full max-w-[420px]">
        <div className="mb-8 flex justify-center"><Logo suffix={suffix} /></div>
        <div className="m-card p-7 sm:p-8">
          <h1 className="text-[26px] font-semibold">{title}</h1>
          {subtitle && <p className="mt-1 mb-6 text-[15px] text-muted-foreground">{subtitle}</p>}
          {!subtitle && <div className="mb-6" />}
          {children}
        </div>
      </div>
    </div>
  );
}
