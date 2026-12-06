"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import { AlertOctagon, RotateCcw, Home, Terminal, ShieldAlert } from "lucide-react";

export default function AdminErrorBoundary({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("[Admin Error Boundary Caught Exception]:", error);
  }, [error]);

  return (
    <div className="min-h-[70vh] flex items-center justify-center p-4 bg-[#07090F]">
      <div className="max-w-md w-full p-6 sm:p-8 rounded-xl bg-[#0E1320] border border-[#F43F5E]/30 shadow-2xl text-center">
        <div className="w-12 h-12 rounded-xl bg-[#F43F5E]/10 border border-[#F43F5E]/30 text-[#F43F5E] flex items-center justify-center mx-auto mb-5">
          <AlertOctagon size={24} />
        </div>

        <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full bg-[#F43F5E]/10 text-[#F43F5E] text-[10px] font-mono font-semibold uppercase tracking-wider mb-3 border border-[#F43F5E]/25">
          <ShieldAlert size={12} />
          <span>Execution Interrupted</span>
        </div>

        <h1 className="text-xl font-bold text-[#F8FAFC] tracking-tight mb-2">
          Console Fault Caught
        </h1>

        <p className="text-xs text-[#94A3B8] leading-relaxed mb-6">
          The Ops &amp; CRM Console caught a runtime error. Session state and credentials remain protected.
        </p>

        <div className="p-3.5 rounded-xl bg-[#07090F] border border-slate-400/[0.14] text-left mb-6 space-y-1 text-[11px] overflow-x-auto">
          <div className="text-[#94A3B8] font-mono flex items-center gap-1.5">
            <Terminal size={12} />
            <span>Fault Message:</span>
          </div>
          <p className="text-[#F43F5E] font-mono break-all font-medium">
            {error.message || "An unspecified application error occurred."}
          </p>
          {error.digest && (
            <p className="text-[10px] text-[#94A3B8] font-mono pt-1 border-t border-slate-400/[0.14]">
              Digest: {error.digest}
            </p>
          )}
        </div>

        <div className="flex flex-col sm:flex-row items-center gap-2.5">
          <button
            type="button"
            onClick={() => reset()}
            className="w-full py-2.5 px-4 rounded-xl bg-[#6EE7B7] hover:bg-[#34D399] text-[#07090F] font-mono font-semibold text-xs flex items-center justify-center gap-2 cursor-pointer transition-all min-h-[44px]"
          >
            <RotateCcw size={14} />
            <span>Reset &amp; Retry</span>
          </button>

          <Link
            href="/admin"
            className="w-full py-2.5 px-4 rounded-xl bg-[#07090F] hover:bg-white/[0.05] border border-slate-400/[0.14] text-[#F8FAFC] font-mono text-xs flex items-center justify-center gap-2 transition-all min-h-[44px]"
          >
            <Home size={14} />
            <span>Overview</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
