"use client";

import { MotionConfig } from "motion/react";

/** Turns movement off for visitors who ask their system to reduce motion. */
export function MotionProvider({ children }: { children: React.ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
