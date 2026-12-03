import React from "react";
import Image from "next/image";
import Link from "next/link";
import TechReveal from "@/components/TechReveal";
import SpotlightPanel from "@/components/SpotlightPanel";
import { Cpu, Layers, Compass, FlaskConical, ArrowUpRight } from "lucide-react";

const BUILDER_TRAITS = [
  {
    title: "AI-First Thinking",
    description: "AI-assisted research and development.",
    icon: Cpu,
  },
  {
    title: "Product Building",
    description: "Turning concepts into working products.",
    icon: Layers,
  },
  {
    title: "Curiosity",
    description: "Constant exploration and learning.",
    icon: Compass,
  },
  {
    title: "Experimentation",
    description: "Building, testing and improving.",
    icon: FlaskConical,
  },
];

export default function AboutSection() {
  return (
    <section
      id="about"
      aria-label="About Samarth Nimangre"
      className="scroll-mt-20 border-b border-slate-400/15"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-16 sm:py-24 space-y-8">
        <div className="text-[11px] font-mono uppercase tracking-[0.22em] text-[#6EE7B7] font-semibold">
          ABOUT
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left Column: Portrait + More About Me CTA */}
          <TechReveal className="lg:col-span-4 space-y-4">
            <div className="relative max-w-[340px] glass-panel p-2.5 rounded-2xl">
              {/* Subtle Ice Mint Rim Glow */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-1 rounded-2xl bg-gradient-to-tr from-[#6EE7B7]/20 via-transparent to-[#38BDF8]/15 blur-xl"
              />

              <div className="relative aspect-[4/5] w-full rounded-xl overflow-hidden border border-[#6EE7B7]/20 bg-[#07090F]">
                <Image
                  src="/images/samarth-founder.webp"
                  alt="Samarth Nimangre — Systems & AI Engineer"
                  fill
                  sizes="(max-width: 1024px) 320px, 340px"
                  className="object-cover object-top"
                />
              </div>
            </div>

            <div className="flex flex-wrap sm:flex-nowrap items-center justify-between gap-2.5 max-w-[360px] pt-1">
              <div className="text-[11px] font-mono text-[#94A3B8] space-y-0.5 min-w-0">
                <div className="text-xs text-[#F8FAFC] font-semibold whitespace-nowrap">
                  Samarth Nimangre
                </div>
                <div className="whitespace-nowrap">SAM CODES · Karnataka, India</div>
              </div>

              <Link
                href="/about"
                className="shrink-0 h-9 px-3.5 rounded-xl border border-slate-400/20 bg-[#0E1320] hover:border-[#6EE7B7]/55 text-xs font-mono font-semibold text-[#F8FAFC] inline-flex items-center gap-1.5 whitespace-nowrap transition-colors"
              >
                <span>More About Me</span>
                <ArrowUpRight size={13} className="text-[#6EE7B7]" />
              </Link>
            </div>
          </TechReveal>

          {/* Right Column: Structured Bento Card */}
          <TechReveal delay={0.08} className="lg:col-span-8">
            <SpotlightPanel className="p-6 sm:p-8 space-y-6">
              <div className="space-y-3">
                <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-[#F8FAFC] leading-tight">
                  Not just using technology. Exploring what&apos;s possible with it.
                </h2>
                <p className="text-sm sm:text-base text-[#94A3B8] leading-relaxed">
                  I&apos;m Samarth Nimangre (SAM CODES) — an AI-first builder, student and technology enthusiast passionate about transforming ambitious ideas into functional digital products.
                </p>
              </div>

              {/* 2x2 Trait Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {BUILDER_TRAITS.map((trait, idx) => {
                  const Icon = trait.icon;
                  return (
                    <TechReveal
                      key={trait.title}
                      delay={idx * 0.06}
                      className="h-full"
                    >
                      <div className="h-full p-4 rounded-xl bg-[#07090F]/80 border border-slate-400/15 hover:border-[#6EE7B7]/35 transition-colors space-y-2">
                        <div className="flex items-center gap-2.5">
                          <span className="w-8 h-8 rounded-lg bg-[#6EE7B7]/10 border border-[#6EE7B7]/25 flex items-center justify-center text-[#6EE7B7]">
                            <Icon size={15} />
                          </span>
                          <h3 className="text-sm font-semibold text-[#F8FAFC]">
                            {trait.title}
                          </h3>
                        </div>
                        <p className="text-xs text-[#94A3B8] leading-relaxed">
                          {trait.description}
                        </p>
                      </div>
                    </TechReveal>
                  );
                })}
              </div>

              {/* Hairline Divider + Philosophy */}
              <div className="pt-5 border-t border-slate-400/15 space-y-2">
                <div className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#94A3B8]">
                  My philosophy
                </div>
                <div className="text-base sm:text-lg font-semibold text-[#6EE7B7]">
                  Curiosity has no limits.
                </div>
                <p className="text-xs sm:text-sm text-[#94A3B8] leading-relaxed">
                  I don&apos;t need to know everything before I start building. I need the curiosity to learn, the judgment to validate and the determination to make things work.
                </p>
              </div>
            </SpotlightPanel>
          </TechReveal>
        </div>
      </div>
    </section>
  );
}
