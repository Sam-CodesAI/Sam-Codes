import React from "react";
import Link from "next/link";
import { servicesData, ServiceOffering } from "@/data/services";
import SpotlightPanel from "@/components/SpotlightPanel";
import TechReveal from "@/components/TechReveal";
import { ArrowUpRight, Check } from "lucide-react";

export default function ServicesSection({
  services = servicesData,
}: {
  services?: ServiceOffering[];
}) {
  return (
    <section
      id="services"
      aria-label="Sam-CodesAI Services"
      className="scroll-mt-20"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-16 sm:py-24 space-y-10">
        {/* Header */}
        <TechReveal className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-[#38BDF8]/16">
          <div className="space-y-2">
            <div className="text-xs font-mono uppercase tracking-widest text-[#00E5FF] font-semibold">
              03 // サービス — SAM-CODESAI OFFERINGS
            </div>
            <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-[#F8FAFC]">
              Engineering Services
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Link
              href="/contact"
              className="h-10 px-4 clip-chamfer bg-[#00E5FF] hover:bg-[#38BDF8] text-[#05070B] text-xs font-mono font-bold inline-flex items-center gap-1.5 transition-colors"
            >
              <span>Start a Brief</span>
              <ArrowUpRight size={13} />
            </Link>
            <a
              href="https://www.freelancer.com/u/samcodesai"
              target="_blank"
              rel="noreferrer"
              className="h-10 px-4 clip-chamfer border border-[#38BDF8]/30 bg-[#0B101B] hover:border-[#00E5FF] text-[#F8FAFC] text-xs font-mono font-semibold inline-flex items-center gap-1.5 transition-colors"
            >
              <span>Hire on Freelancer</span>
              <ArrowUpRight size={13} className="text-[#00E5FF]" />
            </a>
          </div>
        </TechReveal>

        {/* 3 Sleek Glass-Carbon Track Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
          {services.slice(0, 3).map((service, idx) => {
            const indexLabel = service.indexNumber || `0${idx + 1}`;
            const turnaround = service.pricing?.turnaround || "Scoped";

            return (
              <TechReveal key={service.id} delay={idx * 0.08} className="flex">
                <SpotlightPanel className="w-full p-6">
                  <div className="space-y-5 flex-1">
                    <div className="flex items-center justify-between gap-2 pb-4 border-b border-[#38BDF8]/16 font-mono text-xs">
                      <span className="font-bold text-[#00E5FF] tabular-nums">
                        {indexLabel} // TRACK
                      </span>
                      <span className="px-2.5 py-0.5 clip-chamfer bg-[#00E5FF]/10 border border-[#00E5FF]/30 text-[#F8FAFC] font-semibold tabular-nums text-[11px]">
                        {turnaround}
                      </span>
                    </div>

                    <div className="space-y-2">
                      <h3 className="text-lg font-bold text-[#F8FAFC] leading-snug">
                        {service.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-[#94A3B8] leading-relaxed">
                        {service.tagline}
                      </p>
                    </div>

                    <ul className="space-y-2.5 pt-2">
                      {service.deliverables.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-xs text-[#F8FAFC]/90 leading-relaxed"
                        >
                          <Check
                            size={14}
                            className="text-[#00E5FF] shrink-0 mt-0.5"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6 pt-4 border-t border-[#38BDF8]/16 flex items-center justify-between gap-2">
                    <Link
                      href="/contact"
                      className="text-xs font-mono font-semibold text-[#00E5FF] hover:underline inline-flex items-center gap-1"
                    >
                      <span>Start a Brief</span>
                      <ArrowUpRight size={13} />
                    </Link>
                    <a
                      href="https://www.freelancer.com/u/samcodesai"
                      target="_blank"
                      rel="noreferrer"
                      className="text-xs font-mono text-[#94A3B8] hover:text-[#F8FAFC] inline-flex items-center gap-1 transition-colors"
                    >
                      <span>Hire on Freelancer</span>
                      <ArrowUpRight size={12} className="text-[#00E5FF]" />
                    </a>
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
