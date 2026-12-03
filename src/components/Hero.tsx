"use client";

import React from "react";
import Link from "next/link";
import { motion } from "motion/react";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import SpotlightPanel from "@/components/SpotlightPanel";

const TELEMETRY_METRICS = [
  { label: "Filtered P50", value: "0.187 ms", note: "4,913.9 QPS · 100K×768d" },
  { label: "Unfiltered P50", value: "0.417 ms", note: "2,291.2 QPS · 100K×768d" },
  { label: "Recall@10", value: "100%", note: "HNSW + RoaringBitmap" },
  { label: "Test & Chaos", value: "332 / 332", note: "5/5 chaos · 3× SIGKILL WAL" },
];

export default function Hero() {
  return (
    <section
      id="hero"
      aria-label="Introduction"
      className="border-b border-[#38BDF8]/16"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-14 sm:py-20 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Left: Primary Positioning & Chamfered CTAs */}
          <div className="lg:col-span-7 space-y-6">
            <motion.div
              initial={false}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-wrap items-center gap-3"
            >
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-[#38BDF8]/25 bg-[#0B101B]/80 text-xs font-mono text-[#F8FAFC]">
                <span className="relative flex h-2 w-2 shrink-0" aria-hidden="true">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#10B981] opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-[#10B981]" />
                </span>
                <span>ONLINE // SAM-CODESAI</span>
              </span>
              <span className="text-[11px] font-mono text-[#94A3B8] tracking-wider">
                SAM CODES // サム・コーズ
              </span>
            </motion.div>

            <motion.h1
              initial={false}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.05, ease: [0.16, 1, 0.3, 1] }}
              className="text-3xl sm:text-5xl lg:text-[3.25rem] font-bold tracking-tight text-[#F8FAFC] leading-[1.08]"
            >
              Samarth Nimangre —{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00E5FF] via-[#38BDF8] to-[#F8FAFC]">
                Systems &amp; AI Engineer.
              </span>
            </motion.h1>

            <motion.p
              initial={false}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="text-base sm:text-lg text-[#94A3B8] leading-relaxed max-w-2xl"
            >
              Building sub-millisecond search infrastructure and autonomous intake pipelines under{" "}
              <strong className="font-semibold text-[#F8FAFC]">SAM CODES</strong> &amp;{" "}
              <strong className="font-semibold text-[#F8FAFC]">Sam-CodesAI</strong>.
            </motion.p>

            <motion.div
              initial={false}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-2"
            >
              <Link
                href="/#systems"
                onClick={(e) => {
                  if (typeof window !== "undefined" && window.location.pathname === "/") {
                    e.preventDefault();
                    document.getElementById("systems")?.scrollIntoView({ behavior: "smooth" });
                  }
                }}
                className="h-11 px-6 clip-chamfer bg-[#00E5FF] hover:bg-[#38BDF8] text-[#05070B] text-xs sm:text-sm font-mono font-bold inline-flex items-center justify-center gap-2 transition-colors"
              >
                <span>Explore Systems</span>
                <ArrowDownRight size={15} />
              </Link>

              <Link
                href="/contact"
                className="h-11 px-6 clip-chamfer border border-[#38BDF8]/30 bg-[#0B101B]/80 hover:border-[#00E5FF] text-[#F8FAFC] text-xs sm:text-sm font-mono font-semibold inline-flex items-center justify-center gap-2 transition-colors"
              >
                <span>Start a Brief</span>
                <ArrowUpRight size={15} className="text-[#00E5FF]" />
              </Link>
            </motion.div>
          </div>

          {/* Right: Glass-Carbon Telemetry HUD Panel */}
          <div className="lg:col-span-5">
            <SpotlightPanel showBrackets className="p-5 sm:p-6">
              <div className="flex items-center justify-between gap-2 pb-4 border-b border-[#38BDF8]/16">
                <span className="text-xs font-mono font-bold tracking-wider text-[#F8FAFC]">
                  SUTRADB v5.5.0 // TELEMETRY
                </span>
                <span className="inline-flex items-center gap-1.5 text-[11px] font-mono text-[#10B981]">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#10B981] animate-pulse" />
                  <span>100K × 768d</span>
                </span>
              </div>

              <div className="grid grid-cols-2 gap-px bg-[#38BDF8]/16 border border-[#38BDF8]/16 my-5">
                {TELEMETRY_METRICS.map((item) => (
                  <div key={item.label} className="bg-[#05070B]/90 p-3.5 space-y-1">
                    <div className="text-[10px] font-mono uppercase tracking-wider text-[#94A3B8]">
                      {item.label}
                    </div>
                    <div className="text-lg sm:text-xl font-mono font-bold text-[#00E5FF] tabular-nums">
                      {item.value}
                    </div>
                    <div className="text-[10px] font-mono text-[#94A3B8] leading-snug">
                      {item.note}
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex items-center justify-between text-[11px] font-mono text-[#94A3B8] pt-3 border-t border-[#38BDF8]/16">
                <span>Rust NativeCollection + PyO3 ABI3</span>
                <Link
                  href="/projects/sutradb"
                  className="text-[#00E5FF] hover:underline inline-flex items-center gap-1 font-semibold"
                >
                  <span>Inspect</span>
                  <ArrowUpRight size={12} />
                </Link>
              </div>
            </SpotlightPanel>
          </div>
        </div>
      </div>
    </section>
  );
}
