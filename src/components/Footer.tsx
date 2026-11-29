"use client";

import React from "react";
import Link from "next/link";
import { ArrowUp, ArrowUpRight } from "lucide-react";

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="border-t border-[var(--border)] bg-[var(--surface)] px-4 sm:px-6 py-10 text-xs font-mono text-[var(--text-muted)]">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        {/* Identity */}
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-[var(--text-primary)] font-bold">
            <span className="w-2 h-2 rounded-full bg-[var(--accent)]" />
            <span>SAM CODES</span>
            <span className="text-[var(--text-muted)] font-normal">/</span>
            <span className="font-medium">Samarth Nimangre</span>
          </div>
          <p className="text-[11px] text-[var(--text-muted)]">
            Personal engineering practice powering Sam-CodesAI.
          </p>
        </div>

        {/* Navigation & Channels */}
        <div className="flex flex-wrap items-center gap-5 text-[11px] uppercase tracking-wider">
          <Link href="/#systems" className="hover:text-[var(--text-primary)] swiss-transition">
            Systems
          </Link>
          <Link href="/#about" className="hover:text-[var(--text-primary)] swiss-transition">
            About
          </Link>
          <Link href="/#services" className="hover:text-[var(--text-primary)] swiss-transition">
            Services
          </Link>
          <Link href="/contact" className="text-[var(--accent)] hover:underline">
            Start a Brief
          </Link>
        </div>

        {/* External Profiles & Back to Top */}
        <div className="flex items-center gap-3">
          <a
            href="https://github.com/Sam-CodesAI"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-md border border-[var(--border)] bg-[var(--canvas)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)] swiss-transition"
          >
            <span>GitHub</span>
            <ArrowUpRight size={12} />
          </a>

          <a
            href="https://www.freelancer.com/u/samcodesai"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-md border border-[var(--border)] bg-[var(--canvas)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)] swiss-transition"
          >
            <span>Freelancer</span>
            <ArrowUpRight size={12} />
          </a>

          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Scroll to top of page"
            className="h-8 w-8 rounded-md border border-[var(--border)] bg-[var(--canvas)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)] flex items-center justify-center swiss-transition cursor-pointer"
          >
            <ArrowUp size={14} />
          </button>
        </div>
      </div>

      <div className="max-w-6xl mx-auto mt-8 pt-6 border-t border-[var(--border)] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-[11px]">
        <span>© {new Date().getFullYear()} Samarth Nimangre · SAM CODES &amp; Sam-CodesAI</span>
        <span>Built with Next.js App Router, TypeScript &amp; Tailwind CSS</span>
      </div>
    </footer>
  );
}
