import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { PageTitle } from "@/components/dashboard/page-title";
import { RequestsList } from "@/components/requests/requests-list";
import { getSession } from "@/lib/session";

export const metadata: Metadata = { title: "All Blood Donation Requests" };

export default async function AllRequestsPage() {
  const session = await getSession();
  if (!session) redirect("/login");
  // the server enforces this too; this just keeps donors off the page
  if (session.user.role !== "admin" && session.user.role !== "volunteer") redirect("/dashboard");

  return (
    <>
      <PageTitle
        title="All blood donation requests"
        description={
          session.user.role === "admin"
            ? "Manage every request on the platform."
            : "You can follow every request and update its status."
        }
      />
      <RequestsList scope="all" user={{ id: session.user.id, role: session.user.role }} />
    </>
  );
}
