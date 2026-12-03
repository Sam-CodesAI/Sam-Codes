"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion, useScroll, useSpring } from "motion/react";
import { Search, Menu, X, ArrowUpRight } from "lucide-react";
import { useAskSam } from "@/components/AskSamContext";

const NAV_LINKS = [
  { label: "Systems", href: "/#systems" },
  { label: "About", href: "/#about" },
  { label: "Services", href: "/#services" },
];

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { openAssistant } = useAskSam();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 32,
    restDelta: 0.001,
  });

  return (
    <header className="sticky top-0 z-40 w-full bg-[#05070B]/80 backdrop-blur-xl border-b border-[#38BDF8]/16">
      <nav
        aria-label="Main Navigation"
        className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4"
      >
        {/* Left: Brand Wordmark */}
        <Link
          href="/"
          className="flex items-center gap-2.5 group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00E5FF] rounded-sm"
        >
          <span className="relative flex h-2 w-2 shrink-0" aria-hidden="true">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#00E5FF] opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-[#00E5FF] shadow-[0_0_8px_#00E5FF]" />
          </span>
          <span className="font-mono font-bold tracking-wider text-sm sm:text-base text-[#F8FAFC] group-hover:text-[#00E5FF] transition-colors">
            SAM CODES
          </span>
          <span className="hidden sm:inline-block text-[11px] font-mono text-[#94A3B8] border-l border-[#38BDF8]/20 pl-2.5">
            Sam-CodesAI
          </span>
        </Link>

        {/* Center: Navigation Links */}
        <div className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-xs font-mono uppercase tracking-widest text-[#94A3B8] hover:text-[#00E5FF] transition-colors py-1 focus:outline-none focus-visible:text-[#00E5FF]"
            >
              {link.label}
            </Link>
          ))}
        </div>

        {/* Right: Ask Sam Cmd+K HUD Pill + Chamfered CTA */}
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={openAssistant}
            aria-label="Open Ask Sam command palette"
            className="h-9 px-3 rounded-full border border-[#38BDF8]/25 bg-[#0B101B]/90 hover:border-[#00E5FF]/60 hover:shadow-[0_0_14px_rgba(0,229,255,0.18)] text-xs font-mono text-[#F8FAFC] flex items-center gap-2 transition-all cursor-pointer"
          >
            <Search size={13} className="text-[#00E5FF]" />
            <span>Ask Sam</span>
            <kbd className="hidden sm:inline-block px-1.5 py-0.5 text-[10px] rounded bg-[#05070B] border border-[#38BDF8]/20 text-[#94A3B8]">
              ⌘K
            </kbd>
          </button>

          <Link
            href="/contact"
            className="hidden sm:inline-flex items-center gap-1.5 h-9 px-4 clip-chamfer bg-[#00E5FF] hover:bg-[#38BDF8] text-[#05070B] text-xs font-mono font-bold transition-colors cursor-pointer"
          >
            <span>Start a Brief</span>
            <ArrowUpRight size={13} />
          </Link>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            aria-expanded={mobileMenuOpen}
            className="md:hidden h-9 w-9 rounded-md border border-[#38BDF8]/25 bg-[#0B101B] text-[#F8FAFC] flex items-center justify-center cursor-pointer"
          >
            {mobileMenuOpen ? <X size={16} /> : <Menu size={16} />}
          </button>
        </div>
      </nav>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-[#38BDF8]/16 bg-[#05070B]/95 backdrop-blur-xl px-4 py-4 space-y-3 animate-fade-in">
          <div className="flex flex-col divide-y divide-[#38BDF8]/15">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="py-3 text-xs font-mono uppercase tracking-widest text-[#F8FAFC] hover:text-[#00E5FF] transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </div>

          <Link
            href="/contact"
            onClick={() => setMobileMenuOpen(false)}
            className="w-full h-10 clip-chamfer bg-[#00E5FF] hover:bg-[#38BDF8] text-[#05070B] text-xs font-mono font-bold flex items-center justify-center gap-1.5 transition-colors"
          >
            <span>Start a Brief</span>
            <ArrowUpRight size={14} />
          </Link>
        </div>
      )}

      {/* Razor-thin Electric Cyan Scroll Progress Bar */}
      <motion.div
        aria-hidden="true"
        style={{ scaleX }}
        className="h-[2px] w-full origin-left bg-gradient-to-r from-[#00E5FF] via-[#38BDF8] to-[#7C3AED] shadow-[0_0_10px_#00E5FF]"
      />
    </header>
  );
}
