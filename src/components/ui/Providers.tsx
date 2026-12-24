"use client";

import { MotionConfig } from "framer-motion";

/** If the user has "reduce motion" on, all animations are reduced automatically. */
export function Providers({ children }: { children: React.ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
