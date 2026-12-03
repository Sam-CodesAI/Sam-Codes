import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { projectsData, getProjectBySlug } from "@/data/projects";
import { CONTACT_CONFIG } from "@/data/socials";
import { ProjectSchematic } from "@/components/SystemSchematics";
import SpotlightPanel from "@/components/SpotlightPanel";
import {
  ArrowLeft,
  ArrowUpRight,
  CheckCircle2,
  Layers,
  Shield,
  Send,
  Calendar,
  ExternalLink,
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
            href="/#projects"
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl border border-slate-400/20 bg-[#0E1320] hover:border-[#6EE7B7]/50 text-xs font-mono text-[#F8FAFC] transition-colors"
          >
            <ArrowLeft size={14} className="text-[#6EE7B7]" />
            <span>Back to Projects</span>
          </Link>

          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-slate-400/20 bg-[#0E1320] text-[11px] font-mono text-[#94A3B8]">
            <span className="w-1.5 h-1.5 rounded-full bg-[#6EE7B7]" />
            <span>{project.status} · Engineering Case Study</span>
          </span>
        </div>

        {/* Header Spec Card */}
        <header className="glass-panel rounded-2xl p-6 sm:p-10 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-400/15 text-xs font-mono">
            <span className="font-bold text-[#6EE7B7] tracking-wider uppercase">
              {project.cartridgeCode || project.category}
            </span>
            <span className="text-[#94A3B8] uppercase">
              {project.category} · {project.date}
            </span>
          </div>

          <div className="space-y-3">
            <div className="flex flex-wrap items-center gap-3">
              <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-[#F8FAFC] leading-tight">
                {project.title}
              </h1>
              {project.version && (
                <span
                  className={`px-3 py-1 rounded-full text-sm font-mono font-bold tabular-nums ${
                    project.slug === "sutradb"
                      ? "bg-[#F59E0B]/15 border border-[#F59E0B]/40 text-[#F59E0B]"
                      : "bg-[#6EE7B7]/10 border border-[#6EE7B7]/30 text-[#6EE7B7]"
                  }`}
                >
                  {project.version}
                </span>
              )}
              {project.highlightBadge && (
                <span className="px-3 py-1 rounded-full bg-[#F59E0B]/15 border border-[#F59E0B]/40 text-xs font-mono font-bold text-[#F59E0B]">
                  {project.highlightBadge}
                </span>
              )}
            </div>

            <p className="text-lg sm:text-xl font-medium text-[#F8FAFC]/90 leading-relaxed max-w-3xl">
              {project.punchyOutcome}
            </p>

            <p className="text-sm sm:text-base text-[#94A3B8] leading-relaxed max-w-3xl">
              {project.fullDescription}
            </p>
          </div>

          {/* Primary Actions & Live Destinations */}
          <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-slate-400/15">
            {project.liveDestinations?.map((dest) =>
              dest.href !== `/projects/${project.slug}` ? (
                dest.external ? (
                  <a
                    key={dest.label}
                    href={dest.href}
                    target="_blank"
                    rel="noreferrer"
                    className="h-10 px-4 rounded-xl bg-[#6EE7B7] hover:bg-[#5cd8a7] text-[#07090F] text-xs font-mono font-bold inline-flex items-center gap-1.5 transition-colors"
                  >
                    <span>{dest.label}</span>
                    <ExternalLink size={13} />
                  </a>
                ) : (
                  <Link
                    key={dest.label}
                    href={dest.href}
                    className="h-10 px-4 rounded-xl bg-[#6EE7B7] hover:bg-[#5cd8a7] text-[#07090F] text-xs font-mono font-bold inline-flex items-center gap-1.5 transition-colors"
                  >
                    <span>{dest.label}</span>
                    <ArrowUpRight size={13} />
                  </Link>
                )
              ) : null
            )}

            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="h-10 px-4 rounded-xl border border-slate-400/20 bg-[#07090F] hover:border-[#38BDF8]/55 text-[#F8FAFC] text-xs font-mono font-semibold inline-flex items-center gap-1.5 transition-colors"
              >
                <span>Source Code</span>
                <ArrowUpRight size={14} className="text-[#38BDF8]" />
              </a>
            )}

            <a
              href={CONTACT_CONFIG.CAL_URL}
              target="_blank"
              rel="noreferrer"
              className="h-10 px-4 rounded-xl border border-slate-400/20 bg-[#07090F] hover:border-[#6EE7B7]/50 text-[#F8FAFC] text-xs font-mono inline-flex items-center gap-2 transition-colors"
            >
              <Calendar size={13} className="text-[#6EE7B7]" />
              <span>Book 15-Min Call</span>
            </a>

            <a
              href={CONTACT_CONFIG.TELEGRAM_PERSONAL_URL}
              target="_blank"
              rel="noreferrer"
              className="h-10 px-4 rounded-xl border border-slate-400/20 bg-[#07090F] hover:border-[#6EE7B7]/50 text-[#94A3B8] hover:text-[#F8FAFC] text-xs font-mono inline-flex items-center gap-2 sm:ml-auto transition-colors"
            >
              <Send size={13} className="text-[#6EE7B7]" />
              <span>{CONTACT_CONFIG.TELEGRAM_PERSONAL_HANDLE}</span>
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
                className="px-2.5 py-0.5 rounded-md bg-[#07090F] border border-slate-400/15 text-[11px] font-mono text-[#F8FAFC]"
              >
                {tech}
              </span>
            ))}
          </div>
        </header>

        {/* Architecture Schematic + Stage Breakdown */}
        {project.architecturePipeline && project.architecturePipeline.length > 0 && (
          <section className="glass-panel rounded-2xl p-6 sm:p-8 space-y-6">
            <div className="flex items-center justify-between border-b border-slate-400/15 pb-4">
              <div className="flex items-center gap-2 text-xs font-mono font-bold text-[#F8FAFC] uppercase tracking-wider">
                <Layers size={15} className="text-[#6EE7B7]" />
                <span>System Architecture</span>
              </div>
              <span className="text-[11px] font-mono text-[#94A3B8]">
                5-Stage Execution Pipeline
              </span>
            </div>

            <ProjectSchematic slug={project.slug} />

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
              {project.architecturePipeline.map((node, idx) => (
                <div
                  key={node.title}
                  className="p-4 rounded-xl border border-slate-400/15 bg-[#07090F]/90 flex flex-col justify-between gap-3"
                >
                  <div className="space-y-1.5">
                    <div className="text-[10px] font-mono font-bold text-[#6EE7B7] tabular-nums">
                      {node.title}
                    </div>
                    <div className="text-xs font-mono font-bold text-[#F8FAFC]">
                      {node.role}
                    </div>
                    <p className="text-[11px] text-[#94A3B8] leading-relaxed">
                      {node.detail}
                    </p>
                  </div>
                  <div className="pt-2 border-t border-slate-400/15 text-[10px] font-mono text-[#94A3B8] tabular-nums">
                    STAGE 0{idx + 1}
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Problem & Engineering Solution */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <SpotlightPanel className="p-6 sm:p-8 space-y-3">
            <div className="text-[11px] font-mono font-bold text-[#38BDF8] uppercase tracking-[0.2em]">
              THE BOTTLENECK
            </div>
            <h2 className="text-xl font-bold text-[#F8FAFC]">
              Why It Had to Be Built
            </h2>
            <p className="text-sm text-[#94A3B8] leading-relaxed">
              {project.problem}
            </p>
          </SpotlightPanel>

          <SpotlightPanel className="p-6 sm:p-8 space-y-3">
            <div className="text-[11px] font-mono font-bold text-[#6EE7B7] uppercase tracking-[0.2em]">
              ENGINEERING APPROACH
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
          <section className="glass-panel rounded-2xl p-6 sm:p-8 space-y-5">
            <div className="flex items-center justify-between border-b border-slate-400/15 pb-4">
              <div className="flex items-center gap-2 text-xs font-mono font-bold text-[#F8FAFC] uppercase tracking-wider">
                <CheckCircle2 size={15} className="text-[#6EE7B7]" />
                <span>Verified Benchmarks &amp; Telemetry</span>
              </div>
              <span className="text-[11px] font-mono text-[#94A3B8]">
                Reproducible Suite
              </span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse font-mono text-xs">
                <thead>
                  <tr className="border-b border-slate-400/15 text-[#94A3B8] uppercase text-[10px]">
                    <th className="py-2.5 pr-4">Metric</th>
                    <th className="py-2.5 pr-4">Measured Value</th>
                    <th className="py-2.5">Verification Scope</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-400/15">
                  {project.metrics.map((metric) => (
                    <tr key={metric.label}>
                      <td className="py-3 pr-4 font-semibold text-[#F8FAFC]">
                        {metric.label}
                      </td>
                      <td className="py-3 pr-4 text-sm font-bold text-[#6EE7B7] tabular-nums">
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
        <section className="glass-panel rounded-2xl p-6 sm:p-8 space-y-4">
          <div className="flex items-center gap-2 text-xs font-mono font-bold text-[#F8FAFC] uppercase tracking-wider pb-3 border-b border-slate-400/15">
            <Shield size={15} className="text-[#6EE7B7]" />
            <span>Engineering Takeaway</span>
          </div>
          <p className="text-sm sm:text-base text-[#94A3B8] leading-relaxed">
            {project.lessons}
          </p>
          <div className="pt-3 flex flex-wrap items-center gap-3">
            <Link
              href="/contact"
              className="h-10 px-5 rounded-xl bg-[#6EE7B7] hover:bg-[#5cd8a7] text-[#07090F] text-xs font-mono font-bold inline-flex items-center gap-2 transition-colors"
            >
              <span>Request Live Demo</span>
              <ArrowUpRight size={14} />
            </Link>
            <a
              href={CONTACT_CONFIG.CAL_URL}
              target="_blank"
              rel="noreferrer"
              className="h-10 px-5 rounded-xl border border-slate-400/20 bg-[#07090F] hover:border-[#6EE7B7]/50 text-[#F8FAFC] text-xs font-mono font-semibold inline-flex items-center gap-2 transition-colors"
            >
              <Calendar size={13} className="text-[#6EE7B7]" />
              <span>Book 15-Min Call</span>
            </a>
            <a
              href={CONTACT_CONFIG.FREELANCER_URL}
              target="_blank"
              rel="noreferrer"
              className="h-10 px-5 rounded-xl border border-slate-400/20 bg-[#07090F] hover:border-[#38BDF8]/50 text-[#94A3B8] hover:text-[#F8FAFC] text-xs font-mono font-semibold inline-flex items-center gap-2 transition-colors"
            >
              <span>Hire on Freelancer</span>
              <ArrowUpRight size={14} className="text-[#38BDF8]" />
            </a>
          </div>
        </section>
      </article>
    </div>
  );
}
