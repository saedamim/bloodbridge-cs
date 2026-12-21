import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { PageTitle } from "@/components/dashboard/page-title";
import { RequestsList } from "@/components/requests/requests-list";
import { getSession } from "@/lib/session";

export const metadata: Metadata = { title: "My Donation Requests" };

export default async function MyRequestsPage() {
  const session = await getSession();
  if (!session) redirect("/login");

  return (
    <>
      <PageTitle title="My donation requests" description="Everything you have asked for, in one place." />
      <RequestsList scope="mine" user={{ id: session.user.id, role: session.user.role }} />
    </>
  );
}
