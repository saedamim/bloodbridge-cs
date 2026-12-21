"use client";

import { useState } from "react";
import Link from "next/link";
import { Check, Eye, Pencil, Trash2, X } from "lucide-react";
import { StatusBadge } from "@/components/requests/status-badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { api } from "@/lib/api";
import { formatDate, formatTime } from "@/lib/format";
import type { DonationRequest } from "@/lib/types";

type Props = {
  items: DonationRequest[];
  user: { id: string; role: string };
  onChanged: () => void;
};

export function RequestsTable({ items, user, onChanged }: Props) {
  const [error, setError] = useState("");
  const [busyId, setBusyId] = useState<string | null>(null);
  const [toDelete, setToDelete] = useState<DonationRequest | null>(null);

  async function run(id: string, job: () => Promise<unknown>) {
    setError("");
    setBusyId(id);
    try {
      await job();
      onChanged();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setBusyId(null);
    }
  }

  const setStatus = (id: string, status: "done" | "canceled") =>
    run(id, () => api(`/api/donation-requests/${id}/status`, { method: "PATCH", json: { status } }));

  async function confirmDelete() {
    if (!toDelete) return;
    const { id } = toDelete;
    setToDelete(null);
    await run(id, () => api(`/api/donation-requests/${id}`, { method: "DELETE" }));
  }

  return (
    <>
      {error && (
        <p role="alert" className="mb-4 rounded-lg bg-destructive/10 px-3 py-2 text-sm text-destructive">
          {error}
        </p>
      )}
      <div className="overflow-x-auto rounded-xl border bg-card">
        <table className="w-full min-w-[56rem] text-left text-sm">
          <thead className="bg-muted text-xs tracking-wide text-muted-foreground uppercase">
            <tr>
              {["Recipient", "Location", "Date", "Time", "Blood", "Status", "Donor", "Actions"].map((head) => (
                <th key={head} scope="col" className="px-4 py-3 font-semibold">{head}</th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y">
            {items.map((row) => {
              const owner = row.requesterId === user.id;
              const canEdit = user.role === "admin" || owner;
              const canFinish = row.status === "inprogress" && (canEdit || user.role === "volunteer");
              const busy = busyId === row.id;
              return (
                <tr key={row.id} className="align-top">
                  <td className="px-4 py-3 font-medium">{row.recipientName}</td>
                  <td className="px-4 py-3">{row.recipientUpazila}, {row.recipientDistrict}</td>
                  <td className="px-4 py-3 whitespace-nowrap">{formatDate(row.donationDate)}</td>
                  <td className="px-4 py-3 whitespace-nowrap">{formatTime(row.donationTime)}</td>
                  <td className="px-4 py-3 font-semibold text-primary">{row.bloodGroup}</td>
                  <td className="px-4 py-3"><StatusBadge status={row.status} /></td>
                  <td className="min-w-44 px-4 py-3">
                    {row.status === "inprogress" && row.donor ? (
                      <>
                        <p className="font-medium">{row.donor.name}</p>
                        <p className="text-xs break-all text-muted-foreground">{row.donor.email}</p>
                      </>
                    ) : (
                      <span className="text-muted-foreground">-</span>
                    )}
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex flex-wrap items-center gap-1.5">
                      {canFinish && (
                        <>
                          <Button size="sm" disabled={busy} onClick={() => setStatus(row.id, "done")}>
                            <Check aria-hidden /> Done
                          </Button>
                          <Button size="sm" variant="outline" disabled={busy} onClick={() => setStatus(row.id, "canceled")}>
                            <X aria-hidden /> Cancel
                          </Button>
                        </>
                      )}
                      {canEdit && (
                        <Link
                          href={`/dashboard/edit-donation-request/${row.id}`}
                          aria-label={`Edit request for ${row.recipientName}`}
                          className="grid size-8 place-items-center rounded-lg border hover:bg-muted"
                        >
                          <Pencil className="size-4" aria-hidden />
                        </Link>
                      )}
                      {canEdit && (
                        <Button
                          size="icon"
                          variant="outline"
                          disabled={busy}
                          aria-label={`Delete request for ${row.recipientName}`}
                          onClick={() => setToDelete(row)}
                        >
                          <Trash2 aria-hidden />
                        </Button>
                      )}
                      <Link
                        href={`/donation-requests/${row.id}`}
                        aria-label={`View request for ${row.recipientName}`}
                        className="grid size-8 place-items-center rounded-lg border hover:bg-muted"
                      >
                        <Eye className="size-4" aria-hidden />
                      </Link>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <Dialog open={!!toDelete} onOpenChange={(open) => !open && setToDelete(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Delete this request?</DialogTitle>
            <DialogDescription>
              The request for {toDelete?.recipientName} will be removed for good. This cannot be undone.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="outline" onClick={() => setToDelete(null)}>Keep it</Button>
            <Button onClick={confirmDelete}>Yes, delete</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}
