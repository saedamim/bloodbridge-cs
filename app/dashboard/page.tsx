import type { Metadata } from "next";
import { PageTitle } from "@/components/dashboard/page-title";
import { getSession } from "@/lib/session";

export const metadata: Metadata = { title: "Dashboard" };

export default async function DashboardPage() {
  const session = await getSession();
  const name = session?.user.name ?? "";

  return (
    <PageTitle
      title={`Welcome, ${name}`}
      description="Here is what is happening with your account today."
    />
  );
}
