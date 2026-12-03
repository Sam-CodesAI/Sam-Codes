"use client";

import React from "react";
import Link from "next/link";
import { ArrowUp, ArrowUpRight } from "lucide-react";
import { CONTACT_CONFIG } from "@/data/socials";

const FOOTER_SOCIALS = [
  { label: "GitHub", href: CONTACT_CONFIG.GITHUB_URL },
  { label: "Telegram", href: CONTACT_CONFIG.TELEGRAM_PERSONAL_URL },
  { label: "X", href: CONTACT_CONFIG.X_URL },
  { label: "Instagram", href: CONTACT_CONFIG.INSTAGRAM_URL },
  { label: "Freelancer", href: CONTACT_CONFIG.FREELANCER_URL },
  { label: "LinkedIn", href: CONTACT_CONFIG.LINKEDIN_URL },
];

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative z-10 border-t border-slate-400/15 bg-[#0E1320]/75 backdrop-blur-md px-4 sm:px-6 py-10 text-xs font-mono text-[#94A3B8]">
      <div className="max-w-6xl mx-auto flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
        {/* Identity */}
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-[#F8FAFC] font-bold">
            <span className="w-2 h-2 rounded-full bg-[#6EE7B7] shadow-[0_0_8px_#6EE7B7]" />
            <span>SAM CODES · Sam-CodesAI</span>
          </div>
          <p className="text-[11px] text-[#94A3B8]">
            Samarth Nimangre — Independent Developer &amp; AI Systems Builder.
          </p>
        </div>

        {/* Section Links */}
        <div className="flex flex-nowrap items-center gap-4 sm:gap-5 text-[11px] uppercase tracking-widest shrink-0 whitespace-nowrap">
          <Link href="/#about" className="hover:text-[#6EE7B7] transition-colors whitespace-nowrap">
            About
          </Link>
          <Link href="/#projects" className="hover:text-[#6EE7B7] transition-colors whitespace-nowrap">
            Projects
          </Link>
          <Link href="/#expertise" className="hover:text-[#6EE7B7] transition-colors whitespace-nowrap">
            Expertise
          </Link>
          <Link href="/#contact" className="text-[#6EE7B7] hover:underline whitespace-nowrap">
            Contact
          </Link>
        </div>

        {/* Social Links & Back to Top */}
        <div className="flex flex-wrap items-center gap-2">
          {FOOTER_SOCIALS.map((item) => (
            <a
              key={item.label}
              href={item.href}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-slate-400/15 bg-[#07090F] hover:border-[#6EE7B7]/45 hover:text-[#F8FAFC] transition-colors text-[11px]"
            >
              <span>{item.label}</span>
              <ArrowUpRight size={11} className="text-[#6EE7B7]" />
            </a>
          ))}

          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Back to top"
            className="h-8 px-3 rounded-lg border border-slate-400/20 bg-[#07090F] hover:border-[#6EE7B7]/55 hover:text-[#6EE7B7] inline-flex items-center gap-1 transition-colors cursor-pointer text-[11px] text-[#F8FAFC]"
          >
            <span>Back to Top</span>
            <ArrowUp size={12} />
          </button>
        </div>
      </div>

      <div className="max-w-6xl mx-auto mt-8 pt-6 border-t border-slate-400/15 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-[11px]">
        <span>© {new Date().getFullYear()} Samarth Nimangre · SAM CODES &amp; Sam-CodesAI</span>
        <span>Built with Next.js 16, React 19 &amp; TypeScript</span>
      </div>
    </footer>
  );
}
