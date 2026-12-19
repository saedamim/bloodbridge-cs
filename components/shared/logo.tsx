import Link from "next/link";
import { Droplet } from "lucide-react";
import { site } from "@/lib/site";

export function Logo() {
  return (
    <Link href="/" className="inline-flex items-center gap-2">
      <span className="grid size-9 place-items-center rounded-xl bg-primary text-primary-foreground">
        <Droplet className="size-5" fill="currentColor" aria-hidden />
      </span>
      <span className="font-heading text-xl font-semibold">{site.name}</span>
    </Link>
  );
}
