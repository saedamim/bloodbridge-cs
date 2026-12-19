import Link from "next/link";
import { UserPlus } from "lucide-react";
import { Reveal } from "@/components/shared/reveal";
import { buttonVariants } from "@/components/ui/button";

export function JoinCta() {
  return (
    <section className="px-4 pb-20">
      <Reveal className="mx-auto max-w-6xl rounded-3xl bg-primary px-6 py-14 text-center text-primary-foreground">
        <h2 className="font-heading text-3xl font-semibold tracking-tight sm:text-4xl">
          Your name could be the one they find
        </h2>
        <p className="mx-auto mt-3 max-w-xl leading-7 text-primary-foreground/85">
          Registering takes your blood group and your area. You choose which requests to answer.
        </p>
        <Link href="/register" className={buttonVariants({ size: "xl", variant: "secondary", className: "mt-8" })}>
          <UserPlus aria-hidden /> Join as a donor
        </Link>
      </Reveal>
    </section>
  );
}
