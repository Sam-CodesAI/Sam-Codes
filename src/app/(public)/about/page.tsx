import React from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, Cpu, Layers, Compass, FlaskConical } from "lucide-react";
import { profileData } from "@/data/profile";
import { CONTACT_CONFIG } from "@/data/socials";
import SpotlightPanel from "@/components/SpotlightPanel";

export const metadata: Metadata = {
  title: "About Samarth Nimangre",
  description:
    "How Samarth Nimangre (SAM CODES) builds search infrastructure, deterministic AI agents, and full-stack platforms under Sam-CodesAI.",
};

const PRINCIPLES = [
  {
    title: "AI-First Thinking",
    detail: "AI-assisted research and development anchored by reproducible tests and benchmarks.",
    icon: Cpu,
  },
  {
    title: "Product Building",
    detail: "Turning concepts into working, deployed software with real database and edge persistence.",
    icon: Layers,
  },
  {
    title: "Curiosity",
    detail: "Constant exploration across SIMD kernels, polyglot FFI bindings, and finite-state workflows.",
    icon: Compass,
  },
  {
    title: "Experimentation",
    detail: "Building, testing, measuring against real baselines, and iterating until metrics hold.",
    icon: FlaskConical,
  },
];

export default function AboutPage() {
  return (
    <div className="py-12 sm:py-16 px-4 sm:px-6 text-[#F8FAFC]">
      <div className="max-w-5xl mx-auto space-y-10">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Link
            href="/#about"
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl border border-slate-400/20 bg-[#0E1320] hover:border-[#6EE7B7]/50 text-xs font-mono text-[#F8FAFC] transition-colors"
          >
            <ArrowLeft size={14} className="text-[#6EE7B7]" />
            <span>Back to Home</span>
          </Link>

          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-[#6EE7B7]/30 bg-[#6EE7B7]/10 text-[11px] font-mono text-[#6EE7B7]">
            <span className="w-1.5 h-1.5 rounded-full bg-[#6EE7B7]" />
            <span>{profileData.availabilityStatus}</span>
          </span>
        </div>

        {/* Identity Card */}
        <SpotlightPanel className="p-6 sm:p-10">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
            <div className="md:col-span-4">
              <div className="relative aspect-[4/5] w-full max-w-[260px] rounded-xl overflow-hidden border border-[#6EE7B7]/25 bg-[#07090F]">
                <Image
                  src="/images/samarth-founder.webp"
                  alt="Samarth Nimangre — Systems & AI Engineer"
                  fill
                  sizes="260px"
                  className="object-cover object-top"
                />
              </div>
            </div>

            <div className="md:col-span-8 space-y-4">
              <div className="text-[11px] font-mono uppercase tracking-[0.22em] text-[#6EE7B7] font-semibold">
                ABOUT SAMARTH NIMANGRE
              </div>
              <h1 className="text-3xl sm:text-4xl font-bold tracking-tight">
                {profileData.statementHeadline}
              </h1>
              <p className="text-sm sm:text-base text-[#94A3B8] leading-relaxed">
                I&apos;m Samarth Nimangre (SAM CODES) — an AI-first builder, student and technology enthusiast based in {profileData.location}. Under Sam-CodesAI, I build hybrid search engines like SutraDB, autonomous lead qualification workflows like TeleFlow, and full-stack platforms in Next.js and Supabase.
              </p>
              <div className="flex flex-wrap gap-2 pt-1">
                {profileData.identityTags.map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1 rounded-full bg-[#07090F] border border-slate-400/20 text-xs font-mono text-[#F8FAFC]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </SpotlightPanel>

        {/* Story & Mindset */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {profileData.aboutStory.map((paragraph, i) => (
            <SpotlightPanel key={i} className="p-6 space-y-2">
              <div className="text-[11px] font-mono uppercase tracking-[0.18em] text-[#38BDF8]">
                {i === 0 ? "ENGINEERING FOCUS" : "SAM CODES & SAM-CODESAI"}
              </div>
              <p className="text-sm text-[#94A3B8] leading-relaxed">{paragraph}</p>
            </SpotlightPanel>
          ))}
        </div>

        {/* 4 Operating Principles */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {PRINCIPLES.map((item) => {
            const Icon = item.icon;
            return (
              <SpotlightPanel key={item.title} className="p-6 space-y-2.5">
                <div className="flex items-center gap-2.5">
                  <span className="w-8 h-8 rounded-lg bg-[#6EE7B7]/10 border border-[#6EE7B7]/25 flex items-center justify-center text-[#6EE7B7]">
                    <Icon size={15} />
                  </span>
                  <h2 className="text-base font-semibold text-[#F8FAFC]">{item.title}</h2>
                </div>
                <p className="text-xs sm:text-sm text-[#94A3B8] leading-relaxed">
                  {item.detail}
                </p>
              </SpotlightPanel>
            );
          })}
        </div>

        {/* Actions */}
        <div className="flex flex-wrap items-center gap-3 pt-2">
          <Link
            href="/projects"
            className="h-10 px-5 rounded-xl bg-[#6EE7B7] hover:bg-[#5cd8a7] text-[#07090F] text-xs font-mono font-bold inline-flex items-center gap-1.5 transition-colors"
          >
            <span>Explore All Projects</span>
            <ArrowUpRight size={14} />
          </Link>
          <Link
            href="/contact"
            className="h-10 px-5 rounded-xl border border-slate-400/20 bg-[#0E1320] hover:border-[#6EE7B7]/50 text-[#F8FAFC] text-xs font-mono font-semibold inline-flex items-center gap-1.5 transition-colors"
          >
            <span>Start a Brief</span>
            <ArrowUpRight size={14} className="text-[#6EE7B7]" />
          </Link>
          <a
            href={CONTACT_CONFIG.GITHUB_URL}
            target="_blank"
            rel="noreferrer"
            className="h-10 px-5 rounded-xl border border-slate-400/20 bg-[#0E1320] hover:border-[#38BDF8]/50 text-[#94A3B8] hover:text-[#F8FAFC] text-xs font-mono font-semibold inline-flex items-center gap-1.5 transition-colors"
          >
            <span>github.com/Sam-CodesAI</span>
            <ArrowUpRight size={14} className="text-[#38BDF8]" />
          </a>
        </div>
      </div>
    </div>
  );
}
