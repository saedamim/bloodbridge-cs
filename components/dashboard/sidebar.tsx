"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { House, LogOut, Menu, X } from "lucide-react";
import { Avatar } from "@/components/shared/avatar";
import { Logo } from "@/components/shared/logo";
import { useLogout } from "@/components/shared/use-logout";
import { Button } from "@/components/ui/button";
import { navFor } from "@/lib/dashboard-nav";

type SidebarUser = { name: string; image?: string | null; role: string };

export function Sidebar({ user }: { user: SidebarUser }) {
  const pathname = usePathname();
  const logout = useLogout();
  const [open, setOpen] = useState(false);

  const panel = (
    <div className="flex h-full flex-col bg-sidebar text-sidebar-foreground">
      <div className="flex h-16 items-center justify-between px-4">
        <Logo />
        <Button variant="ghost" size="icon" className="md:hidden hover:bg-sidebar-accent" aria-label="Close menu" onClick={() => setOpen(false)}>
          <X />
        </Button>
      </div>
      <nav aria-label="Dashboard" className="flex-1 space-y-1 overflow-y-auto px-3 py-2">
        {navFor(user.role).map(({ href, label, icon: Icon }) => (
          <Link
            key={href}
            href={href}
            onClick={() => setOpen(false)}
            aria-current={pathname === href ? "page" : undefined}
            className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-sidebar-foreground/80 hover:bg-sidebar-accent hover:text-sidebar-accent-foreground aria-[current=page]:bg-sidebar-primary aria-[current=page]:text-sidebar-primary-foreground"
          >
            <Icon className="size-5" aria-hidden /> {label}
          </Link>
        ))}
      </nav>
      <div className="space-y-1 border-t border-sidebar-border p-3">
        <div className="flex items-center gap-3 px-3 py-2">
          <Avatar name={user.name} image={user.image} />
          <div className="min-w-0">
            <p className="truncate text-sm font-semibold">{user.name}</p>
            <p className="text-xs text-sidebar-foreground/70 capitalize">{user.role}</p>
          </div>
        </div>
        <Link href="/" className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-sidebar-foreground/80 hover:bg-sidebar-accent">
          <House className="size-5" aria-hidden /> Home
        </Link>
        <button onClick={logout} className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-sidebar-foreground/80 hover:bg-sidebar-accent">
          <LogOut className="size-5" aria-hidden /> Logout
        </button>
      </div>
    </div>
  );

  return (
    <>
      <header className="sticky top-0 z-30 flex h-14 items-center gap-3 border-b bg-background px-4 md:hidden">
        <Button variant="ghost" size="icon-lg" aria-label="Open menu" aria-expanded={open} onClick={() => setOpen(true)}>
          <Menu />
        </Button>
        <Logo />
      </header>
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-64 md:block">{panel}</aside>
      {open && (
        <div className="fixed inset-0 z-40 md:hidden" onKeyDown={(e) => e.key === "Escape" && setOpen(false)}>
          <button aria-label="Close menu" className="absolute inset-0 bg-foreground/50" onClick={() => setOpen(false)} />
          <aside className="absolute inset-y-0 left-0 w-72 max-w-[85%]">{panel}</aside>
        </div>
      )}
    </>
  );
}
