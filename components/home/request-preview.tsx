"use client";

import { motion } from "motion/react";
import { CalendarDays, Check, Droplet, MapPin } from "lucide-react";

const stages = ["Pending", "In progress", "Done"];

/** An illustration of one request. It is labelled as an example, not live data. */
export function RequestPreview() {
  return (
    <div className="relative mx-auto w-full max-w-sm">
      <div aria-hidden className="absolute inset-0 translate-x-3 translate-y-3 rotate-3 rounded-3xl bg-primary/15" />
      <motion.figure
        className="relative rounded-3xl border bg-card p-6 shadow-xl shadow-primary/10"
        animate={{ y: [0, -8, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      >
        <figcaption className="text-xs font-semibold tracking-wide text-muted-foreground uppercase">
          Example request
        </figcaption>
        <div className="mt-4 flex items-center gap-4">
          <span className="grid size-16 place-items-center rounded-2xl bg-primary font-heading text-2xl font-semibold text-primary-foreground">
            B+
          </span>
          <div>
            <p className="font-heading text-xl font-semibold">Blood needed</p>
            <p className="flex items-center gap-1.5 text-sm text-muted-foreground">
              <Droplet className="size-4 text-primary" aria-hidden /> For a surgery
            </p>
          </div>
        </div>
        <ul className="mt-5 space-y-3 text-sm">
          <li className="flex items-center gap-2">
            <MapPin className="size-4 text-primary" aria-hidden /> Dhaka Medical College Hospital
          </li>
          <li className="flex items-center gap-2">
            <CalendarDays className="size-4 text-primary" aria-hidden /> Date and time set by the requester
          </li>
        </ul>
        <ol className="mt-6 grid grid-cols-3 gap-2 text-center text-xs font-medium">
          {stages.map((stage, index) => (
            <li key={stage}>
              <span className="block h-1.5 overflow-hidden rounded-full bg-muted">
                <motion.span
                  className="block h-full origin-left bg-primary"
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: 0.7, delay: 0.6 + index * 0.7 }}
                />
              </span>
              <span className="mt-2 flex items-center justify-center gap-1">
                {index === 2 && <Check className="size-3" aria-hidden />}
                {stage}
              </span>
            </li>
          ))}
        </ol>
      </motion.figure>
    </div>
  );
}
