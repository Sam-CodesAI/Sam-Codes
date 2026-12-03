"use client";

import React, { useState, useEffect, useCallback, useRef } from "react";
import Link from "next/link";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import {
  ChevronLeft,
  ChevronRight,
  ArrowUpRight,
  X,
  CheckCircle2,
  ExternalLink,
  Layers,
} from "lucide-react";
import { GitHubIcon } from "@/components/BrandIcons";
import { projectsData, Project, ProjectLiveDestination } from "@/data/projects";
import { ProjectPreviewFrame, ProjectSchematic } from "@/components/SystemSchematics";
import TechReveal from "@/components/TechReveal";

const EASE_OUT: [number, number, number, number] = [0.16, 1, 0.3, 1];

function getDestinations(project: Project): ProjectLiveDestination[] {
  if (project.liveDestinations && project.liveDestinations.length > 0) {
    return project.liveDestinations;
  }
  const list: ProjectLiveDestination[] = [];
  if (project.liveUrl) {
    list.push({
      label: "Live Deployment",
      detail: project.liveUrl,
      href: project.liveUrl,
      external: project.liveUrl.startsWith("http"),
    });
  }
  list.push({
    label: "Full Case Study",
    detail: `/projects/${project.slug}`,
    href: `/projects/${project.slug}`,
    external: false,
  });
  return list;
}

