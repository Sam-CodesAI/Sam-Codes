"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import { AlertTriangle, RotateCcw, Home, Send } from "lucide-react";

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
      <div className="max-w-md w-full p-8 hud-panel rounded-lg text-center space-y-5">
        <div className="w-11 h-11 rounded border border-[#38BDF8]/25 bg-[#05070B] text-[#00E5FF] flex items-center justify-center mx-auto">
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
            href="https://t.me/Samarth1306"
            target="_blank"
            rel="noreferrer"
            className="w-full h-10 px-4 clip-chamfer bg-[#00E5FF] hover:bg-[#38BDF8] text-[#05070B] font-mono text-xs font-bold flex items-center justify-center gap-2 transition-colors"
          >
            <Send size={14} />
            <span>Telegram (@Samarth1306)</span>
          </a>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => reset()}
              className="flex-1 h-10 px-4 rounded border border-[#38BDF8]/25 bg-[#05070B] text-[#F8FAFC] font-mono text-xs font-semibold flex items-center justify-center gap-2 transition-colors cursor-pointer"
            >
              <RotateCcw size={14} />
              <span>Retry</span>
            </button>

            <Link
              href="/"
              className="flex-1 h-10 px-4 rounded border border-[#38BDF8]/25 bg-[#05070B] text-[#F8FAFC] font-mono text-xs font-semibold flex items-center justify-center gap-2 transition-colors"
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
