import Link from "next/link";
import { Search, UserPlus } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";

export function Banner() {
  return (
    <section className="bg-secondary">
      <div className="mx-auto max-w-6xl px-4 py-20 text-center sm:py-28">
        <h1 className="mx-auto max-w-3xl font-heading text-4xl font-semibold tracking-tight sm:text-6xl">
          Someone nearby is waiting for your blood group
        </h1>
        <p className="mx-auto mt-6 max-w-xl text-lg leading-8 text-muted-foreground">
          Join BloodBridge to answer requests in your district, or find a donor
          when your family needs one.
        </p>
        <div className="mt-10 flex flex-col justify-center gap-3 sm:flex-row">
          <Link href="/register" className={buttonVariants({ size: "xl" })}>
            <UserPlus aria-hidden /> Join as a donor
          </Link>
          <Link href="/search" className={buttonVariants({ size: "xl", variant: "outline" })}>
            <Search aria-hidden /> Search Donors
          </Link>
        </div>
      </div>
    </section>
  );
}
