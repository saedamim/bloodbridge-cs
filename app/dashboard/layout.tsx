import { redirect } from "next/navigation";
import { ChatWidget } from "@/components/chat/chat-widget";
import { Sidebar } from "@/components/dashboard/sidebar";
import { getSession } from "@/lib/session";

export default async function DashboardLayout({ children }: { children: React.ReactNode }) {
  // Checked on the server on every request, so a reload keeps you signed in
  const session = await getSession();
  if (!session) redirect("/login");

  const { name, image, role } = session.user;
  return (
    <div className="min-h-screen bg-muted/40">
      <Sidebar user={{ name, image, role }} />
      <main className="p-4 sm:p-6 md:ml-64 lg:p-8">{children}</main>
      <ChatWidget />
    </div>
  );
}
