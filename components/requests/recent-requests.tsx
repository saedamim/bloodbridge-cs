"use client";

import Link from "next/link";
import { RequestsTable } from "@/components/requests/requests-table";
import { buttonVariants } from "@/components/ui/button";
import { useApi } from "@/hooks/use-api";
import type { DonationRequest, Paginated } from "@/lib/types";

/** The donor's 3 newest requests. Renders nothing until there is at least one. */
export function RecentRequests({ user }: { user: { id: string; role: string } }) {
  const { data, reload } = useApi<Paginated<DonationRequest>>("/api/donation-requests/mine?limit=3");
  if (!data || data.items.length === 0) return null;

  return (
    <section>
      <h2 className="mb-4 font-heading text-xl font-semibold">Your recent donation requests</h2>
      <RequestsTable items={data.items} user={user} onChanged={reload} />
      <Link href="/dashboard/my-donation-requests" className={buttonVariants({ size: "xl", className: "mt-4" })}>
        View my all request
      </Link>
    </section>
  );
}
