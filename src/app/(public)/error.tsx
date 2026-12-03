"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import { AlertTriangle, RotateCcw, Home } from "lucide-react";

export default function PublicErrorBoundary({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("[Public Error Boundary]:", error);
  }, [error]);

  return (
    <div className="min-h-[70vh] flex items-center justify-center px-4 py-16 text-[#F8FAFC]">
      <div className="max-w-md w-full p-8 glass-panel rounded-2xl text-center space-y-5">
        <div className="w-11 h-11 rounded-xl border border-[#6EE7B7]/30 bg-[#07090F] text-[#6EE7B7] flex items-center justify-center mx-auto">
          <AlertTriangle size={20} />
        </div>

        <div className="space-y-2">
          <h1 className="text-xl font-bold">Something went wrong</h1>
          <p className="text-xs sm:text-sm text-[#94A3B8] leading-relaxed">
            An unexpected rendering error occurred on this page. Retry loading the view or return home.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-center gap-3 pt-2">
          <button
            type="button"
            onClick={() => reset()}
            className="w-full sm:flex-1 h-10 px-4 rounded-xl bg-[#6EE7B7] hover:bg-[#5cd8a7] text-[#07090F] font-mono text-xs font-bold flex items-center justify-center gap-2 transition-colors cursor-pointer"
          >
            <RotateCcw size={14} />
            <span>Try Again</span>
          </button>

          <Link
            href="/"
            className="w-full sm:flex-1 h-10 px-4 rounded-xl border border-slate-400/20 bg-[#07090F] text-[#F8FAFC] font-mono text-xs font-semibold flex items-center justify-center gap-2 transition-colors"
          >
            <Home size={14} />
            <span>Return Home</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
