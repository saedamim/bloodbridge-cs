import Link from "next/link";
import { CalendarDays, Clock, Eye, MapPin } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { formatDate, formatTime } from "@/lib/format";
import type { PublicRequest } from "@/lib/public-api";

export function RequestCard({ request }: { request: PublicRequest }) {
  return (
    <article className="flex h-full flex-col rounded-2xl border bg-card p-5 transition hover:-translate-y-1 hover:shadow-lg">
      <div className="flex items-center gap-4">
        <span className="grid size-14 shrink-0 place-items-center rounded-xl bg-primary font-heading text-xl font-semibold text-primary-foreground">
          {request.bloodGroup}
        </span>
        <div className="min-w-0">
          <h2 className="truncate font-heading text-lg font-semibold">{request.recipientName}</h2>
          <p className="text-sm text-muted-foreground">Needs {request.bloodGroup} blood</p>
        </div>
      </div>
      <ul className="mt-5 flex-1 space-y-2.5 text-sm">
        <li className="flex items-start gap-2">
          <MapPin className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden />
          {request.recipientUpazila}, {request.recipientDistrict}
        </li>
        <li className="flex items-center gap-2">
          <CalendarDays className="size-4 shrink-0 text-primary" aria-hidden />
          {formatDate(request.donationDate)}
        </li>
        <li className="flex items-center gap-2">
          <Clock className="size-4 shrink-0 text-primary" aria-hidden />
          {formatTime(request.donationTime)}
        </li>
      </ul>
      <Link
        href={`/donation-requests/${request.id}`}
        aria-label={`View request for ${request.recipientName}`}
        className={buttonVariants({ size: "xl", className: "mt-5 w-full" })}
      >
        <Eye aria-hidden /> View
      </Link>
    </article>
  );
}
