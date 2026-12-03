import React from "react";
import Link from "next/link";
import { projectsData, Project } from "@/data/projects";
import { SutraDBSchematic, TeleFlowSchematic } from "@/components/SystemSchematics";
import SpotlightPanel from "@/components/SpotlightPanel";
import TechReveal from "@/components/TechReveal";
import { ArrowUpRight } from "lucide-react";

export default function LabSection({
  projects = projectsData,
}: {
  projects?: Project[];
}) {
  return (
    <section
      id="systems"
      aria-label="Selected Systems"
      className="scroll-mt-20 border-b border-[#38BDF8]/16"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-16 sm:py-24 space-y-10">
        {/* Section Header */}
        <TechReveal className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-[#38BDF8]/16">
          <div className="space-y-2">
            <div className="text-xs font-mono uppercase tracking-widest text-[#00E5FF] font-semibold">
              01 // システム — SELECTED SYSTEMS
            </div>
            <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-[#F8FAFC]">
              Shipped Infrastructure
            </h2>
          </div>
          <p className="text-sm text-[#94A3B8] max-w-md">
            Two production flagships with reproducible benchmarks, crash-safe persistence, and verified open-source repositories.
          </p>
        </TechReveal>

        {/* 2-Column Balanced HUD Showcase Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
          {projects.slice(0, 2).map((proj, idx) => (
            <TechReveal key={proj.slug} delay={idx * 0.08} className="flex">
              <SpotlightPanel showBrackets className="w-full p-6 sm:p-7">
                {/* Top Metadata Strip */}
                <div className="flex items-center justify-between gap-3 pb-4 border-b border-[#38BDF8]/16">
                  <div className="flex items-center gap-2 font-mono text-xs min-w-0">
                    <span className="font-bold text-[#00E5FF] tabular-nums">
                      {proj.indexNumber || `0${idx + 1}`}
                    </span>
                    <span className="text-[#94A3B8]">//</span>
                    <span className="font-bold text-[#F8FAFC] uppercase tracking-wider">
                      {proj.title}
                    </span>
                    {proj.version && (
                      <span className="px-2 py-0.5 text-[10px] clip-chamfer bg-[#00E5FF]/10 border border-[#00E5FF]/30 text-[#00E5FF] tabular-nums font-semibold">
                        {proj.version}
                      </span>
                    )}
                  </div>

                  <span className="inline-flex items-center gap-1.5 text-[11px] font-mono text-[#10B981] shrink-0">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#10B981]" />
                    <span>{proj.status}</span>
                  </span>
                </div>

                {/* Animated Inline SVG Architecture Schematic */}
                <div className="my-5">
                  {proj.slug === "sutradb" ? <SutraDBSchematic /> : <TeleFlowSchematic />}
                </div>

                {/* Summary */}
                <div className="space-y-2 mb-6">
                  <h3 className="text-lg sm:text-xl font-bold text-[#F8FAFC] leading-snug">
                    {proj.punchyOutcome}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#94A3B8] leading-relaxed">
                    {proj.shortDescription}
                  </p>
                </div>

                {/* Bottom-aligned Metric Strip + Stack + Footer (mt-auto keeps baselines aligned) */}
                <div className="mt-auto space-y-4">
                  {proj.metrics && proj.metrics.length > 0 && (
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-px bg-[#38BDF8]/16 border border-[#38BDF8]/16">
                      {proj.metrics.slice(0, 4).map((m) => (
                        <div key={m.label} className="bg-[#05070B]/90 px-3 py-2.5 min-w-0">
                          <div className="text-[10px] font-mono text-[#94A3B8] leading-tight">
                            {m.label}
                          </div>
                          <div className="text-xs font-mono font-bold text-[#F8FAFC] tabular-nums mt-1 whitespace-nowrap">
                            {m.value}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}

                  <div className="flex flex-wrap gap-1.5 min-h-[74px] content-start">
                    {proj.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-2 py-0.5 rounded bg-[#05070B] border border-[#38BDF8]/20 text-[11px] font-mono text-[#94A3B8]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="pt-4 border-t border-[#38BDF8]/16 flex flex-wrap items-center justify-between gap-3">
                    <Link
                      href={`/projects/${proj.slug}`}
                      className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold text-[#00E5FF] hover:underline"
                    >
                      <span>Inspect Case Study</span>
                      <ArrowUpRight size={14} />
                    </Link>

                    {proj.githubUrl && (
                      <a
                        href={proj.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded border border-[#38BDF8]/25 bg-[#05070B] hover:border-[#00E5FF]/60 text-xs font-mono text-[#F8FAFC] transition-colors"
                      >
                        <span>GitHub</span>
                        <ArrowUpRight size={12} className="text-[#00E5FF]" />
                      </a>
                    )}
                  </div>
                </div>
              </SpotlightPanel>
            </TechReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
