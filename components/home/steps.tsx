import { ClipboardList, HandHeart, UserPlus } from "lucide-react";
import { SectionHeading } from "@/components/shared/section-heading";

const steps = [
  { icon: UserPlus, title: "Register", text: "Add your blood group, district and upazila so people can find you." },
  { icon: ClipboardList, title: "Find a request", text: "Browse pending requests, or create one with the hospital, date and time." },
  { icon: HandHeart, title: "Donate", text: "Confirm the request, meet at the hospital and mark the donation done." },
];

export function Steps() {
  return (
    <section className="bg-muted">
      <div className="mx-auto max-w-6xl px-4 py-20">
        <SectionHeading title="How BloodBridge works" />
        <ol className="grid gap-4 md:grid-cols-3">
          {steps.map(({ icon: Icon, title, text }) => (
            <li key={title} className="rounded-xl border bg-card p-6">
              <Icon className="size-8 text-primary" aria-hidden />
              <h3 className="mt-4 font-heading text-xl font-semibold">{title}</h3>
              <p className="mt-2 leading-7 text-muted-foreground">{text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
