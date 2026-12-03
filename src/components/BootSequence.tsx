"use client";

import React, { useEffect, useState, useRef, useCallback } from "react";
import { motion, AnimatePresence } from "motion/react";

const BOOT_STORAGE_KEY = "sam_codes_booted";
const SHUTTER_EASE: [number, number, number, number] = [0.83, 0, 0.17, 1];

export default function BootSequence() {
  const [phase, setPhase] = useState<"idle" | "unmask" | "split" | "done">("idle");
  const timersRef = useRef<ReturnType<typeof setTimeout>[]>([]);

  const clearAllTimers = useCallback(() => {
    for (const t of timersRef.current) clearTimeout(t);
    timersRef.current = [];
  }, []);

  const finishBoot = useCallback(() => {
    clearAllTimers();
    try {
      sessionStorage.setItem(BOOT_STORAGE_KEY, "true");
    } catch {
      // Ignore storage errors in restricted contexts
    }
    setPhase("done");
  }, [clearAllTimers]);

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
        // Ignore storage errors
      }
      return;
    }

    setPhase("unmask");

    const tSplit = setTimeout(() => setPhase("split"), 500);
    const tDone = setTimeout(() => finishBoot(), 950);
    const tFailSafe = setTimeout(() => finishBoot(), 1250);
    timersRef.current = [tSplit, tDone, tFailSafe];

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        finishBoot();
      }
    };
    window.addEventListener("keydown", onKeyDownWrapper);

    function onKeyDownWrapper(e: KeyboardEvent) {
      handleKeyDown(e);
    }

    return () => {
      clearAllTimers();
      window.removeEventListener("keydown", onKeyDownWrapper);
    };
  }, [finishBoot, clearAllTimers]);

  const isVisible = phase === "unmask" || phase === "split";
  const isSplitting = phase === "split";

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          key="sam-codes-boot-shutter"
          role="dialog"
          aria-label="SAM CODES intro reveal"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.08 } }}
          className={`fixed inset-0 z-50 select-none overflow-hidden ${
            isSplitting ? "pointer-events-none" : "pointer-events-auto"
          }`}
        >
          {/* Top Shutter Panel */}
          <motion.div
            initial={{ y: "0%" }}
            animate={{ y: isSplitting ? "-100%" : "0%" }}
            transition={{ duration: 0.42, ease: SHUTTER_EASE }}
            className="absolute inset-x-0 top-0 h-1/2 bg-[#07090F] flex items-end justify-center overflow-hidden border-b border-[#6EE7B7]/20"
          >
            <div className="overflow-hidden px-4 pb-5 sm:pb-6">
              <motion.div
                initial={{ y: "120%" }}
                animate={{ y: "0%" }}
                transition={{ duration: 0.34, delay: 0.06, ease: SHUTTER_EASE }}
                className="font-mono text-xl sm:text-2xl leading-none font-bold tracking-[0.22em] text-[#F8FAFC] uppercase"
              >
                SAM CODES
              </motion.div>
            </div>
          </motion.div>

          {/* Bottom Shutter Panel */}
          <motion.div
            initial={{ y: "0%" }}
            animate={{ y: isSplitting ? "100%" : "0%" }}
            transition={{ duration: 0.42, ease: SHUTTER_EASE }}
            className="absolute inset-x-0 bottom-0 h-1/2 bg-[#07090F] flex items-start justify-center overflow-hidden border-t border-[#6EE7B7]/20"
          >
            <div className="overflow-hidden px-4 pt-5 sm:pt-6">
              <motion.div
                initial={{ y: "-120%" }}
                animate={{ y: "0%" }}
                transition={{ duration: 0.34, delay: 0.06, ease: SHUTTER_EASE }}
                className="font-sans text-sm sm:text-base leading-none font-medium tracking-[0.14em] text-[#6EE7B7]"
              >
                Samarth Nimangre
              </motion.div>
            </div>
          </motion.div>

          {/* Center 1px Expanding Ice Mint Hairline */}
          <motion.div
            aria-hidden="true"
            initial={{ scaleX: 0, opacity: 1 }}
            animate={{
              scaleX: 1,
              opacity: isSplitting ? 0 : 1,
            }}
            transition={{
              scaleX: { duration: 0.36, ease: SHUTTER_EASE },
              opacity: { duration: 0.16 },
            }}
            className="pointer-events-none absolute left-0 right-0 top-1/2 -translate-y-1/2 h-px origin-center bg-gradient-to-r from-transparent via-[#6EE7B7] to-transparent shadow-[0_0_16px_rgba(110,231,183,0.75)]"
          />

          {/* Subtle ESC Skip Button */}
          {!isSplitting && (
            <button
              type="button"
              onClick={finishBoot}
              className="absolute top-5 right-5 z-20 px-2.5 py-1 rounded-md border border-slate-400/20 bg-[#0E1320]/80 text-[11px] font-mono text-[#94A3B8] hover:text-[#F8FAFC] hover:border-[#6EE7B7]/40 transition-colors cursor-pointer"
            >
              Skip [ESC]
            </button>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
