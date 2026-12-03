"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, useInView, useReducedMotion } from "motion/react";

interface TechRevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}

export default function TechReveal({
  children,
  className = "",
  delay = 0,
}: TechRevealProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const shouldReduceMotion = useReducedMotion();
  const isInView = useInView(ref, { once: true, amount: "some" });
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    if (isInView) {
      setRevealed(true);
      return;
    }

    const checkRect = () => {
      if (!ref.current) return;
      const rect = ref.current.getBoundingClientRect();
      if (rect.top < window.innerHeight + 80) {
        setRevealed(true);
      }
    };

    checkRect();
    const timer = setTimeout(() => setRevealed(true), 400);
    return () => clearTimeout(timer);
  }, [isInView]);

  if (shouldReduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      ref={ref}
      initial={false}
      animate={{
        opacity: 1,
        y: revealed ? 0 : 20,
        scale: revealed ? 1 : 0.985,
      }}
      transition={{
        duration: 0.5,
        delay: revealed ? delay : 0,
        ease: [0.16, 1, 0.3, 1],
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
