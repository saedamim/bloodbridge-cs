import { MapPin } from "lucide-react";
import { Avatar } from "@/components/shared/avatar";
import type { Donor } from "@/lib/types";

export function DonorCard({ donor }: { donor: Donor }) {
  return (
    <article className="flex h-full items-center gap-4 rounded-2xl border bg-card p-5">
      <Avatar name={donor.name} image={donor.image} className="size-16" />
      <div className="min-w-0 flex-1">
        <h3 className="truncate font-heading text-lg font-semibold">{donor.name}</h3>
        <p className="mt-1 flex items-start gap-1.5 text-sm text-muted-foreground">
          <MapPin className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden />
          {donor.upazila}, {donor.district}
        </p>
      </div>
      <span
        aria-label={`Blood group ${donor.bloodGroup}`}
        className="grid size-12 shrink-0 place-items-center rounded-xl bg-primary font-heading text-lg font-semibold text-primary-foreground"
      >
        {donor.bloodGroup}
      </span>
    </article>
  );
}
