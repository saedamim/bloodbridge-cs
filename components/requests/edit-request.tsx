"use client";

import { RequestForm } from "@/components/requests/request-form";
import { useApi } from "@/hooks/use-api";
import type { DonationRequest } from "@/lib/types";

export function EditRequest({
  id,
  requester,
}: {
  id: string;
  requester: { name: string; email: string; blocked: boolean };
}) {
  const { data, error, loading } = useApi<DonationRequest>(`/api/donation-requests/${id}`);
  if (loading) return <p className="py-10 text-center text-muted-foreground">Loading…</p>;
  if (error || !data) return <p role="alert" className="py-10 text-center text-destructive">{error ?? "Request not found"}</p>;
  return <RequestForm requester={requester} existing={data} />;
}
