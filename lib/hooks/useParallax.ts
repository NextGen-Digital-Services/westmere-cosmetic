"use client";

import { useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { useReducedMotionSafe } from "./useReducedMotionSafe";

export function useParallax(range: [number, number] = [-14, 14]) {
  const ref = useRef<HTMLDivElement | null>(null);
  const reduce = useReducedMotionSafe();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : range);
  return { ref, y };
}
