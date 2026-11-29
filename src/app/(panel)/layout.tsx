import { Clapperboard, ExternalLink, LayoutDashboard, ShoppingBag, UserRound, Wallet, Handshake } from 'lucide-react';
import { redirect } from 'next/navigation';
import { apiOr } from '@/services/http/api';
import { getMe } from '@/services/auth/auth.service';
import type { Creator } from '@/shared/types';
import { getT } from '@/shared/i18n/server';
import { DashboardShell } from '@/shared/layout/dashboard-shell';

const STOREFRONT = process.env.STOREFRONT_URL ?? 'http://localhost:3001';

export default async function PanelLayout({ children }: { children: React.ReactNode }) {
  const me = await getMe();
  if (!me?.roles.includes('influencer')) redirect('/login');
  const creator = await apiOr<Creator | null>('/influencer/me', null);
  if (!creator) redirect('/login');
  const { t } = await getT();
  const profileUrl = `${STOREFRONT}/creator/${creator.handle}`;
  return (
    <DashboardShell user={me} suffix={t('nav.creatorCenter')} logoutLabel={t('common.logout')}
      topAction={<a href={profileUrl} target="_blank" className="flex h-9 items-center gap-1.5 rounded-full border border-border px-3.5 text-[13px] font-semibold hover:border-primary hover:text-primary"><UserRound className="size-4" />{t('nav.viewProfile')}</a>}
      footer={
        <div className="rounded-2xl border border-border bg-card p-4">
          <div className="flex items-center gap-3">
            {creator.avatarUrl
              // eslint-disable-next-line @next/next/no-img-element
              ? <img src={creator.avatarUrl} alt="" className="size-12 shrink-0 rounded-full object-cover ring-2 ring-primary" />
              : <span className="grid size-12 shrink-0 place-items-center rounded-full bg-primary text-[18px] font-bold text-primary-foreground">{creator.displayName[0]}</span>}
            <div className="min-w-0">
              <p className="truncate text-[15px] font-semibold">{creator.displayName}</p>
              <p className="truncate text-[12.5px] text-muted-foreground">@{creator.handle}</p>
            </div>
          </div>
          <div className="mt-3 flex items-center justify-between rounded-xl bg-accent px-3 py-2 text-[12.5px] text-accent-foreground">
            <span>{t('dash.code')}</span><b className="font-mono tracking-wide">{creator.refCode}</b>
          </div>
          <a href={profileUrl} target="_blank" className="mt-2 flex h-9 items-center justify-center gap-1.5 rounded-xl bg-primary text-[13px] font-semibold text-primary-foreground hover:brightness-105">{t('nav.viewProfile')}<ExternalLink className="size-3.5" /></a>
        </div>
      }
      groups={[
        { items: [{ href: '/', label: t('nav.pano'), icon: <LayoutDashboard /> }] },
        { title: t('nav.content'), items: [
          { href: '/videos', label: t('nav.videos'), icon: <Clapperboard /> },
          { href: '/sales', label: t('nav.sales'), icon: <ShoppingBag /> },
          { href: '/collabs', label: t('nav.collabs'), icon: <Handshake /> },
          { href: '/wallet', label: t('nav.wallet'), icon: <Wallet /> },
        ] },
        { title: t('nav.account'), items: [{ href: '/profile', label: t('nav.profile'), icon: <UserRound /> }] },
      ]}>
      {children}
    </DashboardShell>
  );
}
