import { ClipboardList, HandHeart, UserPlus } from "lucide-react";
import { Reveal } from "@/components/shared/reveal";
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
          {steps.map(({ icon: Icon, title, text }, index) => (
            <li key={title} className="h-full">
              <Reveal delay={index * 0.12} className="h-full">
                <div className="group relative h-full overflow-hidden rounded-2xl border bg-card p-6 transition hover:-translate-y-1 hover:border-primary/40 hover:shadow-lg">
                  <span aria-hidden className="absolute -top-3 right-3 font-heading text-8xl font-semibold text-primary/8">
                    {index + 1}
                  </span>
                  <span className="grid size-12 place-items-center rounded-xl bg-secondary text-primary transition group-hover:bg-primary group-hover:text-primary-foreground">
                    <Icon className="size-6" aria-hidden />
                  </span>
                  <h3 className="mt-5 font-heading text-xl font-semibold">{title}</h3>
                  <p className="mt-2 leading-7 text-muted-foreground">{text}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
