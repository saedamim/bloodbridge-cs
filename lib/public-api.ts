import { API_URL } from "@/lib/api";
import type { DonationRequest, Paginated } from "@/lib/types";

export type PublicRequest = Pick<
  DonationRequest,
  "id" | "recipientName" | "recipientDistrict" | "recipientUpazila" | "bloodGroup" | "donationDate" | "donationTime"
>;

/** Pending requests for the public page. Returns null if the server cannot be reached. */
export async function getPendingRequests(page: number, limit: number): Promise<Paginated<PublicRequest> | null> {
  try {
    const res = await fetch(`${API_URL}/api/donation-requests/pending?page=${page}&limit=${limit}`, {
      cache: "no-store",
    });
    return res.ok ? await res.json() : null;
  } catch {
    return null;
  }
}
