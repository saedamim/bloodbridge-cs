"use client";

import { useState } from "react";
import { SectionHeading } from "@/components/shared/section-heading";
import { Button } from "@/components/ui/button";
import { BLOOD_GROUPS, canDonate, type BloodGroup } from "@/lib/blood";

function GroupList({ title, groups }: { title: string; groups: BloodGroup[] }) {
  return (
    <div className="rounded-xl border bg-card p-6">
      <h3 className="font-heading text-lg font-semibold">{title}</h3>
      <ul className="mt-4 flex flex-wrap gap-2">
        {groups.map((group) => (
          <li key={group} className="w-14 rounded-lg bg-secondary py-2 text-center font-semibold text-secondary-foreground">
            {group}
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Compatibility() {
  const [selected, setSelected] = useState<BloodGroup>("O+");

  return (
    <section className="mx-auto max-w-4xl px-4 py-20">
      <SectionHeading
        title="Who can you help?"
        description="Pick a blood group to see how red cell donation matches up."
      />
      <div className="flex flex-wrap justify-center gap-2" role="group" aria-label="Blood group">
        {BLOOD_GROUPS.map((group) => (
          <Button
            key={group}
            size="xl"
            variant={group === selected ? "default" : "outline"}
            aria-pressed={group === selected}
            className="w-16"
            onClick={() => setSelected(group)}
          >
            {group}
          </Button>
        ))}
      </div>
      <div className="mt-8 grid gap-4 sm:grid-cols-2">
        <GroupList
          title={`${selected} can give to`}
          groups={BLOOD_GROUPS.filter((g) => canDonate(selected, g))}
        />
        <GroupList
          title={`${selected} can receive from`}
          groups={BLOOD_GROUPS.filter((g) => canDonate(g, selected))}
        />
      </div>
      <p className="mt-4 text-center text-sm text-muted-foreground">
        A hospital always cross-matches blood before a transfusion.
      </p>
    </section>
  );
}
