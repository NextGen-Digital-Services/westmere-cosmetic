"use client";

import React from "react";
import { motion } from "framer-motion";
import { useScrollReveal } from "@/lib/hooks/useScrollReveal";

interface RevealProps {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}

export function Reveal({ children, delay = 0, className = "" }: RevealProps) {
  const { ref, initial, animate, transition } = useScrollReveal(delay);

  return (
    <motion.div
      ref={ref}
      initial={initial}
      animate={animate}
      transition={transition}
      className={className}
    >
      {children}
    </motion.div>
  );
}
