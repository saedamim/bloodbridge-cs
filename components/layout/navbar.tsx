"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { UserMenu, type NavUser } from "@/components/layout/user-menu";
import { Logo } from "@/components/shared/logo";
import { Button, buttonVariants } from "@/components/ui/button";

const publicLinks = [{ href: "/donation-requests", label: "Donation Requests" }];
const memberLinks = [...publicLinks, { href: "/dashboard/funding", label: "Funding" }];

export function Navbar({ user }: { user: NavUser | null }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const items = (user ? memberLinks : publicLinks).map((link) => (
    <Link
      key={link.href}
      href={link.href}
      onClick={() => setOpen(false)}
      aria-current={pathname === link.href ? "page" : undefined}
      className="rounded-lg px-3 py-2 text-sm font-medium hover:bg-accent aria-[current=page]:text-primary"
    >
      {link.label}
    </Link>
  ));

  const login = user ? null : (
    <Link
      href="/login"
      onClick={() => setOpen(false)}
      className={buttonVariants({ size: "xl" })}
    >
      Login
    </Link>
  );

  return (
    <header className="sticky top-0 z-40 border-b bg-background/95 backdrop-blur">
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4">
        <Logo />
        <div className="hidden items-center gap-4 md:flex">
          {items}
          {login}
        </div>
        <div className="flex items-center gap-1">
          {user && <UserMenu user={user} />}
          <Button
            variant="ghost"
            size="icon-lg"
            className="md:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen(!open)}
          >
            {open ? <X /> : <Menu />}
          </Button>
        </div>
      </nav>
      {open && (
        <div className="flex flex-col gap-2 border-t px-4 py-4 md:hidden">
          {items}
          {login}
        </div>
      )}
    </header>
  );
}
