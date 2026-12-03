"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import { AlertTriangle, RotateCcw, Home, Send } from "lucide-react";
import { CONTACT_CONFIG } from "@/data/socials";

export default function ContactErrorBoundary({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("[Contact Error Boundary]:", error);
  }, [error]);

  return (
    <div className="min-h-[70vh] flex items-center justify-center px-4 py-16 text-[#F8FAFC]">
      <div className="max-w-md w-full p-8 glass-panel rounded-2xl text-center space-y-5">
        <div className="w-11 h-11 rounded-xl border border-[#6EE7B7]/30 bg-[#07090F] text-[#6EE7B7] flex items-center justify-center mx-auto">
          <AlertTriangle size={20} />
        </div>

        <div className="space-y-2">
          <h1 className="text-xl font-bold">Contact Form Interrupted</h1>
          <p className="text-xs sm:text-sm text-[#94A3B8] leading-relaxed">
            The contact view encountered an unexpected error. Retry or message Samarth directly on Telegram.
          </p>
        </div>

        <div className="flex flex-col gap-3 pt-2">
          <a
            href={CONTACT_CONFIG.TELEGRAM_PERSONAL_URL}
            target="_blank"
            rel="noreferrer"
            className="w-full h-10 px-4 rounded-xl bg-[#6EE7B7] hover:bg-[#5cd8a7] text-[#07090F] font-mono text-xs font-bold flex items-center justify-center gap-2 transition-colors"
          >
            <Send size={14} />
            <span>Telegram ({CONTACT_CONFIG.TELEGRAM_PERSONAL_HANDLE})</span>
          </a>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => reset()}
              className="flex-1 h-10 px-4 rounded-xl border border-slate-400/20 bg-[#07090F] text-[#F8FAFC] font-mono text-xs font-semibold flex items-center justify-center gap-2 transition-colors cursor-pointer"
            >
              <RotateCcw size={14} />
              <span>Retry</span>
            </button>

            <Link
              href="/"
              className="flex-1 h-10 px-4 rounded-xl border border-slate-400/20 bg-[#07090F] text-[#F8FAFC] font-mono text-xs font-semibold flex items-center justify-center gap-2 transition-colors"
            >
              <Home size={14} />
              <span>Home</span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
