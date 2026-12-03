"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "motion/react";
import { servicesData, ServiceOffering } from "@/data/services";
import { CONTACT_CONFIG } from "@/data/socials";
import SpotlightPanel from "@/components/SpotlightPanel";
import TechReveal from "@/components/TechReveal";
import {
  Bot,
  Database,
  Globe,
  Container,
  Check,
  ArrowUpRight,
  ChevronDown,
} from "lucide-react";

const TRACK_ICONS = [Bot, Database, Globe, Container];

export default function ExpertiseSection({
  services = servicesData,
}: {
  services?: ServiceOffering[];
}) {
  const [expanded, setExpanded] = useState(false);

  return (
    <section
      id="expertise"
      aria-label="Sam-CodesAI Capabilities"
      className="scroll-mt-20 border-b border-slate-400/15"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-16 sm:py-24 space-y-10">
        {/* Header */}
        <TechReveal className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-slate-400/15">
          <div className="space-y-2">
            <div className="text-[11px] font-mono uppercase tracking-[0.22em] text-[#6EE7B7] font-semibold">
              CAPABILITIES
            </div>
            <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-[#F8FAFC]">
              Engineering Expertise
            </h2>
            <p className="text-sm text-[#94A3B8] max-w-xl">
              Four focused production tracks delivering intelligent workflows, hybrid search engines, and scalable web platforms.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => setExpanded((prev) => !prev)}
              aria-expanded={expanded}
              className="h-10 px-4 rounded-xl bg-[#6EE7B7] hover:bg-[#5cd8a7] text-[#07090F] text-xs font-mono font-bold inline-flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              <span>{expanded ? "Collapse Capabilities" : "Explore Capabilities"}</span>
              <ChevronDown
                size={14}
                className={`transition-transform duration-200 ${
                  expanded ? "rotate-180" : ""
                }`}
              />
            </button>

            <a
              href={CONTACT_CONFIG.FREELANCER_URL}
              target="_blank"
              rel="noreferrer"
              className="h-10 px-4 rounded-xl border border-slate-400/20 bg-[#0E1320] hover:border-[#38BDF8]/55 text-[#F8FAFC] text-xs font-mono font-semibold inline-flex items-center gap-1.5 transition-colors"
            >
              <span>Hire on Freelancer</span>
              <ArrowUpRight size={13} className="text-[#38BDF8]" />
            </a>
          </div>
        </TechReveal>

        {/* 2x2 Grid of Capability Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
          {services.slice(0, 4).map((service, idx) => {
            const Icon = TRACK_ICONS[idx % TRACK_ICONS.length];
            const turnaround = service.pricing?.turnaround || "Custom Scope";

            return (
              <TechReveal key={service.id} delay={idx * 0.06} className="flex">
                <SpotlightPanel className="w-full p-6 sm:p-7 flex flex-col justify-between">
                  <div className="space-y-4">
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <span className="w-10 h-10 rounded-xl bg-[#6EE7B7]/10 border border-[#6EE7B7]/25 flex items-center justify-center text-[#6EE7B7] shrink-0">
                          <Icon size={18} />
                        </span>
                        <h3 className="text-lg font-bold text-[#F8FAFC] leading-snug">
                          {service.title}
                        </h3>
                      </div>

                      <span className="shrink-0 px-2.5 py-1 rounded-full bg-[#07090F] border border-slate-400/20 text-[11px] font-mono text-[#38BDF8] tabular-nums">
                        {turnaround}
                      </span>
                    </div>

                    <p className="text-sm text-[#94A3B8] leading-relaxed">
                      {service.description}
                    </p>

                    <AnimatePresence initial={false}>
                      {expanded && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                          className="overflow-hidden"
                        >
                          <div className="pt-3 border-t border-slate-400/15 space-y-2.5">
                            <div className="text-[10px] font-mono uppercase tracking-[0.18em] text-[#6EE7B7]">
                              Key Deliverables
                            </div>
                            <ul className="space-y-2">
                              {service.deliverables.map((item) => (
                                <li
                                  key={item}
                                  className="flex items-start gap-2 text-xs text-[#F8FAFC]/90 leading-relaxed"
                                >
                                  <Check
                                    size={14}
                                    className="text-[#6EE7B7] shrink-0 mt-0.5"
                                  />
                                  <span>{item}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>

                  <div className="mt-5 pt-4 border-t border-slate-400/15 flex items-center justify-between gap-3 text-xs font-mono">
                    <Link
                      href={`/contact?track=${encodeURIComponent(service.title)}`}
                      className="shrink-0 whitespace-nowrap text-[#6EE7B7] hover:underline font-semibold inline-flex items-center gap-1"
                    >
                      <span>Scope This Track</span>
                      <ArrowUpRight size={13} />
                    </Link>

                    <span className="text-[11px] text-[#94A3B8] truncate text-right min-w-0">
                      {service.idealFor?.split(".")[0]}
                    </span>
                  </div>
                </SpotlightPanel>
              </TechReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
