"use client";

import { MotionConfig } from "motion/react";
import type { ReactNode } from "react";

/*
  reducedMotion="user": when the visitor prefers reduced motion, transform
  animations snap to their end state instead of leaving content hidden.
*/
export function MotionProvider({ children }: { children: ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
