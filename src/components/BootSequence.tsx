"use client";

import React, { useEffect, useState, useRef, useCallback } from "react";
import { motion, AnimatePresence } from "motion/react";

const BOOT_STORAGE_KEY = "sam_codes_booted";
const BOOT_DURATION_MS = 900;

export default function BootSequence() {
  const [active, setActive] = useState(false);
  const [progress, setProgress] = useState(0);
  const rafRef = useRef<number | null>(null);
  const dismissedRef = useRef(false);

  const finishBoot = useCallback(() => {
    if (dismissedRef.current) return;
    dismissedRef.current = true;
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    try {
      sessionStorage.setItem(BOOT_STORAGE_KEY, "true");
    } catch {
      // Ignore storage restrictions
    }
    setProgress(100);
    setActive(false);
  }, []);

  useEffect(() => {
    try {
      if (sessionStorage.getItem(BOOT_STORAGE_KEY) === "true") {
        return;
      }
    } catch {
      return;
    }

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      try {
        sessionStorage.setItem(BOOT_STORAGE_KEY, "true");
      } catch {
        // Ignore storage restrictions
      }
      return;
    }

    setActive(true);
    const start = performance.now();

    const tick = (now: number) => {
      const elapsed = now - start;
      const pct = Math.min(100, Math.round((elapsed / BOOT_DURATION_MS) * 100));
      setProgress(pct);
      if (elapsed < BOOT_DURATION_MS) {
        rafRef.current = requestAnimationFrame(tick);
      } else {
        setTimeout(() => finishBoot(), 150);
      }
    };

    rafRef.current = requestAnimationFrame(tick);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        finishBoot();
      }
    };
    window.addEventListener("keydown", onKeyDown);

    const failSafe = setTimeout(() => finishBoot(), 1350);

    return () => {
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
      clearTimeout(failSafe);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [finishBoot]);

  return (
    <AnimatePresence>
      {active && (
        <motion.div
          role="dialog"
          aria-label="SAM CODES System Boot Sequence"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
          className="fixed inset-0 z-50 bg-[#05070B] flex items-center justify-center p-6 select-none overflow-hidden"
        >
          {/* Subtle grid backdrop */}
          <div aria-hidden="true" className="absolute inset-0 hud-grid-bg opacity-60 pointer-events-none" />

          {/* Razor-thin cyan horizontal scanline sweep */}
          <div
            aria-hidden="true"
            className="hud-scanline pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-[#00E5FF] to-transparent shadow-[0_0_18px_#00E5FF]"
          />

          {/* Central HUD Boot Module */}
          <div className="relative w-full max-w-md hud-panel p-6 sm:p-8 space-y-5">
            {/* Precision HUD Corner Brackets */}
            <span aria-hidden="true" className="pointer-events-none absolute -top-px -left-px w-3 h-3 border-t-2 border-l-2 border-[#00E5FF]" />
            <span aria-hidden="true" className="pointer-events-none absolute -top-px -right-px w-3 h-3 border-t-2 border-r-2 border-[#00E5FF]" />
            <span aria-hidden="true" className="pointer-events-none absolute -bottom-px -left-px w-3 h-3 border-b-2 border-l-2 border-[#00E5FF]" />
            <span aria-hidden="true" className="pointer-events-none absolute -bottom-px -right-px w-3 h-3 border-b-2 border-r-2 border-[#00E5FF]" />

            <div className="flex items-center justify-between text-[11px] font-mono text-[#94A3B8]">
              <span className="inline-flex items-center gap-2 text-[#F8FAFC] font-bold tracking-wider">
                <span className="w-2 h-2 rounded-full bg-[#00E5FF] shadow-[0_0_8px_#00E5FF]" />
                SAM CODES // サム・コーズ
              </span>
              <button
                type="button"
                onClick={finishBoot}
                className="text-[10px] font-mono px-2 py-0.5 border border-[#38BDF8]/25 hover:border-[#00E5FF] text-[#94A3B8] hover:text-[#F8FAFC] transition-colors cursor-pointer"
              >
                SKIP [ESC]
              </button>
            </div>

            <div className="space-y-2">
              <div className="flex items-baseline justify-between font-mono">
                <span className="text-xs text-[#00E5FF] tracking-widest">
                  SYS.BOOT // NEURAL_BLUEPRINT
                </span>
                <span className="text-xl font-bold text-[#F8FAFC] tabular-nums">
                  {String(progress).padStart(2, "0")}%
                </span>
              </div>

              <div className="w-full h-1 bg-[#05070B] border border-[#38BDF8]/20 overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-[#00E5FF] to-[#7C3AED] transition-all duration-75"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>

            <div className="flex items-center justify-between text-[10px] font-mono text-[#94A3B8]">
              <span>SAM-CODESAI // RUNTIME READY</span>
              <span className="text-[#10B981]">● VERIFIED</span>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
