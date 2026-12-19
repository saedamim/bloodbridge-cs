import { CircleCheck } from "lucide-react";
import { Reveal } from "@/components/shared/reveal";
import { SectionHeading } from "@/components/shared/section-heading";

const stages = [
  {
    title: "Before you donate",
    tips: ["Sleep well the night before", "Eat a proper meal", "Drink plenty of water", "Tell the staff about any illness or medicine"],
  },
  {
    title: "After you donate",
    tips: ["Rest for a few minutes", "Keep drinking fluids", "Avoid heavy lifting that day", "Sit or lie down if you feel dizzy"],
  },
];

export function Care() {
  return (
    <section className="mx-auto max-w-5xl px-4 py-20">
      <SectionHeading
        title="Donate safely"
        description="Simple habits that make the day easier. Ask a health professional about your own eligibility."
      />
      <div className="grid gap-4 md:grid-cols-2">
        {stages.map((stage, index) => (
          <Reveal key={stage.title} delay={index * 0.12} className="h-full">
            <div className="h-full rounded-2xl border bg-card p-6">
              <h3 className="font-heading text-xl font-semibold">{stage.title}</h3>
              <ul className="mt-5 space-y-3">
                {stage.tips.map((tip) => (
                  <li key={tip} className="flex items-start gap-3">
                    <CircleCheck className="mt-0.5 size-5 shrink-0 text-chart-2" aria-hidden />
                    {tip}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
