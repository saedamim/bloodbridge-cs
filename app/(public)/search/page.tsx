import type { Metadata } from "next";
import { DonorSearch } from "@/components/search/donor-search";
import { SectionHeading } from "@/components/shared/section-heading";

export const metadata: Metadata = {
  title: "Search Donors",
  description: "Find blood donors by blood group, district and upazila.",
};

export default function SearchPage() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-14">
      <SectionHeading
        title="Search donors"
        description="Pick a blood group and a place to see who can help. Results show only after you search."
      />
      <DonorSearch />
    </section>
  );
}
