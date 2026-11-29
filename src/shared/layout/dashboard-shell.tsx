import { LogOut } from 'lucide-react';
import { logout } from '@/features/auth/actions';
import type { User } from '@/shared/types';
import { LangSwitch } from '@/shared/ui/m/lang-switch';
import { Logo } from '@/shared/ui/m/logo';
import { Sidebar, SidebarContent, SidebarFooter, SidebarHeader, SidebarInset, SidebarProvider, SidebarRail, SidebarTrigger } from '@/shared/ui/primitives/sidebar';
import { SideNav, type NavGroup } from './side-nav';

/** Dashboard layout on the shadcn Sidebar (collapsible, sheet on phones), styled with the Meşhur theme tokens. */
export function DashboardShell({ user, groups, suffix, footer, topAction, children, logoutLabel }: {
  user: User; groups: NavGroup[]; suffix: string; footer?: React.ReactNode; topAction?: React.ReactNode;
  children: React.ReactNode; logoutLabel: string;
}) {
  const initials = `${user.firstName[0] ?? ''}${user.lastName[0] ?? ''}`;
  return (
    <SidebarProvider>
      <Sidebar collapsible="icon" className="border-r border-sidebar-border">
        <SidebarHeader className="h-16 justify-center border-b border-sidebar-border px-4 group-data-[collapsible=icon]:px-2">
          <div className="group-data-[collapsible=icon]:hidden"><Logo suffix={suffix} /></div>
          <div className="hidden group-data-[collapsible=icon]:block"><Logo compact /></div>
        </SidebarHeader>
        <SidebarContent className="px-1 py-3"><SideNav groups={groups} /></SidebarContent>
        {footer && <SidebarFooter className="p-3 group-data-[collapsible=icon]:hidden">{footer}</SidebarFooter>}
        <SidebarRail />
      </Sidebar>
      <SidebarInset className="min-w-0 bg-background">
        <header className="sticky top-0 z-30 flex h-16 items-center gap-2 border-b border-border bg-card px-3 sm:px-6">
          {/* Phones: logo on the far left, the menu button right next to it. */}
          <div className="md:hidden"><Logo compact /></div>
          <SidebarTrigger className="size-9 rounded-xl text-muted-foreground hover:bg-secondary hover:text-foreground" />
          <div className="ml-auto flex items-center gap-1">
            {topAction && <div className="mr-1 hidden sm:block">{topAction}</div>}
            <LangSwitch />
            <div className="ml-1 flex items-center gap-2.5 rounded-full border border-border py-1 pr-1 pl-1 sm:pl-3">
              <span className="hidden text-[13px] font-medium sm:block">{user.firstName} {user.lastName}</span>
              <span className="grid size-8 place-items-center rounded-full bg-primary text-[12px] font-semibold text-primary-foreground">{initials}</span>
            </div>
            <form action={logout}>
              <button className="grid size-9 place-items-center rounded-full text-muted-foreground hover:bg-secondary hover:text-destructive" title={logoutLabel} aria-label={logoutLabel}>
                <LogOut className="size-4" />
              </button>
            </form>
          </div>
        </header>
        <main className="flex-1 py-5 sm:py-7">
          <section>
            <div className="container">{children}</div>
          </section>
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
}
