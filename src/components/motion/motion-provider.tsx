"use client";

import { LazyMotion } from "motion/react";

const loadFeatures = () => import("./motion-features").then((mod) => mod.default);

/**
 * Loads the motion animation features asynchronously (smaller first bundle).
 * Components use `m.*` from "motion/react-m" instead of `motion.*`;
 * `strict` throws if a full `motion.*` component slips in.
 */
export function MotionProvider({ children }: { children: React.ReactNode }) {
  return (
    <LazyMotion features={loadFeatures} strict>
      {children}
    </LazyMotion>
  );
}
