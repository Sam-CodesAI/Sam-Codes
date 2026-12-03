"use client";

import React from "react";
import Link from "next/link";
import { ArrowUp, ArrowUpRight } from "lucide-react";

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative z-10 border-t border-[#38BDF8]/16 bg-[#0B101B]/80 backdrop-blur-md px-4 sm:px-6 py-10 text-xs font-mono text-[#94A3B8]">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        {/* Identity */}
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-[#F8FAFC] font-bold">
            <span className="w-2 h-2 rounded-full bg-[#00E5FF] shadow-[0_0_8px_#00E5FF]" />
            <span>SAM CODES // サム・コーズ</span>
          </div>
          <p className="text-[11px] text-[#94A3B8]">
            Samarth Nimangre — Personal engineering identity powering Sam-CodesAI.
          </p>
        </div>

        {/* Navigation */}
        <div className="flex flex-wrap items-center gap-5 text-[11px] uppercase tracking-widest">
          <Link href="/#systems" className="hover:text-[#00E5FF] transition-colors">
            Systems
          </Link>
          <Link href="/#about" className="hover:text-[#00E5FF] transition-colors">
            About
          </Link>
          <Link href="/#services" className="hover:text-[#00E5FF] transition-colors">
            Services
          </Link>
          <Link href="/contact" className="text-[#00E5FF] hover:underline">
            Start a Brief
          </Link>
        </div>

        {/* External Profiles & Back to Top */}
        <div className="flex items-center gap-2.5">
          <a
            href="https://github.com/Sam-CodesAI"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded border border-[#38BDF8]/20 bg-[#05070B] hover:border-[#00E5FF]/50 hover:text-[#F8FAFC] transition-colors"
          >
            <span>GitHub</span>
            <ArrowUpRight size={12} className="text-[#00E5FF]" />
          </a>

          <a
            href="https://www.freelancer.com/u/samcodesai"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded border border-[#38BDF8]/20 bg-[#05070B] hover:border-[#00E5FF]/50 hover:text-[#F8FAFC] transition-colors"
          >
            <span>Freelancer</span>
            <ArrowUpRight size={12} className="text-[#00E5FF]" />
          </a>

          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Scroll to top of page"
            className="h-8 w-8 rounded border border-[#38BDF8]/20 bg-[#05070B] hover:border-[#00E5FF]/50 hover:text-[#00E5FF] flex items-center justify-center transition-colors cursor-pointer"
          >
            <ArrowUp size={14} />
          </button>
        </div>
      </div>

      <div className="max-w-6xl mx-auto mt-8 pt-6 border-t border-[#38BDF8]/12 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-[11px]">
        <span>© {new Date().getFullYear()} Samarth Nimangre · SAM CODES &amp; Sam-CodesAI</span>
        <span>NEO-TOKYO HUD // Next.js App Router + TypeScript</span>
      </div>
    </footer>
  );
}
