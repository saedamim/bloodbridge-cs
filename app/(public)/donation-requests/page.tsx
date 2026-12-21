import type { Metadata } from "next";
import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { RequestCard } from "@/components/requests/request-card";
import { SectionHeading } from "@/components/shared/section-heading";
import { buttonVariants } from "@/components/ui/button";
import { getPendingRequests } from "@/lib/public-api";

export const metadata: Metadata = {
  title: "Blood Donation Requests",
  description: "People who need blood right now. Pick a request and offer to donate.",
};

const PAGE_SIZE = 9;

export default async function DonationRequestsPage({ searchParams }: PageProps<"/donation-requests">) {
  const raw = Number((await searchParams).page);
  const page = Number.isInteger(raw) && raw > 0 ? raw : 1;
  const data = await getPendingRequests(page, PAGE_SIZE);

  return (
    <section className="mx-auto max-w-6xl px-4 py-14">
      <SectionHeading
        title="Blood donation requests"
        description="These requests are waiting for a donor. Open one to see the details and offer your help."
      />

      {!data && (
        <p role="alert" className="rounded-xl border bg-card py-12 text-center text-muted-foreground">
          We could not load the requests right now. Please try again in a moment.
        </p>
      )}

      {data && data.items.length === 0 && (
        <div className="rounded-xl border bg-card py-12 text-center">
          <p className="text-muted-foreground">There are no pending requests at the moment.</p>
          <Link href="/register" className={buttonVariants({ size: "xl", className: "mt-5" })}>
            Join as a donor
          </Link>
        </div>
      )}

      {data && data.items.length > 0 && (
        <>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {data.items.map((request) => (
              <RequestCard key={request.id} request={request} />
            ))}
          </div>
          <nav aria-label="Pages" className="mt-10 flex items-center justify-between">
            <p className="text-sm text-muted-foreground">
              Page {data.page} of {data.pages}
            </p>
            <div className="flex gap-2">
              {data.page > 1 ? (
                <Link href={`/donation-requests?page=${data.page - 1}`} className={buttonVariants({ variant: "outline", size: "lg" })}>
                  <ChevronLeft aria-hidden /> Previous
                </Link>
              ) : null}
              {data.page < data.pages ? (
                <Link href={`/donation-requests?page=${data.page + 1}`} className={buttonVariants({ variant: "outline", size: "lg" })}>
                  Next <ChevronRight aria-hidden />
                </Link>
              ) : null}
            </div>
          </nav>
        </>
      )}
    </section>
  );
}
