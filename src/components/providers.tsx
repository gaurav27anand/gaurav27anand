"use client";

import { MotionConfig } from "motion/react";

/** Honours the user's reduced-motion preference for every motion component. */
export function Providers({ children }: { children: React.ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
