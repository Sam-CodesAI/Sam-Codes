import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { projectsData, getProjectBySlug } from "@/data/projects";
import { SutraDBSchematic, TeleFlowSchematic } from "@/components/SystemSchematics";
import {
  ArrowLeft,
  ArrowUpRight,
  CheckCircle2,
  Layers,
  Shield,
  Send,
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
    <div className="bg-[var(--canvas)] text-[var(--text-primary)] py-10 sm:py-16 px-4 sm:px-6">
      <article className="max-w-5xl mx-auto space-y-8">
        {/* Breadcrumb Row */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Link
            href="/#systems"
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-md border border-[var(--border)] bg-[var(--surface)] hover:border-[var(--border-strong)] text-xs font-mono text-[var(--text-primary)] swiss-transition"
          >
            <ArrowLeft size={14} className="text-[var(--accent)]" />
            <span>Back to Selected Systems</span>
          </Link>

          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-[var(--border)] bg-[var(--surface)] text-[11px] font-mono text-[var(--text-muted)]">
            <span className="w-1.5 h-1.5 rounded-full bg-[var(--status-dot)]" />
            <span>{project.status} · Case Study</span>
          </span>
        </div>

        {/* Header Spec Card */}
        <header className="rounded-lg border border-[var(--border)] bg-[var(--surface)] p-6 sm:p-10 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[var(--border)] text-xs font-mono">
            <span className="font-bold text-[var(--accent)] tracking-wider">
              {project.cartridgeCode || `${project.indexNumber} // ${project.title.toUpperCase()}`}
            </span>
            <span className="text-[var(--text-muted)] uppercase">
              {project.category} · {project.date}
            </span>
          </div>

          <div className="space-y-3">
            <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-[var(--text-primary)] leading-tight">
              {project.title}
              {project.version && (
                <span className="ml-3 text-lg sm:text-2xl font-mono font-medium text-[var(--text-muted)] tabular-nums">
                  {project.version}
                </span>
              )}
            </h1>

            <p className="text-lg sm:text-xl font-medium text-[var(--text-primary)] leading-relaxed max-w-3xl">
              {project.punchyOutcome}
            </p>

            <p className="text-sm sm:text-base text-[var(--text-muted)] leading-relaxed max-w-3xl">
              {project.fullDescription}
            </p>
          </div>

          {/* Primary Actions */}
          <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-[var(--border)]">
            <Link
              href="/contact"
              className="h-10 px-5 rounded-md bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-white text-xs font-mono font-semibold inline-flex items-center gap-2 swiss-transition"
            >
              <span>Request Live Demo</span>
              <ArrowUpRight size={14} />
            </Link>

            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="h-10 px-5 rounded-md border border-[var(--border-strong)] bg-[var(--canvas)] hover:border-[var(--text-primary)] text-[var(--text-primary)] text-xs font-mono font-semibold inline-flex items-center gap-2 swiss-transition"
              >
                <span>Source Repository</span>
                <ArrowUpRight size={14} />
              </a>
            )}

            <a
              href="https://t.me/Samarth1306"
              target="_blank"
              rel="noreferrer"
              className="h-10 px-5 rounded-md border border-[var(--border)] bg-[var(--surface)] hover:border-[var(--border-strong)] text-[var(--text-muted)] hover:text-[var(--text-primary)] text-xs font-mono inline-flex items-center gap-2 sm:ml-auto swiss-transition"
            >
              <Send size={13} className="text-[var(--accent)]" />
              <span>Telegram (@Samarth1306)</span>
            </a>
          </div>

          {/* Tech Stack Tags */}
          <div className="pt-2 flex flex-wrap gap-1.5 items-center">
            <span className="text-[11px] font-mono text-[var(--text-muted)] mr-1 uppercase">
              Stack:
            </span>
            {project.technologies.map((tech) => (
              <span
                key={tech}
                className="px-2.5 py-0.5 rounded bg-[var(--canvas)] border border-[var(--border)] text-[11px] font-mono text-[var(--text-primary)]"
              >
                {tech}
              </span>
            ))}
          </div>
        </header>

        {/* Architecture Schematic + Stage Breakdown */}
        {project.architecturePipeline && project.architecturePipeline.length > 0 && (
          <section className="rounded-lg border border-[var(--border)] bg-[var(--surface)] p-6 sm:p-8 space-y-6">
            <div className="flex items-center justify-between border-b border-[var(--border)] pb-4">
              <div className="flex items-center gap-2 text-xs font-mono font-bold text-[var(--text-primary)] uppercase tracking-wider">
                <Layers size={15} className="text-[var(--accent)]" />
                <span>System Architecture</span>
              </div>
              <span className="text-[11px] font-mono text-[var(--text-muted)]">
                5-Stage Execution Pipeline
              </span>
            </div>

            {project.slug === "sutradb" ? <SutraDBSchematic /> : <TeleFlowSchematic />}

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
              {project.architecturePipeline.map((node, idx) => (
                <div
                  key={node.title}
                  className="p-4 rounded-md border border-[var(--border)] bg-[var(--canvas)] flex flex-col justify-between gap-3"
                >
                  <div className="space-y-1.5">
                    <div className="text-[10px] font-mono font-bold text-[var(--accent)] tabular-nums">
                      {node.title}
                    </div>
                    <div className="text-xs font-mono font-bold text-[var(--text-primary)]">
                      {node.role}
                    </div>
                    <p className="text-[11px] text-[var(--text-muted)] leading-relaxed">
                      {node.detail}
                    </p>
                  </div>
                  <div className="pt-2 border-t border-[var(--border)] text-[10px] font-mono text-[var(--text-muted)] tabular-nums">
                    STAGE_0{idx + 1}
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Problem & Engineering Solution */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="rounded-lg border border-[var(--border)] bg-[var(--surface)] p-6 sm:p-8 space-y-3">
            <div className="text-xs font-mono font-bold text-[var(--accent)] uppercase tracking-wider">
              01 // THE BOTTLENECK
            </div>
            <h2 className="text-xl font-bold text-[var(--text-primary)]">
              Why It Had to Be Built
            </h2>
            <p className="text-sm text-[var(--text-muted)] leading-relaxed">
              {project.problem}
            </p>
          </div>

          <div className="rounded-lg border border-[var(--border)] bg-[var(--surface)] p-6 sm:p-8 space-y-3">
            <div className="text-xs font-mono font-bold text-[var(--accent)] uppercase tracking-wider">
              02 // ENGINEERING APPROACH
            </div>
            <h2 className="text-xl font-bold text-[var(--text-primary)]">
              First-Principles Design
            </h2>
            <p className="text-sm text-[var(--text-muted)] leading-relaxed">
              {project.approach}
            </p>
          </div>
        </section>

        {/* Verified Benchmarks & Metrics Table */}
        {project.metrics && project.metrics.length > 0 && (
          <section className="rounded-lg border border-[var(--border)] bg-[var(--surface)] p-6 sm:p-8 space-y-5">
            <div className="flex items-center justify-between border-b border-[var(--border)] pb-4">
              <div className="flex items-center gap-2 text-xs font-mono font-bold text-[var(--text-primary)] uppercase tracking-wider">
                <CheckCircle2 size={15} className="text-[var(--status-dot)]" />
                <span>Verified Benchmarks &amp; Telemetry</span>
              </div>
              <span className="text-[11px] font-mono text-[var(--text-muted)]">
                Reproducible Suite
              </span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse font-mono text-xs">
                <thead>
                  <tr className="border-b border-[var(--border)] text-[var(--text-muted)] uppercase text-[10px]">
                    <th className="py-2.5 pr-4">Metric</th>
                    <th className="py-2.5 pr-4">Measured Value</th>
                    <th className="py-2.5">Verification Scope</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--border)]">
                  {project.metrics.map((metric) => (
                    <tr key={metric.label}>
                      <td className="py-3 pr-4 font-semibold text-[var(--text-primary)]">
                        {metric.label}
                      </td>
                      <td className="py-3 pr-4 text-sm font-bold text-[var(--accent)] tabular-nums">
                        {metric.value}
                      </td>
                      <td className="py-3 text-[var(--text-muted)]">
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
        <section className="rounded-lg border border-[var(--border)] bg-[var(--surface)] p-6 sm:p-8 space-y-4">
          <div className="flex items-center gap-2 text-xs font-mono font-bold text-[var(--text-primary)] uppercase tracking-wider pb-3 border-b border-[var(--border)]">
            <Shield size={15} className="text-[var(--accent)]" />
            <span>Engineering Takeaway</span>
          </div>
          <p className="text-sm sm:text-base text-[var(--text-muted)] leading-relaxed">
            {project.lessons}
          </p>
          <div className="pt-3 flex flex-wrap items-center gap-3">
            <Link
              href="/contact"
              className="h-10 px-5 rounded-md bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-white text-xs font-mono font-semibold inline-flex items-center gap-2 swiss-transition"
            >
              <span>Request Live Demo</span>
              <ArrowUpRight size={14} />
            </Link>
            <a
              href="https://www.freelancer.com/u/samcodesai"
              target="_blank"
              rel="noreferrer"
              className="h-10 px-5 rounded-md border border-[var(--border-strong)] bg-[var(--canvas)] hover:border-[var(--text-primary)] text-[var(--text-primary)] text-xs font-mono font-semibold inline-flex items-center gap-2 swiss-transition"
            >
              <span>Hire Sam-CodesAI on Freelancer</span>
              <ArrowUpRight size={14} />
            </a>
          </div>
        </section>
      </article>
    </div>
  );
}
