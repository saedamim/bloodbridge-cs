"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { GiveFundDialog } from "@/components/funding/give-fund-dialog";
import { Button } from "@/components/ui/button";
import { useApi } from "@/hooks/use-api";
import { api } from "@/lib/api";
import { formatDateTime, formatMoney } from "@/lib/format";
import type { FundList } from "@/lib/types";

const PAGE_SIZE = 8;

type Props = { sessionId?: string; canceled?: boolean };

export function FundingView({ sessionId, canceled }: Props) {
  const router = useRouter();
  const [page, setPage] = useState(1);
  const [notice, setNotice] = useState<{ ok: boolean; text: string } | null>(
    canceled ? { ok: false, text: "Payment canceled. You were not charged." } : null
  );
  const { data, error, loading, reload } = useApi<FundList>(`/api/funds?page=${page}&limit=${PAGE_SIZE}`);

  // back from Stripe: ask the server to verify the payment, then clean the address bar
  useEffect(() => {
    if (!sessionId) return;
    let cancelled = false;
    api("/api/funds/confirm", { method: "POST", json: { sessionId } })
      .then(() => !cancelled && setNotice({ ok: true, text: "Thank you! Your fund was received." }))
      .catch((err: Error) => !cancelled && setNotice({ ok: false, text: err.message }))
      .finally(() => {
        if (cancelled) return;
        reload();
        router.replace("/dashboard/funding");
      });
    return () => {
      cancelled = true;
    };
  }, [sessionId, reload, router]);

  return (
    <div className="space-y-6">
      {notice && (
        <p
          role={notice.ok ? "status" : "alert"}
          className={`rounded-lg px-3 py-2 text-sm ${notice.ok ? "bg-emerald-100 text-emerald-900" : "bg-destructive/10 text-destructive"}`}
        >
          {notice.text}
        </p>
      )}

      <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border bg-card p-5">
        <div>
          <p className="text-sm text-muted-foreground">Total funds raised</p>
          <p className="font-heading text-3xl font-semibold">{data ? formatMoney(data.totalAmount) : "…"}</p>
        </div>
        <GiveFundDialog />
      </div>

      {error && <p role="alert" className="rounded-lg bg-destructive/10 px-3 py-2 text-sm text-destructive">{error}</p>}
      {loading && !data && <p className="py-10 text-center text-muted-foreground">Loading funds…</p>}
      {data && data.items.length === 0 && (
        <p className="rounded-xl border bg-card py-12 text-center text-muted-foreground">
          No funds yet. Be the first to give.
        </p>
      )}
      {data && data.items.length > 0 && (
        <>
          <div className="overflow-x-auto rounded-xl border bg-card">
            <table className="w-full min-w-[28rem] text-left text-sm">
              <thead className="bg-muted text-xs tracking-wide text-muted-foreground uppercase">
                <tr>
                  {["Name", "Amount", "Date"].map((head) => (
                    <th key={head} scope="col" className="px-4 py-3 font-semibold">{head}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y">
                {data.items.map((fund) => (
                  <tr key={fund.id}>
                    <td className="px-4 py-3 font-medium">{fund.name}</td>
                    <td className="px-4 py-3 font-semibold text-primary">{formatMoney(fund.amount)}</td>
                    <td className="px-4 py-3 whitespace-nowrap">{formatDateTime(fund.createdAt)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="flex items-center justify-between">
            <p className="text-sm text-muted-foreground">
              Page {data.page} of {data.pages} · {data.total} fund{data.total === 1 ? "" : "s"}
            </p>
            <div className="flex gap-2">
              <Button variant="outline" size="lg" disabled={page <= 1} onClick={() => setPage(page - 1)}>Previous</Button>
              <Button variant="outline" size="lg" disabled={page >= data.pages} onClick={() => setPage(page + 1)}>Next</Button>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
