import React from "react";
import Link from "next/link";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";

const BENCHMARKS = [
  { label: "Filtered P50", value: "0.187 ms", note: "4,913.9 QPS · 100K×768d" },
  { label: "Unfiltered P50", value: "0.417 ms", note: "2,291.2 QPS · 100K×768d" },
  { label: "Recall@10", value: "100%", note: "HNSW + RoaringBitmap" },
  { label: "Verification", value: "332 / 332", note: "5/5 chaos · 3× SIGKILL WAL" },
];

export default function Hero() {
  return (
    <section
      id="hero"
      aria-label="Introduction"
      className="border-b border-[var(--border)] bg-[var(--canvas)]"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-14 sm:py-20 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 border border-[var(--border)] bg-[var(--surface)]">
          {/* Left Cell: Primary Positioning & CTAs */}
          <div className="lg:col-span-7 p-6 sm:p-10 lg:p-12 flex flex-col justify-between gap-8 lg:border-r border-b lg:border-b-0 border-[var(--border)]">
            <div className="space-y-6">
              {/* Status Pill */}
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-[var(--border)] bg-[var(--canvas)] text-xs font-mono text-[var(--text-primary)]">
                <span
                  aria-hidden="true"
                  className="w-2 h-2 rounded-full bg-[var(--status-dot)] shrink-0"
                />
                <span>Available for Builds — Sam-CodesAI</span>
              </div>

              {/* Static Bold Headline (Immediate opacity: 1) */}
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[var(--text-primary)] leading-[1.1]">
                Samarth Nimangre — Systems &amp; AI Engineer.
              </h1>

              {/* Concise 2-Line Subheadline */}
              <p className="text-base sm:text-lg text-[var(--text-muted)] leading-relaxed max-w-2xl">
                Building sub-millisecond search infrastructure and autonomous intake pipelines under{" "}
                <strong className="font-semibold text-[var(--text-primary)]">SAM CODES</strong> &amp;{" "}
                <strong className="font-semibold text-[var(--text-primary)]">Sam-CodesAI</strong>.
              </p>
            </div>

            {/* 2 Primary CTAs */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-2">
              <a
                href="#systems"
                className="h-11 px-6 rounded-md bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-white text-xs sm:text-sm font-mono font-semibold inline-flex items-center justify-center gap-2 swiss-transition"
              >
                <span>Explore Systems</span>
                <ArrowDownRight size={15} />
              </a>

              <Link
                href="/contact"
                className="h-11 px-6 rounded-md border border-[var(--border-strong)] bg-[var(--canvas)] hover:border-[var(--text-primary)] text-[var(--text-primary)] text-xs sm:text-sm font-mono font-semibold inline-flex items-center justify-center gap-2 swiss-transition"
              >
                <span>Start a Brief</span>
                <ArrowUpRight size={15} className="text-[var(--accent)]" />
              </Link>
            </div>
          </div>

          {/* Right Cell: Compact Live Spec Benchmark Card */}
          <div className="lg:col-span-5 p-6 sm:p-8 lg:p-10 bg-[var(--canvas)]/60 flex flex-col justify-between gap-6">
            <div className="flex items-center justify-between gap-2 pb-4 border-b border-[var(--border)]">
              <span className="text-xs font-mono font-bold tracking-wider text-[var(--text-primary)]">
                SUTRADB v5.5.0 // LIVE SPEC
              </span>
              <span className="inline-flex items-center gap-1.5 text-[11px] font-mono text-[var(--text-muted)]">
                <span className="w-1.5 h-1.5 rounded-full bg-[var(--status-dot)]" />
                <span>100K × 768d</span>
              </span>
            </div>

            <div className="grid grid-cols-2 gap-px bg-[var(--border)] border border-[var(--border)]">
              {BENCHMARKS.map((item) => (
                <div key={item.label} className="bg-[var(--surface)] p-4 space-y-1">
                  <div className="text-[11px] font-mono uppercase tracking-wider text-[var(--text-muted)]">
                    {item.label}
                  </div>
                  <div className="text-xl sm:text-2xl font-mono font-bold text-[var(--text-primary)] tabular-nums">
                    {item.value}
                  </div>
                  <div className="text-[11px] font-mono text-[var(--text-muted)] leading-snug">
                    {item.note}
                  </div>
                </div>
              ))}
            </div>

            <div className="flex items-center justify-between text-[11px] font-mono text-[var(--text-muted)] pt-2 border-t border-[var(--border)]">
              <span>Rust NativeCollection + PyO3 ABI3</span>
              <Link
                href="/projects/sutradb"
                className="text-[var(--accent)] hover:underline inline-flex items-center gap-1 font-semibold"
              >
                <span>Read Case Study</span>
                <ArrowUpRight size={12} />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
