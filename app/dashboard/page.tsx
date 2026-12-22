import type { Metadata } from "next";
import { RequestsChart } from "@/components/dashboard/requests-chart";
import { StatsCards } from "@/components/dashboard/stats-cards";
import { PageTitle } from "@/components/dashboard/page-title";
import { RecentRequests } from "@/components/requests/recent-requests";
import { getSession } from "@/lib/session";

export const metadata: Metadata = { title: "Dashboard" };

export default async function DashboardPage() {
  const session = await getSession();
  const user = session?.user;
  if (!user) return null;

  return (
    <div className="space-y-8">
      <PageTitle
        title={`Welcome, ${user.name}`}
        description="Here is what is happening with your account today."
      />
      {(user.role === "admin" || user.role === "volunteer") && (
        <>
          <StatsCards />
          <RequestsChart />
        </>
      )}
      {user.role === "donor" && <RecentRequests user={{ id: user.id, role: user.role }} />}
    </div>
  );
}