export default function ProjectsShowcase({
  projects = projectsData,
}: {
  projects?: Project[];
}) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [popoverSlug, setPopoverSlug] = useState<string | null>(null);
  const pointerStartX = useRef<number | null>(null);
  const shouldReduceMotion = useReducedMotion();

  const total = projects.length;

  const goPrev = useCallback(() => {
    setPopoverSlug(null);
    setActiveIndex((prev) => (prev - 1 + total) % total);
  }, [total]);

  const goNext = useCallback(() => {
    setPopoverSlug(null);
    setActiveIndex((prev) => (prev + 1) % total);
  }, [total]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (selectedProject) {
        if (e.key === "Escape") {
          setSelectedProject(null);
        }
        return;
      }
      if (popoverSlug && e.key === "Escape") {
        setPopoverSlug(null);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedProject, popoverSlug]);

  // Compute cyclic offset (-1, 0, +1 for 3 items)
  const getRelativeOffset = (idx: number) => {
    let diff = idx - activeIndex;
    if (diff > total / 2) diff -= total;
    if (diff < -total / 2) diff += total;
    return diff;
  };

  return (
    <section
      id="projects"
      aria-label="Featured Projects"
      className="scroll-mt-20 border-b border-slate-400/15 overflow-x-clip"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-16 sm:py-24 space-y-10">
        {/* Header */}
        <TechReveal className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-slate-400/15">
          <div className="space-y-2">
            <div className="text-[11px] font-mono uppercase tracking-[0.22em] text-[#6EE7B7] font-semibold">
              FEATURED WORK
            </div>
            <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-[#F8FAFC]">
              Engineered Systems
            </h2>
            <p className="text-sm text-[#94A3B8] max-w-xl">
              Production search infrastructure, autonomous intake pipelines, and full-stack command centers. Click the center card for full architecture details.
            </p>
          </div>

          <Link
            href="/projects"
            className="shrink-0 h-10 px-4 rounded-xl border border-slate-400/20 bg-[#0E1320] hover:border-[#6EE7B7]/55 text-xs font-mono font-semibold text-[#F8FAFC] inline-flex items-center gap-1.5 transition-colors self-start sm:self-auto"
          >
            <span>View All Projects</span>
            <ArrowUpRight size={14} className="text-[#6EE7B7]" />
          </Link>
        </TechReveal>

        {/* 3D Inward-Tilted Coverflow Slider Stage */}
        <TechReveal delay={0.08} className="relative">
          <div
            onPointerDown={(e) => {
              pointerStartX.current = e.clientX;
            }}
            onPointerUp={(e) => {
              if (pointerStartX.current === null) return;
              const delta = e.clientX - pointerStartX.current;
              pointerStartX.current = null;
              if (Math.abs(delta) > 48) {
                if (delta < 0) goNext();
                else goPrev();
              }
            }}
          >
          {/* Ambient Mint & Cyan Glow Above and Below Active Center Card */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-4 -translate-x-1/2 w-[320px] sm:w-[460px] h-28 rounded-full bg-gradient-to-r from-[#6EE7B7]/18 via-[#38BDF8]/18 to-[#6EE7B7]/18 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 bottom-10 -translate-x-1/2 w-[320px] sm:w-[460px] h-28 rounded-full bg-gradient-to-r from-[#38BDF8]/16 via-[#6EE7B7]/18 to-[#38BDF8]/16 blur-3xl"
          />

          {/* 3D Stage */}
          <div
            className="relative min-h-[490px] sm:min-h-[505px] flex items-center justify-center"
            style={{ perspective: "1200px" }}
          >
            {projects.map((project, idx) => {
              const offset = getRelativeOffset(idx);
              const isCenter = offset === 0;
              const isVisibleSide = Math.abs(offset) === 1;
              const rotateY = offset === 0 ? 0 : offset < 0 ? 18 : -18;
              const translateXPercent = offset * 62;
              const destinations = getDestinations(project);
              const isPopoverOpen = popoverSlug === project.slug;

              return (
                <article
                  key={project.slug}
                  onClick={() => {
                    if (isCenter) {
                      setPopoverSlug(null);
                      setSelectedProject(project);
                    } else {
                      setPopoverSlug(null);
                      setActiveIndex(idx);
                    }
                  }}
                  style={{
                    transform: isCenter
                      ? "none"
                      : shouldReduceMotion
                        ? `translateX(${translateXPercent}%) scale(0.88)`
                        : `translateX(${translateXPercent}%) scale(0.88) rotateY(${rotateY}deg)`,
                    opacity: isCenter ? 1 : isVisibleSide ? 0.62 : 0,
                    zIndex: isCenter ? 30 : isVisibleSide ? 15 : 0,
                    pointerEvents: isCenter || isVisibleSide ? "auto" : "none",
                  }}
                  className={`absolute w-[92%] max-w-[440px] rounded-2xl bg-[#0E1320] antialiased flex flex-col cursor-pointer transition-[transform,opacity,box-shadow,border-color] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                    isCenter
                      ? "border border-[#6EE7B7]/45 shadow-[0_18px_55px_rgba(7,9,15,0.85),0_0_32px_rgba(110,231,183,0.12)]"
                      : "border border-slate-400/15 hidden md:flex hover:opacity-85"
                  }`}
                >
                  {/* Top Half: Bespoke Preview Visual */}
                  <ProjectPreviewFrame slug={project.slug} />

                  {/* Bottom Half: Details & Actions */}
                  <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between gap-4 relative">
                    <div className="space-y-3">
                      <div className="flex items-start justify-between gap-2">
                        <div className="space-y-1">
                          <div className="flex flex-wrap items-center gap-2">
                            <h3 className="text-lg sm:text-xl font-bold text-[#F8FAFC]">
                              {project.title}
                            </h3>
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
                          </div>
                        </div>

                        {project.highlightBadge && (
                          <span className="shrink-0 px-2 py-0.5 rounded-full bg-[#F59E0B]/15 border border-[#F59E0B]/40 text-[10px] font-mono font-bold text-[#F59E0B] tabular-nums">
                            {project.highlightBadge}
                          </span>
                        )}
                      </div>

                      <p className="text-xs sm:text-sm text-[#94A3B8] leading-relaxed line-clamp-2">
                        {project.shortDescription}
                      </p>

                      {/* Compact Tech Tags */}
                      <div className="flex flex-wrap gap-1.5">
                        {project.technologies.slice(0, 4).map((tech) => (
                          <span
                            key={tech}
                            className="px-2 py-0.5 rounded-md bg-[#07090F] border border-slate-400/15 text-[10px] font-mono text-[#94A3B8]"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Action Row + Destination Popover */}
                    <div
                      onPointerDown={(e) => e.stopPropagation()}
                      onClick={(e) => e.stopPropagation()}
                      className="relative pt-3 border-t border-slate-400/15 flex items-center justify-between gap-2.5"
                    >
                      <div className="relative">
                        <button
                          type="button"
                          onPointerDown={(e) => e.stopPropagation()}
                          onClick={(e) => {
                            e.preventDefault();
                            e.stopPropagation();
                            if (!isCenter) {
                              setActiveIndex(idx);
                              return;
                            }
                            setPopoverSlug((cur) =>
                              cur === project.slug ? null : project.slug
                            );
                          }}
                          aria-expanded={isPopoverOpen}
                          className="h-9 px-3.5 rounded-lg bg-[#6EE7B7] hover:bg-[#5cd8a7] text-[#07090F] text-xs font-mono font-bold inline-flex items-center gap-1.5 whitespace-nowrap transition-colors cursor-pointer"
                        >
                          <span>Live Preview</span>
                          <ArrowUpRight size={13} />
                        </button>

                        {/* Compact Glass Destination Popover anchored over Live Preview button */}
                        <AnimatePresence>
                          {isCenter && isPopoverOpen && (
                            <motion.div
                              initial={{ opacity: 0, y: 8, scale: 0.96 }}
                              animate={{ opacity: 1, y: 0, scale: 1 }}
                              exit={{ opacity: 0, y: 6, scale: 0.96 }}
                              transition={{ duration: 0.2, ease: EASE_OUT }}
                              onPointerDown={(e) => e.stopPropagation()}
                              onClick={(e) => e.stopPropagation()}
                              className="absolute left-0 bottom-full mb-2 w-64 sm:w-72 z-50 rounded-xl bg-[#07090F]/95 border border-[#6EE7B7]/40 shadow-[0_16px_44px_rgba(0,0,0,0.85)] backdrop-blur-xl p-2 space-y-1"
                            >
                              <div className="px-2.5 py-1 flex items-center justify-between text-[10px] font-mono uppercase tracking-wider text-[#94A3B8]">
                                <span>Choose Destination</span>
                                <button
                                  type="button"
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    setPopoverSlug(null);
                                  }}
                                  aria-label="Close live preview links"
                                  className="text-[#94A3B8] hover:text-[#F8FAFC] cursor-pointer"
                                >
                                  <X size={12} />
                                </button>
                              </div>

                              {destinations.map((dest) =>
                                dest.external ? (
                                  <a
                                    key={dest.label}
                                    href={dest.href}
                                    target="_blank"
                                    rel="noreferrer"
                                    onClick={(e) => e.stopPropagation()}
                                    className="flex items-center justify-between gap-2 px-2.5 py-2 rounded-lg hover:bg-[#0E1320] text-xs transition-colors"
                                  >
                                    <div>
                                      <div className="font-mono font-semibold text-[#F8FAFC]">
                                        {dest.label}
                                      </div>
                                      <div className="text-[10px] font-mono text-[#94A3B8]">
                                        {dest.detail}
                                      </div>
                                    </div>
                                    <ExternalLink size={13} className="text-[#6EE7B7] shrink-0" />
                                  </a>
                                ) : (
                                  <Link
                                    key={dest.label}
                                    href={dest.href}
                                    onClick={(e) => e.stopPropagation()}
                                    className="flex items-center justify-between gap-2 px-2.5 py-2 rounded-lg hover:bg-[#0E1320] text-xs transition-colors"
                                  >
                                    <div>
                                      <div className="font-mono font-semibold text-[#F8FAFC]">
                                        {dest.label}
                                      </div>
                                      <div className="text-[10px] font-mono text-[#94A3B8]">
                                        {dest.detail}
                                      </div>
                                    </div>
                                    <ArrowUpRight size={13} className="text-[#38BDF8] shrink-0" />
                                  </Link>
                                )
                              )}
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>

                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noreferrer"
                          onPointerDown={(e) => e.stopPropagation()}
                          onClick={(e) => e.stopPropagation()}
                          className="h-9 px-3.5 rounded-lg border border-slate-400/20 bg-[#07090F] hover:border-[#38BDF8]/50 text-xs font-mono font-semibold text-[#F8FAFC] inline-flex items-center gap-1.5 whitespace-nowrap transition-colors"
                        >
                          <GitHubIcon size={13} className="text-[#38BDF8]" />
                          <span>Source Code</span>
                          <ArrowUpRight size={12} className="text-[#94A3B8]" />
                        </a>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          {/* Slider Navigation Controls */}
          <div className="mt-6 flex items-center justify-center gap-4">
            <button
              type="button"
              onClick={goPrev}
              aria-label="Previous project"
              className="h-10 w-10 rounded-full border border-slate-400/20 bg-[#0E1320] hover:border-[#6EE7B7]/55 text-[#F8FAFC] flex items-center justify-center transition-colors cursor-pointer"
            >
              <ChevronLeft size={18} />
            </button>

            <div className="flex items-center gap-2">
              {projects.map((proj, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={proj.slug}
                    type="button"
                    onClick={() => {
                      setPopoverSlug(null);
                      setActiveIndex(idx);
                    }}
                    aria-label={`Focus ${proj.title}`}
                    className={`h-2 rounded-full transition-all cursor-pointer ${
                      isActive
                        ? "w-7 bg-[#6EE7B7] shadow-[0_0_10px_rgba(110,231,183,0.55)]"
                        : "w-2 bg-slate-600 hover:bg-slate-400"
                    }`}
                  />
                );
              })}
            </div>

            <button
              type="button"
              onClick={goNext}
              aria-label="Next project"
              className="h-10 w-10 rounded-full border border-slate-400/20 bg-[#0E1320] hover:border-[#6EE7B7]/55 text-[#F8FAFC] flex items-center justify-center transition-colors cursor-pointer"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>
        </TechReveal>
      </div>

      {/* Smooth Animated Project Detail Modal (layoutId morph) */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={`${selectedProject.title} technical breakdown`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-50 bg-[#07090F]/85 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 overflow-y-auto"
          >
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.96, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={shouldReduceMotion ? undefined : { opacity: 0, scale: 0.96, y: 12 }}
              onClick={(e) => e.stopPropagation()}
              transition={{ duration: 0.3, ease: EASE_OUT }}
              className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-2xl bg-[#0E1320] border border-[#6EE7B7]/35 shadow-[0_24px_80px_rgba(0,0,0,0.85)] p-5 sm:p-8 space-y-6 my-auto antialiased"
            >
              {/* Modal Header */}
              <div className="flex items-start justify-between gap-4 pb-4 border-b border-slate-400/15">
                <div className="space-y-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#38BDF8]">
                      {selectedProject.category}
                    </span>
                    {selectedProject.version && (
                      <span
                        className={`px-2.5 py-0.5 rounded-full text-[11px] font-mono font-bold tabular-nums ${
                          selectedProject.slug === "sutradb"
                            ? "bg-[#F59E0B]/15 border border-[#F59E0B]/40 text-[#F59E0B]"
                            : "bg-[#6EE7B7]/10 border border-[#6EE7B7]/30 text-[#6EE7B7]"
                        }`}
                      >
                        {selectedProject.version}
                      </span>
                    )}
                    {selectedProject.highlightBadge && (
                      <span className="px-2.5 py-0.5 rounded-full bg-[#F59E0B]/15 border border-[#F59E0B]/40 text-[11px] font-mono font-bold text-[#F59E0B]">
                        {selectedProject.highlightBadge}
                      </span>
                    )}
                  </div>
                  <h3 className="text-2xl sm:text-3xl font-bold text-[#F8FAFC]">
                    {selectedProject.title}
                  </h3>
                  <p className="text-sm text-[#94A3B8] leading-relaxed">
                    {selectedProject.fullDescription}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  aria-label="Close modal"
                  className="shrink-0 h-9 w-9 rounded-lg border border-slate-400/20 bg-[#07090F] hover:border-[#6EE7B7] text-[#94A3B8] hover:text-[#F8FAFC] flex items-center justify-center transition-colors cursor-pointer"
                >
                  <X size={16} />
                </button>
              </div>

              {/* Animated 5-Stage Architecture Schematic */}
              <div className="space-y-3">
                <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#F8FAFC] font-semibold">
                  <Layers size={14} className="text-[#6EE7B7]" />
                  <span>System Architecture Pipeline</span>
                </div>
                <ProjectSchematic slug={selectedProject.slug} />

                {selectedProject.architecturePipeline && (
                  <div className="grid grid-cols-1 sm:grid-cols-5 gap-2.5 pt-1">
                    {selectedProject.architecturePipeline.map((stage) => (
                      <div
                        key={stage.title}
                        className="p-3 rounded-xl bg-[#07090F]/85 border border-slate-400/15 space-y-1"
                      >
                        <div className="text-[10px] font-mono font-bold text-[#6EE7B7]">
                          {stage.title}
                        </div>
                        <div className="text-xs font-semibold text-[#F8FAFC]">
                          {stage.role}
                        </div>
                        <p className="text-[11px] text-[#94A3B8] leading-snug">
                          {stage.detail}
                        </p>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Problem / Approach / Result */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
                <div className="p-4 rounded-xl bg-[#07090F]/80 border border-slate-400/15 space-y-1.5">
                  <div className="text-[10px] font-mono uppercase tracking-wider text-[#38BDF8] font-bold">
                    PROBLEM
                  </div>
                  <p className="text-xs text-[#94A3B8] leading-relaxed">
                    {selectedProject.problem}
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-[#07090F]/80 border border-slate-400/15 space-y-1.5">
                  <div className="text-[10px] font-mono uppercase tracking-wider text-[#6EE7B7] font-bold">
                    APPROACH
                  </div>
                  <p className="text-xs text-[#94A3B8] leading-relaxed">
                    {selectedProject.approach}
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-[#07090F]/80 border border-slate-400/15 space-y-1.5">
                  <div className="text-[10px] font-mono uppercase tracking-wider text-[#F59E0B] font-bold">
                    VERIFIED RESULT
                  </div>
                  <p className="text-xs text-[#94A3B8] leading-relaxed">
                    {selectedProject.result}
                  </p>
                </div>
              </div>

              {/* Verified Metrics Grid */}
              {selectedProject.metrics && selectedProject.metrics.length > 0 && (
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {selectedProject.metrics.map((metric) => (
                    <div
                      key={metric.label}
                      className="p-3.5 rounded-xl bg-[#07090F] border border-slate-400/15 space-y-1"
                    >
                      <div className="text-[10px] font-mono uppercase text-[#94A3B8]">
                        {metric.label}
                      </div>
                      <div className="text-base sm:text-lg font-mono font-bold text-[#6EE7B7] tabular-nums">
                        {metric.value}
                      </div>
                      {metric.evidenceNotes && (
                        <div className="text-[10px] text-[#94A3B8] leading-snug">
                          {metric.evidenceNotes}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}

              {/* Full Tech Stack */}
              <div className="flex flex-wrap gap-1.5 items-center">
                <span className="text-[11px] font-mono uppercase text-[#94A3B8] mr-1">
                  Stack:
                </span>
                {[...selectedProject.technologies, ...selectedProject.tools].map(
                  (tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-1 rounded-md bg-[#07090F] border border-slate-400/15 text-[11px] font-mono text-[#F8FAFC]"
                    >
                      {tech}
                    </span>
                  )
                )}
              </div>

              {/* Footer Actions: Live Destinations + Source Code */}
              <div className="pt-4 border-t border-slate-400/15 flex flex-wrap items-center gap-2.5">
                {getDestinations(selectedProject).map((dest) =>
                  dest.external ? (
                    <a
                      key={dest.label}
                      href={dest.href}
                      target="_blank"
                      rel="noreferrer"
                      className="h-9 px-3.5 rounded-lg bg-[#6EE7B7] hover:bg-[#5cd8a7] text-[#07090F] text-xs font-mono font-bold inline-flex items-center gap-1.5 transition-colors"
                    >
                      <CheckCircle2 size={13} />
                      <span>{dest.label}</span>
                      <ArrowUpRight size={13} />
                    </a>
                  ) : (
                    <Link
                      key={dest.label}
                      href={dest.href}
                      onClick={() => setSelectedProject(null)}
                      className="h-9 px-3.5 rounded-lg border border-[#6EE7B7]/40 bg-[#6EE7B7]/10 hover:bg-[#6EE7B7]/20 text-[#6EE7B7] text-xs font-mono font-semibold inline-flex items-center gap-1.5 transition-colors"
                    >
                      <span>{dest.label}</span>
                      <ArrowUpRight size={13} />
                    </Link>
                  )
                )}

                {selectedProject.githubUrl && (
                  <a
                    href={selectedProject.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="h-9 px-3.5 rounded-lg border border-slate-400/20 bg-[#07090F] hover:border-[#38BDF8]/50 text-[#F8FAFC] text-xs font-mono font-semibold inline-flex items-center gap-1.5 sm:ml-auto transition-colors"
                  >
                    <GitHubIcon size={13} className="text-[#38BDF8]" />
                    <span>Source Code</span>
                    <ArrowUpRight size={13} />
                  </a>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
