import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { Footer } from "@/components/layout/footer";
import { Navbar } from "@/components/layout/navbar";
import { RequestDetails } from "@/components/requests/request-details";
import { getSession } from "@/lib/session";

export const metadata: Metadata = { title: "Donation Request" };

export default async function RequestPage({ params }: PageProps<"/donation-requests/[id]">) {
  const { id } = await params;
  const session = await getSession();
  // private page: send visitors to login and bring them back afterwards
  if (!session) redirect(`/login?next=${encodeURIComponent(`/donation-requests/${id}`)}`);
  const { name, email, image, status } = session.user;

  return (
    <>
      <Navbar user={{ name, image }} />
      <main className="mx-auto w-full max-w-3xl flex-1 px-4 py-10">
        <RequestDetails id={id} user={{ name, email, blocked: status === "blocked" }} />
      </main>
      <Footer />
    </>
  );
}
