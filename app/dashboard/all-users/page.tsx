import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { PageTitle } from "@/components/dashboard/page-title";
import { UsersList } from "@/components/users/users-list";
import { getSession } from "@/lib/session";

export const metadata: Metadata = { title: "All Users" };

export default async function AllUsersPage() {
  const session = await getSession();
  if (!session) redirect("/login");
  // the server enforces this too; this just keeps other roles off the page
  if (session.user.role !== "admin") redirect("/dashboard");

  return (
    <>
      <PageTitle title="All users" description="Block accounts or change who is a volunteer or admin." />
      <UsersList currentUserId={session.user.id} />
    </>
  );
}
