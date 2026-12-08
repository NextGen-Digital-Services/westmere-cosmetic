"use client";

import { useInView } from "framer-motion";
import { useRef } from "react";
import { useReducedMotionSafe } from "./useReducedMotionSafe";

export function useScrollReveal(delay = 0) {
  const ref = useRef<HTMLDivElement | null>(null);
  const isInView = useInView(ref, { once: true, amount: 0.12 });
  const reduce = useReducedMotionSafe();

  const initial = reduce ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 };
  const animate = reduce || isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 };
  const transition = reduce
    ? { duration: 0 }
    : { duration: 0.5, delay, ease: [0.22, 1, 0.36, 1] as const };

  return { ref, isInView, initial, animate, transition };
}
