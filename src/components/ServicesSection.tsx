import React from "react";
import Link from "next/link";
import { servicesData, ServiceOffering } from "@/data/services";
import { ArrowUpRight, Check } from "lucide-react";

export default function ServicesSection({
  services = servicesData,
}: {
  services?: ServiceOffering[];
}) {
  return (
    <section
      id="services"
      aria-label="Sam-CodesAI Services"
      className="scroll-mt-20 bg-[var(--canvas)]"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-16 sm:py-24 space-y-10">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-[var(--border)]">
          <div className="space-y-2">
            <div className="text-xs font-mono uppercase tracking-widest text-[var(--accent)] font-semibold">
              SAM-CODESAI // OFFERINGS
            </div>
            <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-[var(--text-primary)]">
              Engineering Services
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Link
              href="/contact"
              className="h-10 px-4 rounded-md bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-white text-xs font-mono font-semibold inline-flex items-center gap-1.5 swiss-transition"
            >
              <span>Start a Brief</span>
              <ArrowUpRight size={13} />
            </Link>
            <a
              href="https://www.freelancer.com/u/samcodesai"
              target="_blank"
              rel="noreferrer"
              className="h-10 px-4 rounded-md border border-[var(--border-strong)] bg-[var(--surface)] hover:border-[var(--text-primary)] text-[var(--text-primary)] text-xs font-mono font-semibold inline-flex items-center gap-1.5 swiss-transition"
            >
              <span>Hire on Freelancer</span>
              <ArrowUpRight size={13} />
            </a>
          </div>
        </div>

        {/* 3 Crisp Aligned Outcome Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
          {services.slice(0, 3).map((service, idx) => {
            const indexLabel = service.indexNumber || `0${idx + 1}`;
            const turnaround = service.pricing?.turnaround || "Scoped";

            return (
              <div
                key={service.id}
                className="flex flex-col justify-between rounded-lg border border-[var(--border)] hover:border-[var(--border-strong)] bg-[var(--surface)] p-6 swiss-transition"
              >
                <div className="space-y-5">
                  <div className="flex items-center justify-between gap-2 pb-4 border-b border-[var(--border)] font-mono text-xs">
                    <span className="font-bold text-[var(--accent)] tabular-nums">
                      {indexLabel} // TRACK
                    </span>
                    <span className="px-2 py-0.5 rounded bg-[var(--canvas)] border border-[var(--border)] text-[var(--text-primary)] font-semibold tabular-nums">
                      {turnaround}
                    </span>
                  </div>

                  <div className="space-y-2">
                    <h3 className="text-lg font-bold text-[var(--text-primary)] leading-snug">
                      {service.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[var(--text-muted)] leading-relaxed">
                      {service.tagline}
                    </p>
                  </div>

                  <ul className="space-y-2.5 pt-2">
                    {service.deliverables.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-xs text-[var(--text-primary)] leading-relaxed"
                      >
                        <Check
                          size={14}
                          className="text-[var(--accent)] shrink-0 mt-0.5"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 pt-4 border-t border-[var(--border)] flex items-center justify-between gap-2">
                  <Link
                    href="/contact"
                    className="text-xs font-mono font-semibold text-[var(--accent)] hover:underline inline-flex items-center gap-1"
                  >
                    <span>Start a Brief</span>
                    <ArrowUpRight size={13} />
                  </Link>
                  <a
                    href="https://www.freelancer.com/u/samcodesai"
                    target="_blank"
                    rel="noreferrer"
                    className="text-xs font-mono text-[var(--text-muted)] hover:text-[var(--text-primary)] inline-flex items-center gap-1 swiss-transition"
                  >
                    <span>Hire on Freelancer</span>
                    <ArrowUpRight size={12} />
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
