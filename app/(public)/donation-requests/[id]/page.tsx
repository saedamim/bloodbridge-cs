import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { RequestDetails } from "@/components/requests/request-details";
import { getSession } from "@/lib/session";

export const metadata: Metadata = { title: "Donation Request" };

export default async function RequestPage({ params }: PageProps<"/donation-requests/[id]">) {
  const { id } = await params;
  const session = await getSession();
  // private page: send visitors to login and bring them back afterwards
  if (!session) redirect(`/login?next=${encodeURIComponent(`/donation-requests/${id}`)}`);
  const { name, email, status } = session.user;

  return (
    <div className="mx-auto w-full max-w-3xl px-4 py-10">
      <RequestDetails id={id} user={{ name, email, blocked: status === "blocked" }} />
    </div>
  );
}
