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
    <div className="min-h-[70vh] flex items-center justify-center px-4 py-16 bg-[var(--canvas)] text-[var(--text-primary)]">
      <div className="max-w-md w-full p-8 rounded-lg bg-[var(--surface)] border border-[var(--border)] text-center space-y-5">
        <div className="w-11 h-11 rounded-md border border-[var(--border)] bg-[var(--canvas)] text-[var(--accent)] flex items-center justify-center mx-auto">
          <AlertTriangle size={20} />
        </div>

        <div className="space-y-2">
          <h1 className="text-xl font-bold">Something went wrong</h1>
          <p className="text-xs sm:text-sm text-[var(--text-muted)] leading-relaxed">
            An unexpected rendering error occurred on this page. Retry loading the view or return home.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-center gap-3 pt-2">
          <button
            type="button"
            onClick={() => reset()}
            className="w-full sm:flex-1 h-10 px-4 rounded-md bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-white font-mono text-xs font-semibold flex items-center justify-center gap-2 swiss-transition cursor-pointer"
          >
            <RotateCcw size={14} />
            <span>Try Again</span>
          </button>

          <Link
            href="/"
            className="w-full sm:flex-1 h-10 px-4 rounded-md border border-[var(--border-strong)] bg-[var(--canvas)] text-[var(--text-primary)] font-mono text-xs font-semibold flex items-center justify-center gap-2 swiss-transition"
          >
            <Home size={14} />
            <span>Return Home</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
