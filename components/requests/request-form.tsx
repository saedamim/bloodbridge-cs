"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Field, FormError, inputClass } from "@/components/shared/form-field";
import { Button } from "@/components/ui/button";
import { api } from "@/lib/api";
import { BLOOD_GROUPS } from "@/lib/blood";
import { DISTRICTS, getUpazilas } from "@/lib/locations";
import type { DonationRequest } from "@/lib/types";

type Props = {
  requester: { name: string; email: string; blocked: boolean };
  /** When given, the form edits this request instead of creating one. */
  existing?: DonationRequest;
};

export function RequestForm({ requester, existing }: Props) {
  const router = useRouter();
  const [district, setDistrict] = useState(existing?.recipientDistrict ?? "");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const today = new Date().toLocaleDateString("en-CA"); // YYYY-MM-DD in local time

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setBusy(true);
    const form = new FormData(event.currentTarget);
    const text = (key: string) => String(form.get(key)).trim();
    try {
      await api(existing ? `/api/donation-requests/${existing.id}` : "/api/donation-requests", {
        method: existing ? "PATCH" : "POST",
        json: {
          recipientName: text("recipientName"),
          recipientDistrict: text("recipientDistrict"),
          recipientUpazila: text("recipientUpazila"),
          hospitalName: text("hospitalName"),
          address: text("address"),
          bloodGroup: text("bloodGroup"),
          donationDate: text("donationDate"),
          donationTime: text("donationTime"),
          message: text("message"),
        },
      });
      router.push("/dashboard/my-donation-requests");
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
      setBusy(false);
    }
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-4 rounded-2xl border bg-card p-5 sm:grid-cols-2 sm:p-8">
      {requester.blocked && (
        <p role="alert" className="rounded-lg bg-destructive/10 px-3 py-2 text-sm text-destructive sm:col-span-2">
          Your account is blocked, so you cannot create donation requests.
        </p>
      )}
      <Field label="Requester name">
        <input value={requester.name} readOnly className={inputClass} />
      </Field>
      <Field label="Requester email">
        <input value={requester.email} readOnly className={inputClass} />
      </Field>
      <Field label="Recipient name">
        <input name="recipientName" required minLength={2} defaultValue={existing?.recipientName} className={inputClass} />
      </Field>
      <Field label="Blood group">
        <select name="bloodGroup" required defaultValue={existing?.bloodGroup ?? ""} className={inputClass}>
          <option value="" disabled>Select blood group</option>
          {BLOOD_GROUPS.map((group) => (
            <option key={group}>{group}</option>
          ))}
        </select>
      </Field>
      <Field label="Recipient district">
        <select
          name="recipientDistrict"
          required
          value={district}
          onChange={(e) => setDistrict(e.target.value)}
          className={inputClass}
        >
          <option value="" disabled>Select district</option>
          {DISTRICTS.map((name) => (
            <option key={name}>{name}</option>
          ))}
        </select>
      </Field>
      <Field label="Recipient upazila">
        <select
          key={district}
          name="recipientUpazila"
          required
          defaultValue={district === existing?.recipientDistrict ? existing.recipientUpazila : ""}
          disabled={!district}
          className={inputClass}
        >
          <option value="" disabled>Select upazila</option>
          {getUpazilas(district).map((name) => (
            <option key={name}>{name}</option>
          ))}
        </select>
      </Field>
      <Field label="Hospital name" className="sm:col-span-2">
        <input name="hospitalName" required minLength={2} placeholder="Dhaka Medical College Hospital" defaultValue={existing?.hospitalName} className={inputClass} />
      </Field>
      <Field label="Full address" className="sm:col-span-2">
        <input name="address" required minLength={2} placeholder="Zahir Raihan Rd, Dhaka" defaultValue={existing?.address} className={inputClass} />
      </Field>
      <Field label="Donation date">
        <input name="donationDate" type="date" required min={existing ? undefined : today} defaultValue={existing?.donationDate} className={inputClass} />
      </Field>
      <Field label="Donation time">
        <input name="donationTime" type="time" required defaultValue={existing?.donationTime} className={inputClass} />
      </Field>
      <Field label="Why is blood needed?" className="sm:col-span-2">
        <textarea name="message" required minLength={10} rows={4} defaultValue={existing?.message} className={`${inputClass} h-auto py-2.5`} />
      </Field>
      <div className="grid gap-4 sm:col-span-2">
        <FormError message={error} />
        <Button type="submit" size="xl" disabled={busy || (!existing && requester.blocked)}>
          {busy ? "Saving…" : existing ? "Update donation request" : "Request"}
        </Button>
      </div>
    </form>
  );
}
