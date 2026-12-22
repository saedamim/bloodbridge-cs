import type { Metadata } from "next";
import { PageTitle } from "@/components/dashboard/page-title";
import { FundingView } from "@/components/funding/funding-view";

export const metadata: Metadata = { title: "Funding" };

export default async function FundingPage({ searchParams }: PageProps<"/dashboard/funding">) {
  const params = await searchParams;
  const sessionId = typeof params.session_id === "string" ? params.session_id : undefined;

  return (
    <>
      <PageTitle title="Funding" description="Every gift keeps BloodBridge running. Thank you." />
      <FundingView sessionId={sessionId} canceled={params.canceled === "1"} />
    </>
  );
}
