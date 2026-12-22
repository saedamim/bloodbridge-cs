"use client";

import { Droplets, HandCoins, Users, type LucideIcon } from "lucide-react";
import { useApi } from "@/hooks/use-api";
import { formatMoney } from "@/lib/format";
import type { Stats } from "@/lib/types";

function StatCard({ icon: Icon, label, value }: { icon: LucideIcon; label: string; value: string }) {
  return (
    <div className="flex items-center gap-4 rounded-xl border bg-card p-5">
      <span className="grid size-12 shrink-0 place-items-center rounded-full bg-primary/10 text-primary">
        <Icon className="size-6" aria-hidden />
      </span>
      <div>
        <p className="font-heading text-3xl leading-none font-semibold">{value}</p>
        <p className="mt-1.5 text-sm text-muted-foreground">{label}</p>
      </div>
    </div>
  );
}

/** Admin and volunteer overview: donors, funding and requests. */
export function StatsCards() {
  const { data, error } = useApi<Stats>("/api/stats");
  if (error) {
    return <p role="alert" className="rounded-lg bg-destructive/10 px-3 py-2 text-sm text-destructive">{error}</p>;
  }
  const show = (value: string | undefined) => value ?? "…";

  return (
    <section aria-label="Platform statistics" className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
      <StatCard icon={Users} label="Total donors" value={show(data?.totalDonors.toLocaleString("en-US"))} />
      <StatCard icon={HandCoins} label="Total funding" value={show(data && formatMoney(data.totalFunding))} />
      <StatCard icon={Droplets} label="Total blood donation requests" value={show(data?.totalRequests.toLocaleString("en-US"))} />
    </section>
  );
}
