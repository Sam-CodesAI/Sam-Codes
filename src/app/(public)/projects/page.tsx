import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { GitHubIcon } from "@/components/BrandIcons";
import { projectsData } from "@/data/projects";
import { ProjectPreviewFrame } from "@/components/SystemSchematics";
import SpotlightPanel from "@/components/SpotlightPanel";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "All engineered systems by Samarth Nimangre (SAM CODES): SutraDB v5.6.1, TeleFlow v2.0.0, and SAM CODES Command Center.",
};

export default function AllProjectsPage() {
  return (
    <div className="py-12 sm:py-16 px-4 sm:px-6 text-[#F8FAFC]">
      <div className="max-w-6xl mx-auto space-y-10">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Link
            href="/#projects"
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl border border-slate-400/20 bg-[#0E1320] hover:border-[#6EE7B7]/50 text-xs font-mono text-[#F8FAFC] transition-colors"
          >
            <ArrowLeft size={14} className="text-[#6EE7B7]" />
            <span>Back to Home</span>
          </Link>

          <span className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#6EE7B7]">
            PRODUCTION RELEASES · {projectsData.length} SYSTEMS
          </span>
        </div>

        <div className="space-y-3 pb-6 border-b border-slate-400/15">
          <div className="text-[11px] font-mono uppercase tracking-[0.22em] text-[#6EE7B7] font-semibold">
            FEATURED WORK
          </div>
          <h1 className="text-3xl sm:text-5xl font-bold tracking-tight">
            All Engineered Systems
          </h1>
          <p className="text-sm sm:text-base text-[#94A3B8] max-w-2xl leading-relaxed">
            Every shipped repository across Rust search infrastructure, autonomous Telegram agents, and Next.js Supabase operating systems.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
          {projectsData.map((project) => (
            <SpotlightPanel key={project.slug} className="overflow-hidden flex flex-col">
              <ProjectPreviewFrame slug={project.slug} />

              <div className="p-6 flex-1 flex flex-col justify-between gap-5">
                <div className="space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-[11px] font-mono uppercase text-[#38BDF8]">
                      {project.category}
                    </span>
                    <div className="flex items-center gap-1.5">
                      {project.version && (
                        <span
                          className={`px-2 py-0.5 rounded-full text-[10px] font-mono font-bold tabular-nums ${
                            project.slug === "sutradb"
                              ? "bg-[#F59E0B]/15 border border-[#F59E0B]/40 text-[#F59E0B]"
                              : "bg-[#6EE7B7]/10 border border-[#6EE7B7]/30 text-[#6EE7B7]"
                          }`}
                        >
                          {project.version}
                        </span>
                      )}
                      {project.highlightBadge && (
                        <span className="px-2 py-0.5 rounded-full bg-[#F59E0B]/15 border border-[#F59E0B]/40 text-[10px] font-mono font-bold text-[#F59E0B]">
                          {project.highlightBadge}
                        </span>
                      )}
                    </div>
                  </div>

                  <h2 className="text-xl font-bold text-[#F8FAFC]">{project.title}</h2>

                  <p className="text-xs sm:text-sm text-[#94A3B8] leading-relaxed">
                    {project.shortDescription}
                  </p>

                  {project.metrics && (
                    <div className="grid grid-cols-2 gap-2 pt-1">
                      {project.metrics.slice(0, 4).map((m) => (
                        <div
                          key={m.label}
                          className="p-2.5 rounded-lg bg-[#07090F] border border-slate-400/15"
                        >
                          <div className="text-[10px] font-mono text-[#94A3B8]">
                            {m.label}
                          </div>
                          <div className="text-xs font-mono font-bold text-[#6EE7B7] tabular-nums">
                            {m.value}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                <div className="pt-4 border-t border-slate-400/15 flex flex-wrap items-center justify-between gap-2">
                  <Link
                    href={`/projects/${project.slug}`}
                    className="h-9 px-3.5 rounded-lg bg-[#6EE7B7] hover:bg-[#5cd8a7] text-[#07090F] text-xs font-mono font-bold inline-flex items-center gap-1.5 transition-colors"
                  >
                    <span>Case Study</span>
                    <ArrowUpRight size={13} />
                  </Link>

                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="h-9 px-3.5 rounded-lg border border-slate-400/20 bg-[#07090F] hover:border-[#38BDF8]/50 text-[#F8FAFC] text-xs font-mono font-semibold inline-flex items-center gap-1.5 transition-colors"
                    >
                      <GitHubIcon size={13} className="text-[#38BDF8]" />
                      <span>Source Code</span>
                    </a>
                  )}
                </div>
              </div>
            </SpotlightPanel>
          ))}
        </div>
      </div>
    </div>
  );
}
