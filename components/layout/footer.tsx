import Link from "next/link";
import { Mail, Phone } from "lucide-react";
import { Logo } from "@/components/shared/logo";
import { site } from "@/lib/site";

const links = [
  { href: "/donation-requests", label: "Donation requests" },
  { href: "/search", label: "Search donors" },
  { href: "/register", label: "Join as a donor" },
  { href: "/#contact", label: "Contact us" },
];

export function Footer() {
  return (
    <footer className="border-t bg-card">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:grid-cols-3">
        <div>
          <Logo />
          <p className="mt-4 max-w-xs text-sm leading-6 text-muted-foreground">
            A bridge between people who need blood and people ready to give it.
          </p>
        </div>
        <div>
          <h3 className="font-heading text-lg font-semibold">Useful links</h3>
          <ul className="mt-4 space-y-2 text-sm">
            {links.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="hover:text-primary">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="font-heading text-lg font-semibold">Reach us</h3>
          <ul className="mt-4 space-y-3 text-sm">
            <li className="flex items-center gap-2">
              <Phone className="size-4 text-primary" aria-hidden />
              {site.phone}
            </li>
            <li className="flex items-center gap-2">
              <Mail className="size-4 text-primary" aria-hidden />
              {site.email}
            </li>
          </ul>
          <a
            href="https://x.com"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Follow us on X"
            className="mt-4 inline-grid size-9 place-items-center rounded-lg border hover:text-primary"
          >
            <svg viewBox="0 0 24 24" className="size-4" fill="currentColor" aria-hidden>
              <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
            </svg>
          </a>
        </div>
      </div>
      <p className="border-t px-4 py-4 text-center text-sm text-muted-foreground">
        © 2026 {site.name}. Give blood, give time to someone.
      </p>
    </footer>
  );
}
