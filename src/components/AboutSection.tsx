import React from "react";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";

export default function AboutSection() {
  return (
    <section
      id="about"
      aria-label="About Samarth Nimangre"
      className="scroll-mt-20 border-b border-[var(--border)] bg-[var(--surface)]"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-16 sm:py-24">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Portrait Column (Cleanly framed, zero text overlaid on portrait) */}
          <div className="md:col-span-4 space-y-3">
            <div className="relative aspect-[4/5] w-full max-w-[320px] rounded-lg overflow-hidden border border-[var(--border)] bg-[var(--canvas)]">
              <Image
                src="/images/samarth-founder.webp"
                alt="Samarth Nimangre — Systems & AI Engineer"
                fill
                sizes="(max-width: 768px) 320px, 340px"
                className="object-cover object-top"
              />
            </div>
            <div className="text-xs font-mono text-[var(--text-muted)] space-y-0.5">
              <div className="text-[var(--text-primary)] font-semibold">Samarth Nimangre</div>
              <div>Karnataka, India · SAM CODES</div>
            </div>
          </div>

          {/* Left-Aligned Narrative Column */}
          <div className="md:col-span-8 space-y-6">
            <div className="space-y-2 pb-4 border-b border-[var(--border)]">
              <div className="text-xs font-mono uppercase tracking-widest text-[var(--accent)] font-semibold">
                THE BUILDER // FIRST PRINCIPLES
              </div>
              <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-[var(--text-primary)]">
                Built from the storage layer up.
              </h2>
            </div>

            <div className="space-y-5 text-base sm:text-lg text-[var(--text-muted)] leading-relaxed">
              <p>
                I engineer software from first principles—focusing on how SIMD distance kernels, memory-mapped storage, binary write-ahead logs, and deterministic finite-state machines behave under real load rather than stacking fragile wrappers.
              </p>
              <p>
                <strong className="font-semibold text-[var(--text-primary)]">SAM CODES</strong> is my personal engineering identity where I build and benchmark open infrastructure like <strong className="font-semibold text-[var(--text-primary)]">SutraDB</strong>.{" "}
                <strong className="font-semibold text-[var(--text-primary)]">Sam-CodesAI</strong> is the AI lab and agency arm through which teams hire me directly to ship sub-millisecond search systems, autonomous intake pipelines like <strong className="font-semibold text-[var(--text-primary)]">TeleFlow</strong>, and production Next.js applications.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href="https://github.com/Sam-CodesAI"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-md border border-[var(--border)] bg-[var(--canvas)] hover:border-[var(--border-strong)] text-xs font-mono font-semibold text-[var(--text-primary)] swiss-transition"
              >
                <span>github.com/Sam-CodesAI</span>
                <ArrowUpRight size={13} />
              </a>
              <a
                href="https://www.freelancer.com/u/samcodesai"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-md border border-[var(--border)] bg-[var(--canvas)] hover:border-[var(--border-strong)] text-xs font-mono font-semibold text-[var(--text-primary)] swiss-transition"
              >
                <span>freelancer.com/u/samcodesai</span>
                <ArrowUpRight size={13} />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
