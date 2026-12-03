"use client";

import React from "react";
import { motion, useReducedMotion } from "motion/react";

interface TechRevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}

const REVEAL_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

export default function TechReveal({
  children,
  className = "",
  delay = 0,
}: TechRevealProps) {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0.15, y: 28, scale: 0.985 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{
        duration: 0.55,
        delay,
        ease: REVEAL_EASE,
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
