import React from "react";
import Link from "next/link";
import { projectsData, Project } from "@/data/projects";
import { SutraDBSchematic, TeleFlowSchematic } from "@/components/SystemSchematics";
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
      className="scroll-mt-20 border-b border-[var(--border)] bg-[var(--canvas)]"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-16 sm:py-24 space-y-10">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-[var(--border)]">
          <div className="space-y-2">
            <div className="text-xs font-mono uppercase tracking-widest text-[var(--accent)] font-semibold">
              01–02 // SELECTED SYSTEMS
            </div>
            <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-[var(--text-primary)]">
              Shipped Infrastructure
            </h2>
          </div>
          <p className="text-sm text-[var(--text-muted)] max-w-md">
            Two production flagships with reproducible benchmarks, crash-safe persistence, and verified open-source code.
          </p>
        </div>

        {/* 2-Column Balanced Swiss Blueprint Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {projects.slice(0, 2).map((proj) => (
            <article
              key={proj.slug}
              className="flex flex-col justify-between rounded-lg border border-[var(--border)] hover:border-[var(--border-strong)] bg-[var(--surface)] p-6 sm:p-7 swiss-transition"
            >
              <div className="space-y-5">
                {/* Top Metadata Strip */}
                <div className="flex items-center justify-between gap-3 pb-4 border-b border-[var(--border)]">
                  <div className="flex items-center gap-2 font-mono text-xs">
                    <span className="font-bold text-[var(--accent)] tabular-nums">
                      {proj.indexNumber}
                    </span>
                    <span className="text-[var(--text-muted)]">//</span>
                    <span className="font-bold text-[var(--text-primary)] uppercase tracking-wider">
                      {proj.title}
                    </span>
                    {proj.version && (
                      <span className="px-1.5 py-0.5 text-[10px] rounded bg-[var(--canvas)] border border-[var(--border)] text-[var(--text-muted)] tabular-nums">
                        {proj.version}
                      </span>
                    )}
                  </div>

                  <span className="inline-flex items-center gap-1.5 text-[11px] font-mono text-[var(--text-muted)]">
                    <span className="w-1.5 h-1.5 rounded-full bg-[var(--status-dot)]" />
                    <span>{proj.status}</span>
                  </span>
                </div>

                {/* Inline SVG Architecture Schematic */}
                {proj.slug === "sutradb" ? <SutraDBSchematic /> : <TeleFlowSchematic />}

                {/* Punchy Summary */}
                <div className="space-y-2">
                  <h3 className="text-lg sm:text-xl font-bold text-[var(--text-primary)] leading-snug">
                    {proj.punchyOutcome}
                  </h3>
                  <p className="text-xs sm:text-sm text-[var(--text-muted)] leading-relaxed">
                    {proj.shortDescription}
                  </p>
                </div>

                {/* Key Tabular Metrics Row */}
                {proj.metrics && proj.metrics.length > 0 && (
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-px bg-[var(--border)] border border-[var(--border)]">
                    {proj.metrics.slice(0, 4).map((m) => (
                      <div key={m.label} className="bg-[var(--canvas)] p-2.5">
                        <div className="text-[10px] font-mono text-[var(--text-muted)] truncate">
                          {m.label}
                        </div>
                        <div className="text-xs sm:text-sm font-mono font-bold text-[var(--text-primary)] tabular-nums mt-0.5">
                          {m.value}
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {/* Tech Stack Chips */}
                <div className="flex flex-wrap gap-1.5">
                  {proj.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-2 py-0.5 rounded bg-[var(--canvas)] border border-[var(--border)] text-[11px] font-mono text-[var(--text-muted)]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Card Footer Actions */}
              <div className="mt-6 pt-4 border-t border-[var(--border)] flex flex-wrap items-center justify-between gap-3">
                <Link
                  href={`/projects/${proj.slug}`}
                  className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold text-[var(--accent)] hover:underline"
                >
                  <span>Inspect Case Study</span>
                  <ArrowUpRight size={14} />
                </Link>

                {proj.githubUrl && (
                  <a
                    href={proj.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-[var(--border)] bg-[var(--canvas)] hover:border-[var(--border-strong)] text-xs font-mono text-[var(--text-primary)] swiss-transition"
                  >
                    <span>GitHub</span>
                    <ArrowUpRight size={12} />
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
