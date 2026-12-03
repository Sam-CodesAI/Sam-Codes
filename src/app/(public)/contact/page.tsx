import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import ContactSection from "@/components/ContactSection";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Send a project brief, draft an email, or book a 15-minute call with Samarth Nimangre (SAM CODES & Sam-CodesAI).",
};

export default function ContactPortalPage() {
  return (
    <div className="py-8 sm:py-12 px-4 sm:px-6 text-[#F8FAFC]">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Link
            href="/"
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl border border-slate-400/20 bg-[#0E1320] hover:border-[#6EE7B7]/50 text-xs font-mono text-[#F8FAFC] transition-colors"
          >
            <ArrowLeft size={14} className="text-[#6EE7B7]" />
            <span>Back to Portfolio</span>
          </Link>

          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-[#6EE7B7]/30 bg-[#6EE7B7]/10 text-[11px] font-mono text-[#6EE7B7]">
            <span className="w-1.5 h-1.5 rounded-full bg-[#6EE7B7]" />
            <span>Sam-CodesAI · Direct Intake</span>
          </span>
        </div>
      </div>

      <ContactSection standalone />
    </div>
  );
}
