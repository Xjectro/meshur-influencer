'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef } from 'react';
import {
  SidebarGroup, SidebarGroupContent, SidebarGroupLabel, SidebarMenu, SidebarMenuBadge, SidebarMenuButton, SidebarMenuItem, useSidebar,
} from '@/shared/ui/primitives/sidebar';

export type NavItem = { href: string; label: string; icon: React.ReactNode; badge?: number };
export type NavGroup = { title?: string; items: NavItem[] };

/** shadcn sidebar menu in the Meşhur theme: orange active item, rounded rows, icon-only when collapsed. */
export function SideNav({ groups }: { groups: NavGroup[] }) {
  const path = usePathname();
  const { setOpenMobile } = useSidebar();
  // Close the phone drawer only when the page really changes — not when the drawer mounts (that closed it
  // right after opening).
  const last = useRef(path);
  useEffect(() => {
    if (last.current === path) return;
    last.current = path;
    setOpenMobile(false);
  }, [path, setOpenMobile]);
  const active = (href: string) => (href === '/' ? path === '/' : path.startsWith(href));
  return (
    <>
      {groups.map((g, gi) => (
        <SidebarGroup key={gi} className="py-1">
          {g.title && <SidebarGroupLabel className="text-[11px] font-semibold tracking-wider uppercase">{g.title}</SidebarGroupLabel>}
          <SidebarGroupContent>
            <SidebarMenu className="gap-0.5">
              {g.items.map((i) => {
                const on = active(i.href);
                return (
                  <SidebarMenuItem key={i.href}>
                    <SidebarMenuButton asChild isActive={on} tooltip={i.label}
                      className="h-10 rounded-xl px-3 text-[14px] font-medium text-muted-foreground hover:text-foreground data-[active=true]:bg-primary data-[active=true]:font-semibold data-[active=true]:text-primary-foreground [&>svg]:size-[18px]">
                      <Link href={i.href} onClick={() => setOpenMobile(false)}>{i.icon}<span>{i.label}</span></Link>
                    </SidebarMenuButton>
                    {!!i.badge && (
                      <SidebarMenuBadge className={on ? '!top-1/2 right-2.5 grid h-5 min-w-5 -translate-y-1/2 place-items-center rounded-full bg-primary-foreground px-1.5 text-[11px] leading-none font-bold text-primary tabular-nums' : '!top-1/2 right-2.5 grid h-5 min-w-5 -translate-y-1/2 place-items-center rounded-full bg-primary px-1.5 text-[11px] leading-none font-bold text-primary-foreground tabular-nums'}>{i.badge}</SidebarMenuBadge>
                    )}
                  </SidebarMenuItem>
                );
              })}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      ))}
    </>
  );
}
