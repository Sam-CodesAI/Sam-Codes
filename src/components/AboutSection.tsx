import React from "react";
import Image from "next/image";
import TechReveal from "@/components/TechReveal";
import { ArrowUpRight } from "lucide-react";

export default function AboutSection() {
  return (
    <section
      id="about"
      aria-label="About Samarth Nimangre"
      className="scroll-mt-20 border-b border-[#38BDF8]/16"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-16 sm:py-24">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Portrait Column: Glass-Carbon Frame + HUD Corner Brackets + Clean Caption Below */}
          <TechReveal className="md:col-span-4 space-y-3">
            <div className="relative max-w-[320px] hud-panel p-2 rounded-lg">
              {/* Precision HUD Corner Brackets */}
              <span aria-hidden="true" className="pointer-events-none absolute -top-px -left-px w-3 h-3 border-t-2 border-l-2 border-[#00E5FF]" />
              <span aria-hidden="true" className="pointer-events-none absolute -top-px -right-px w-3 h-3 border-t-2 border-r-2 border-[#00E5FF]" />
              <span aria-hidden="true" className="pointer-events-none absolute -bottom-px -left-px w-3 h-3 border-b-2 border-l-2 border-[#00E5FF]" />
              <span aria-hidden="true" className="pointer-events-none absolute -bottom-px -right-px w-3 h-3 border-b-2 border-r-2 border-[#00E5FF]" />

              {/* Subtle Cyan Rim Glow behind portrait */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-3 rounded bg-gradient-to-tr from-[#00E5FF]/20 via-transparent to-[#7C3AED]/20 blur-xl"
              />

              <div className="relative aspect-[4/5] w-full rounded overflow-hidden border border-[#38BDF8]/20 bg-[#05070B]">
                <Image
                  src="/images/samarth-founder.webp"
                  alt="Samarth Nimangre — Systems & AI Engineer"
                  fill
                  sizes="(max-width: 768px) 320px, 340px"
                  className="object-cover object-top"
                />
              </div>
            </div>

            <div className="text-xs font-mono text-[#94A3B8] space-y-0.5 pt-1">
              <div className="text-[#F8FAFC] font-semibold">Samarth Nimangre</div>
              <div>Karnataka, India · SAM CODES</div>
            </div>
          </TechReveal>

          {/* Right Column: Left-Aligned Builder Story */}
          <TechReveal delay={0.08} className="md:col-span-8 space-y-6">
            <div className="space-y-2 pb-4 border-b border-[#38BDF8]/16">
              <div className="text-xs font-mono uppercase tracking-widest text-[#00E5FF] font-semibold">
                02 // ビルダー — THE BUILDER
              </div>
              <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-[#F8FAFC]">
                Built from the storage layer up.
              </h2>
            </div>

            <div className="space-y-5 text-base sm:text-lg text-[#94A3B8] leading-relaxed">
              <p>
                I engineer software from first principles—focusing on how SIMD distance kernels, memory-mapped storage, binary write-ahead logs, and deterministic finite-state machines behave under real load rather than stacking fragile wrappers.
              </p>
              <p>
                <strong className="font-semibold text-[#F8FAFC]">SAM CODES</strong> is my personal engineering identity where I build and benchmark open infrastructure like <strong className="font-semibold text-[#F8FAFC]">SutraDB</strong>.{" "}
                <strong className="font-semibold text-[#F8FAFC]">Sam-CodesAI</strong> is the AI lab and agency arm through which teams hire me directly to deploy sub-millisecond search systems, autonomous intake pipelines like <strong className="font-semibold text-[#F8FAFC]">TeleFlow</strong>, and production Next.js applications.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href="https://github.com/Sam-CodesAI"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded border border-[#38BDF8]/25 bg-[#0B101B] hover:border-[#00E5FF] text-xs font-mono font-semibold text-[#F8FAFC] transition-colors"
              >
                <span>github.com/Sam-CodesAI</span>
                <ArrowUpRight size={13} className="text-[#00E5FF]" />
              </a>
              <a
                href="https://www.freelancer.com/u/samcodesai"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded border border-[#38BDF8]/25 bg-[#0B101B] hover:border-[#00E5FF] text-xs font-mono font-semibold text-[#F8FAFC] transition-colors"
              >
                <span>freelancer.com/u/samcodesai</span>
                <ArrowUpRight size={13} className="text-[#00E5FF]" />
              </a>
            </div>
          </TechReveal>
        </div>
      </div>
    </section>
  );
}
