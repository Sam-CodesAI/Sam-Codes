import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { projectsData, getProjectBySlug } from "@/data/projects";
import { SutraDBSchematic, TeleFlowSchematic } from "@/components/SystemSchematics";
import SpotlightPanel from "@/components/SpotlightPanel";
import {
  ArrowLeft,
  ArrowUpRight,
  CheckCircle2,
  Layers,
  Shield,
  Send,
  Calendar,
} from "lucide-react";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return projectsData.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    return {
      title: "System Not Found",
    };
  }

  return {
    title: `${project.title}${project.version ? ` ${project.version}` : ""} — Case Study`,
    description: project.punchyOutcome || project.shortDescription,
    openGraph: {
      title: `${project.title} | SAM CODES`,
      description: project.punchyOutcome || project.shortDescription,
      type: "article",
    },
  };
}

export default async function ProjectCaseStudyPage({ params }: Props) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  return (
    <div className="py-10 sm:py-16 px-4 sm:px-6 text-[#F8FAFC]">
      <article className="max-w-5xl mx-auto space-y-8">
        {/* Breadcrumb Row */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Link
            href="/#systems"
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded border border-[#38BDF8]/25 bg-[#0B101B] hover:border-[#00E5FF] text-xs font-mono text-[#F8FAFC] transition-colors"
          >
            <ArrowLeft size={14} className="text-[#00E5FF]" />
            <span>Back to Selected Systems</span>
          </Link>

          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-[#38BDF8]/25 bg-[#0B101B] text-[11px] font-mono text-[#94A3B8]">
            <span className="w-1.5 h-1.5 rounded-full bg-[#10B981]" />
            <span>{project.status} · Case Study</span>
          </span>
        </div>

        {/* Header Spec Card */}
        <header className="relative hud-panel rounded-lg p-6 sm:p-10 space-y-6">
          <span aria-hidden="true" className="pointer-events-none absolute -top-px -left-px w-3 h-3 border-t-2 border-l-2 border-[#00E5FF]" />
          <span aria-hidden="true" className="pointer-events-none absolute -top-px -right-px w-3 h-3 border-t-2 border-r-2 border-[#00E5FF]" />
          <span aria-hidden="true" className="pointer-events-none absolute -bottom-px -left-px w-3 h-3 border-b-2 border-l-2 border-[#00E5FF]" />
          <span aria-hidden="true" className="pointer-events-none absolute -bottom-px -right-px w-3 h-3 border-b-2 border-r-2 border-[#00E5FF]" />

          <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#38BDF8]/16 text-xs font-mono">
            <span className="font-bold text-[#00E5FF] tracking-wider">
              {project.cartridgeCode || `${project.indexNumber} // ${project.title.toUpperCase()}`}
            </span>
            <span className="text-[#94A3B8] uppercase">
              {project.category} · {project.date}
            </span>
          </div>

          <div className="space-y-3">
            <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-[#F8FAFC] leading-tight">
              {project.title}
              {project.version && (
                <span className="ml-3 text-lg sm:text-2xl font-mono font-medium text-[#00E5FF] tabular-nums">
                  {project.version}
                </span>
              )}
            </h1>

            <p className="text-lg sm:text-xl font-medium text-[#F8FAFC]/90 leading-relaxed max-w-3xl">
              {project.punchyOutcome}
            </p>

            <p className="text-sm sm:text-base text-[#94A3B8] leading-relaxed max-w-3xl">
              {project.fullDescription}
            </p>
          </div>

          {/* Primary Actions */}
          <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-[#38BDF8]/16">
            <Link
              href="/contact"
              className="h-10 px-5 clip-chamfer bg-[#00E5FF] hover:bg-[#38BDF8] text-[#05070B] text-xs font-mono font-bold inline-flex items-center gap-2 transition-colors"
            >
              <span>Request Live Demo</span>
              <ArrowUpRight size={14} />
            </Link>

            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="h-10 px-5 clip-chamfer border border-[#38BDF8]/30 bg-[#05070B] hover:border-[#00E5FF] text-[#F8FAFC] text-xs font-mono font-semibold inline-flex items-center gap-2 transition-colors"
              >
                <span>Source Repository</span>
                <ArrowUpRight size={14} className="text-[#00E5FF]" />
              </a>
            )}

            <a
              href="https://cal.com/sam-codesai/15min"
              target="_blank"
              rel="noreferrer"
              className="h-10 px-5 rounded border border-[#38BDF8]/25 bg-[#05070B] hover:border-[#00E5FF] text-[#F8FAFC] text-xs font-mono inline-flex items-center gap-2 transition-colors"
            >
              <Calendar size={13} className="text-[#00E5FF]" />
              <span>Book 15-Min Call</span>
            </a>

            <a
              href="https://t.me/Samarth1306"
              target="_blank"
              rel="noreferrer"
              className="h-10 px-4 rounded border border-[#38BDF8]/20 bg-[#05070B] hover:border-[#00E5FF] text-[#94A3B8] hover:text-[#F8FAFC] text-xs font-mono inline-flex items-center gap-2 sm:ml-auto transition-colors"
            >
              <Send size={13} className="text-[#00E5FF]" />
              <span>@Samarth1306</span>
            </a>
          </div>

          {/* Tech Stack Tags */}
          <div className="pt-2 flex flex-wrap gap-1.5 items-center">
            <span className="text-[11px] font-mono text-[#94A3B8] mr-1 uppercase">
              Stack:
            </span>
            {project.technologies.map((tech) => (
              <span
                key={tech}
                className="px-2.5 py-0.5 rounded bg-[#05070B] border border-[#38BDF8]/20 text-[11px] font-mono text-[#F8FAFC]"
              >
                {tech}
              </span>
            ))}
          </div>
        </header>

        {/* Architecture Schematic + Stage Breakdown */}
        {project.architecturePipeline && project.architecturePipeline.length > 0 && (
          <section className="hud-panel rounded-lg p-6 sm:p-8 space-y-6">
            <div className="flex items-center justify-between border-b border-[#38BDF8]/16 pb-4">
              <div className="flex items-center gap-2 text-xs font-mono font-bold text-[#F8FAFC] uppercase tracking-wider">
                <Layers size={15} className="text-[#00E5FF]" />
                <span>System Architecture</span>
              </div>
              <span className="text-[11px] font-mono text-[#94A3B8]">
                5-Stage Execution Pipeline
              </span>
            </div>

            {project.slug === "sutradb" ? <SutraDBSchematic /> : <TeleFlowSchematic />}

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
              {project.architecturePipeline.map((node, idx) => (
                <div
                  key={node.title}
                  className="p-4 rounded border border-[#38BDF8]/20 bg-[#05070B]/90 flex flex-col justify-between gap-3"
                >
                  <div className="space-y-1.5">
                    <div className="text-[10px] font-mono font-bold text-[#00E5FF] tabular-nums">
                      {node.title}
                    </div>
                    <div className="text-xs font-mono font-bold text-[#F8FAFC]">
                      {node.role}
                    </div>
                    <p className="text-[11px] text-[#94A3B8] leading-relaxed">
                      {node.detail}
                    </p>
                  </div>
                  <div className="pt-2 border-t border-[#38BDF8]/16 text-[10px] font-mono text-[#94A3B8] tabular-nums">
                    STAGE_0{idx + 1}
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Problem & Engineering Solution */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <SpotlightPanel className="p-6 sm:p-8 space-y-3">
            <div className="text-xs font-mono font-bold text-[#00E5FF] uppercase tracking-wider">
              01 // THE BOTTLENECK
            </div>
            <h2 className="text-xl font-bold text-[#F8FAFC]">
              Why It Had to Be Built
            </h2>
            <p className="text-sm text-[#94A3B8] leading-relaxed">
              {project.problem}
            </p>
          </SpotlightPanel>

          <SpotlightPanel className="p-6 sm:p-8 space-y-3">
            <div className="text-xs font-mono font-bold text-[#00E5FF] uppercase tracking-wider">
              02 // ENGINEERING APPROACH
            </div>
            <h2 className="text-xl font-bold text-[#F8FAFC]">
              First-Principles Design
            </h2>
            <p className="text-sm text-[#94A3B8] leading-relaxed">
              {project.approach}
            </p>
          </SpotlightPanel>
        </section>

        {/* Verified Benchmarks & Metrics Table */}
        {project.metrics && project.metrics.length > 0 && (
          <section className="hud-panel rounded-lg p-6 sm:p-8 space-y-5">
            <div className="flex items-center justify-between border-b border-[#38BDF8]/16 pb-4">
              <div className="flex items-center gap-2 text-xs font-mono font-bold text-[#F8FAFC] uppercase tracking-wider">
                <CheckCircle2 size={15} className="text-[#10B981]" />
                <span>Verified Benchmarks &amp; Telemetry</span>
              </div>
              <span className="text-[11px] font-mono text-[#94A3B8]">
                Reproducible Suite
              </span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse font-mono text-xs">
                <thead>
                  <tr className="border-b border-[#38BDF8]/16 text-[#94A3B8] uppercase text-[10px]">
                    <th className="py-2.5 pr-4">Metric</th>
                    <th className="py-2.5 pr-4">Measured Value</th>
                    <th className="py-2.5">Verification Scope</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#38BDF8]/12">
                  {project.metrics.map((metric) => (
                    <tr key={metric.label}>
                      <td className="py-3 pr-4 font-semibold text-[#F8FAFC]">
                        {metric.label}
                      </td>
                      <td className="py-3 pr-4 text-sm font-bold text-[#00E5FF] tabular-nums">
                        {metric.value}
                      </td>
                      <td className="py-3 text-[#94A3B8]">
                        {metric.evidenceNotes || "Verified in production suite"}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        )}

        {/* Key Lesson + CTA */}
        <section className="hud-panel rounded-lg p-6 sm:p-8 space-y-4">
          <div className="flex items-center gap-2 text-xs font-mono font-bold text-[#F8FAFC] uppercase tracking-wider pb-3 border-b border-[#38BDF8]/16">
            <Shield size={15} className="text-[#00E5FF]" />
            <span>Engineering Takeaway</span>
          </div>
          <p className="text-sm sm:text-base text-[#94A3B8] leading-relaxed">
            {project.lessons}
          </p>
          <div className="pt-3 flex flex-wrap items-center gap-3">
            <Link
              href="/contact"
              className="h-10 px-5 clip-chamfer bg-[#00E5FF] hover:bg-[#38BDF8] text-[#05070B] text-xs font-mono font-bold inline-flex items-center gap-2 transition-colors"
            >
              <span>Request Live Demo</span>
              <ArrowUpRight size={14} />
            </Link>
            <a
              href="https://cal.com/sam-codesai/15min"
              target="_blank"
              rel="noreferrer"
              className="h-10 px-5 clip-chamfer border border-[#38BDF8]/30 bg-[#05070B] hover:border-[#00E5FF] text-[#F8FAFC] text-xs font-mono font-semibold inline-flex items-center gap-2 transition-colors"
            >
              <Calendar size={13} className="text-[#00E5FF]" />
              <span>Book 15-Min Call</span>
            </a>
            <a
              href="https://www.freelancer.com/u/samcodesai"
              target="_blank"
              rel="noreferrer"
              className="h-10 px-5 rounded border border-[#38BDF8]/25 bg-[#05070B] hover:border-[#00E5FF] text-[#94A3B8] hover:text-[#F8FAFC] text-xs font-mono font-semibold inline-flex items-center gap-2 transition-colors"
            >
              <span>Hire on Freelancer</span>
              <ArrowUpRight size={14} className="text-[#00E5FF]" />
            </a>
          </div>
        </section>
      </article>
    </div>
  );
}
