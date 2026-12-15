"use client";

import * as m from "motion/react-m";
import { useReducedMotion } from "motion/react";
import type { ReactNode } from "react";

/**
 * Scroll reveal (DESIGN.md §6): fade + 16px rise, once, at 15% visibility.
 * Use only below the fold; never on the hero or the H1 (they are the LCP).
 * `index` staggers siblings by 60ms, capped at 6.
 */
export function Reveal({
  children,
  index = 0,
  className,
}: {
  children: ReactNode;
  index?: number;
  className?: string;
}) {
  const reduceMotion = useReducedMotion();

  if (reduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <m.div
      className={className}
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1], delay: Math.min(index, 5) * 0.06 }}
    >
      {children}
    </m.div>
  );
}
