"use client";

import React from "react";
import { motion, useReducedMotion } from "motion/react";
import { ArrowDownRight, MessageSquare } from "lucide-react";
import { GitHubIcon } from "@/components/BrandIcons";
import { CONTACT_CONFIG } from "@/data/socials";

const EASE_OUT: [number, number, number, number] = [0.16, 1, 0.3, 1];

export default function Hero() {
  const shouldReduceMotion = useReducedMotion();

  const beat = (delay: number) =>
    shouldReduceMotion
      ? {}
      : {
          initial: { opacity: 1, y: 12 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.38, delay, ease: EASE_OUT },
        };

  return (
    <section
      id="hero"
      aria-label="SAM CODES Overview"
      className="relative overflow-hidden border-b border-slate-400/15"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 pt-20 pb-16 sm:pt-28 sm:pb-24 text-center flex flex-col items-center">
        {/* Beat 1: Identity Tag Pill */}
        <motion.div {...beat(0.05)}>
          <span className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full border border-[#6EE7B7]/30 bg-[#6EE7B7]/10 text-[11px] font-mono uppercase tracking-[0.18em] text-[#6EE7B7] shadow-[0_0_24px_rgba(110,231,183,0.12)]">
            <span className="relative flex h-2 w-2" aria-hidden="true">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#6EE7B7] opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[#6EE7B7] shadow-[0_0_8px_#6EE7B7]" />
            </span>
            <span>INDEPENDENT DEVELOPER · SAM-CODESAI</span>
          </span>
        </motion.div>

        {/* Beat 2: Headline & Subheadline */}
        <motion.div {...beat(0.18)} className="mt-7 space-y-5 max-w-3xl">
          <h1 className="text-4xl sm:text-6xl lg:text-[4.25rem] font-bold tracking-tight leading-[1.06]">
            <span className="text-[#F8FAFC]">Ideas In. </span>
            <span className="bg-gradient-to-r from-[#6EE7B7] to-[#38BDF8] bg-clip-text text-transparent">
              Intelligence Out.
            </span>
          </h1>

          <p className="text-base sm:text-lg text-[#94A3B8] max-w-2xl mx-auto leading-relaxed">
            Transforming ambitious ideas into intelligent digital products through AI-powered development, creative problem-solving and human-driven vision.
          </p>
        </motion.div>

        {/* Beat 3: Strictly 3 Action Buttons */}
        <motion.div
          {...beat(0.3)}
          className="mt-9 flex flex-wrap items-center justify-center gap-3.5"
        >
          <a
            href="#projects"
            className="h-11 px-6 rounded-xl bg-[#6EE7B7] hover:bg-[#5cd8a7] text-[#07090F] text-sm font-semibold inline-flex items-center gap-2 shadow-[0_0_28px_rgba(110,231,183,0.22)] transition-all hover:-translate-y-0.5"
          >
            <span>Explore Projects</span>
            <ArrowDownRight size={16} />
          </a>

          <a
            href="#contact"
            className="h-11 px-6 rounded-xl border border-slate-400/20 bg-[#0E1320]/90 hover:border-[#6EE7B7]/45 text-[#F8FAFC] text-sm font-semibold inline-flex items-center gap-2 backdrop-blur-md transition-all hover:-translate-y-0.5"
          >
            <MessageSquare size={15} className="text-[#6EE7B7]" />
            <span>Let&apos;s Connect</span>
          </a>

          <a
            href={CONTACT_CONFIG.GITHUB_URL}
            target="_blank"
            rel="noreferrer"
            aria-label="Sam-CodesAI GitHub Organization"
            className="h-11 px-5 rounded-full border border-slate-400/20 bg-[#0E1320]/75 hover:border-[#38BDF8]/50 text-[#94A3B8] hover:text-[#F8FAFC] text-sm font-mono inline-flex items-center gap-2 transition-all hover:-translate-y-0.5"
          >
            <GitHubIcon size={16} className="text-[#38BDF8]" />
            <span>GitHub</span>
          </a>
        </motion.div>
      </div>
    </section>
  );
}
