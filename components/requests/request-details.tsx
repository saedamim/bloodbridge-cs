"use client";

import { useState } from "react";
import { StatusBadge } from "@/components/requests/status-badge";
import { Field, FormError, inputClass } from "@/components/shared/form-field";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { useApi } from "@/hooks/use-api";
import { api } from "@/lib/api";
import { formatDate, formatTime } from "@/lib/format";
import type { DonationRequest } from "@/lib/types";

type Props = { id: string; user: { name: string; email: string; blocked: boolean } };

function Row({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="grid gap-1 py-3 sm:grid-cols-[12rem_1fr]">
      <dt className="text-sm font-medium text-muted-foreground">{label}</dt>
      <dd className="break-words">{children}</dd>
    </div>
  );
}

export function RequestDetails({ id, user }: Props) {
  const { data: request, error, loading, reload } = useApi<DonationRequest>(`/api/donation-requests/${id}`);
  const [open, setOpen] = useState(false);
  const [busy, setBusy] = useState(false);
  const [donateError, setDonateError] = useState("");

  if (loading) return <p className="py-20 text-center text-muted-foreground">Loading…</p>;
  if (error || !request) {
    return <p role="alert" className="py-20 text-center text-destructive">{error ?? "Request not found"}</p>;
  }

  async function confirm(event: React.FormEvent) {
    event.preventDefault();
    setDonateError("");
    setBusy(true);
    try {
      await api(`/api/donation-requests/${id}/donate`, { method: "PATCH" });
      setOpen(false);
      reload();
    } catch (err) {
      setDonateError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="rounded-2xl border bg-card p-5 sm:p-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="font-heading text-2xl font-semibold">
          {request.bloodGroup} blood for {request.recipientName}
        </h2>
        <StatusBadge status={request.status} />
      </div>
      <dl className="mt-4 divide-y">
        <Row label="Recipient">{request.recipientName}</Row>
        <Row label="Location">{request.recipientUpazila}, {request.recipientDistrict}</Row>
        <Row label="Hospital">{request.hospitalName}</Row>
        <Row label="Address">{request.address}</Row>
        <Row label="Blood group"><span className="font-semibold text-primary">{request.bloodGroup}</span></Row>
        <Row label="Date and time">{formatDate(request.donationDate)} at {formatTime(request.donationTime)}</Row>
        <Row label="Message">{request.message}</Row>
        <Row label="Requested by">{request.requesterName} ({request.requesterEmail})</Row>
        {request.status === "inprogress" && request.donor && (
          <Row label="Donor">{request.donor.name} ({request.donor.email})</Row>
        )}
      </dl>

      {request.status === "pending" && (
        <div className="mt-6">
          <Button size="xl" disabled={user.blocked} onClick={() => setOpen(true)}>Donate</Button>
          {user.blocked && <p className="mt-2 text-sm text-destructive">Blocked accounts cannot donate.</p>}
        </div>
      )}

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Confirm your donation</DialogTitle>
            <DialogDescription>
              The requester will see your name and email, and the request will move to in progress.
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={confirm} className="grid gap-4">
            <Field label="Donor name"><input value={user.name} readOnly className={inputClass} /></Field>
            <Field label="Donor email"><input value={user.email} readOnly className={inputClass} /></Field>
            <FormError message={donateError} />
            <Button type="submit" size="xl" disabled={busy}>{busy ? "Confirming…" : "Confirm"}</Button>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}
