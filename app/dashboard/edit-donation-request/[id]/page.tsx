import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { PageTitle } from "@/components/dashboard/page-title";
import { EditRequest } from "@/components/requests/edit-request";
import { getSession } from "@/lib/session";

export const metadata: Metadata = { title: "Edit Donation Request" };

export default async function EditRequestPage({ params }: PageProps<"/dashboard/edit-donation-request/[id]">) {
  const session = await getSession();
  if (!session) redirect("/login");
  const { id } = await params;
  const { name, email, status } = session.user;

  return (
    <div className="max-w-4xl">
      <PageTitle title="Edit donation request" />
      <EditRequest id={id} requester={{ name, email, blocked: status === "blocked" }} />
    </div>
  );
}
