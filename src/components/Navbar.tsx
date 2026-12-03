"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion, useScroll, useSpring } from "motion/react";
import { Search, Menu, X } from "lucide-react";
import { useAskSam } from "@/components/AskSamContext";

const NAV_LINKS = [
  { label: "About", href: "/#about" },
  { label: "Projects", href: "/#projects" },
  { label: "Expertise", href: "/#expertise" },
  { label: "Contact", href: "/#contact" },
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
    <header className="sticky top-0 z-40 w-full bg-[#07090F]/82 backdrop-blur-xl border-b border-slate-400/15">
      <nav
        aria-label="Main Navigation"
        className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4"
      >
        {/* Left: Brand Wordmark */}
        <Link
          href="/"
          className="flex items-center gap-2.5 group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#6EE7B7] rounded-md"
        >
          <span className="relative flex h-2 w-2 shrink-0" aria-hidden="true">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#6EE7B7] opacity-70" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-[#6EE7B7] shadow-[0_0_8px_#6EE7B7]" />
          </span>
          <span className="font-mono font-bold tracking-wider text-sm sm:text-base text-[#F8FAFC] group-hover:text-[#6EE7B7] transition-colors">
            SAM CODES
          </span>
        </Link>

        {/* Center: Navigation Links */}
        <div className="hidden md:flex items-center gap-7">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-xs font-mono uppercase tracking-widest text-[#94A3B8] hover:text-[#6EE7B7] transition-colors py-1 focus:outline-none focus-visible:text-[#6EE7B7]"
            >
              {link.label}
            </Link>
          ))}
        </div>

        {/* Right: Ask Sam Cmd+K Pill + Mobile Drawer Button */}
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={openAssistant}
            aria-label="Open Ask Sam assistant"
            className="h-9 px-3.5 rounded-full border border-slate-400/20 bg-[#0E1320]/90 hover:border-[#6EE7B7]/50 hover:shadow-[0_0_16px_rgba(110,231,183,0.16)] text-xs font-mono text-[#F8FAFC] flex items-center gap-2 transition-all cursor-pointer"
          >
            <Search size={13} className="text-[#6EE7B7]" />
            <span>Ask Sam</span>
            <kbd className="hidden sm:inline-block px-1.5 py-0.5 text-[10px] rounded bg-[#07090F] border border-slate-400/20 text-[#94A3B8]">
              ⌘K
            </kbd>
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            aria-expanded={mobileMenuOpen}
            className="md:hidden h-9 w-9 rounded-lg border border-slate-400/20 bg-[#0E1320] text-[#F8FAFC] flex items-center justify-center cursor-pointer"
          >
            {mobileMenuOpen ? <X size={16} /> : <Menu size={16} />}
          </button>
        </div>
      </nav>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-slate-400/15 bg-[#07090F]/95 backdrop-blur-xl px-4 py-4 space-y-2 animate-fade-in">
          <div className="flex flex-col divide-y divide-slate-400/15">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="py-3 text-xs font-mono uppercase tracking-widest text-[#F8FAFC] hover:text-[#6EE7B7] transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      )}

      {/* Razor-thin Ice Mint Scroll Progress Indicator */}
      <motion.div
        aria-hidden="true"
        style={{ scaleX }}
        className="h-[2px] w-full origin-left bg-gradient-to-r from-[#6EE7B7] via-[#38BDF8] to-[#6EE7B7] shadow-[0_0_10px_rgba(110,231,183,0.5)]"
      />
    </header>
  );
}
