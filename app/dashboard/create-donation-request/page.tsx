import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { PageTitle } from "@/components/dashboard/page-title";
import { RequestForm } from "@/components/requests/request-form";
import { getSession } from "@/lib/session";

export const metadata: Metadata = { title: "Create Donation Request" };

export default async function CreateRequestPage() {
  const session = await getSession();
  if (!session) redirect("/login");
  const { name, email, status } = session.user;

  return (
    <div className="max-w-4xl">
      <PageTitle title="Create donation request" description="Tell donors where and when blood is needed." />
      <RequestForm requester={{ name, email, blocked: status === "blocked" }} />
    </div>
  );
}
