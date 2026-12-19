import Link from "next/link";
import { Search, UserPlus } from "lucide-react";
import { RequestPreview } from "@/components/home/request-preview";
import { buttonVariants } from "@/components/ui/button";

export function Banner() {
  return (
    <section className="relative overflow-hidden bg-secondary">
      {/* soft colour washes behind the content */}
      <div aria-hidden className="absolute -top-32 -right-24 size-[28rem] rounded-full bg-primary/15 blur-3xl" />
      <div aria-hidden className="absolute -bottom-40 -left-32 size-[26rem] rounded-full bg-chart-3/20 blur-3xl" />

      <div className="relative mx-auto grid max-w-6xl items-center gap-14 px-4 py-20 lg:grid-cols-[1.15fr_1fr] lg:py-28">
        <div className="animate-in text-center duration-700 fade-in slide-in-from-bottom-4 motion-reduce:animate-none lg:text-left">
          <h1 className="font-heading text-4xl font-semibold tracking-tight sm:text-6xl">
            Someone nearby is waiting for <span className="text-primary">your blood group</span>
          </h1>
          <p className="mx-auto mt-6 max-w-xl text-lg leading-8 text-muted-foreground lg:mx-0">
            Join BloodBridge to answer requests in your district, or find a donor
            when your family needs one.
          </p>
          <div className="mt-10 flex flex-col justify-center gap-3 sm:flex-row lg:justify-start">
            <Link href="/register" className={buttonVariants({ size: "xl" })}>
              <UserPlus aria-hidden /> Join as a donor
            </Link>
            <Link href="/search" className={buttonVariants({ size: "xl", variant: "outline" })}>
              <Search aria-hidden /> Search Donors
            </Link>
          </div>
        </div>
        <div className="animate-in duration-1000 fade-in slide-in-from-bottom-8 motion-reduce:animate-none">
          <RequestPreview />
        </div>
      </div>
    </section>
  );
}
