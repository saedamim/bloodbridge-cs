import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { PageTitle } from "@/components/dashboard/page-title";
import { ProfileForm } from "@/components/dashboard/profile-form";
import { getSession } from "@/lib/session";

export const metadata: Metadata = { title: "Profile" };

export default async function ProfilePage() {
  const session = await getSession();
  if (!session) redirect("/login");

  const { name, email, image, bloodGroup, district, upazila, role, status } = session.user;
  return (
    <div className="max-w-3xl">
      <PageTitle title="My profile" description="View and update your information." />
      <ProfileForm user={{ name, email, image, bloodGroup, district, upazila, role, status }} />
    </div>
  );
}
