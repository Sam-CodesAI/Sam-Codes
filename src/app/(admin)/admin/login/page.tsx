"use client";

import React, { Suspense, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Terminal, Lock, Mail, ArrowRight, Loader2, AlertCircle } from "lucide-react";

function sanitizeNextPath(rawNext: string | null): string {
  if (!rawNext) return "/admin";
  const trimmed = rawNext.trim();
  if (
    trimmed.startsWith("/admin") &&
    !trimmed.startsWith("//") &&
    !trimmed.includes("://") &&
    !trimmed.includes("\\")
  ) {
    return trimmed;
  }
  return "/admin";
}

function AdminLoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const nextPath = sanitizeNextPath(searchParams.get("next"));

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();

      if (!res.ok || !data.success) {
        setError(data.error || "Authentication failed. Check your credentials.");
      } else {
        router.push(nextPath);
        router.refresh();
      }
    } catch {
      setError("Network or server error. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-[#07090F] midnight-grid-bg relative overflow-hidden">
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-96 h-96 rounded-full aurora-mint pointer-events-none" />
      <div className="absolute bottom-1/4 left-1/3 w-80 h-80 rounded-full aurora-cyan pointer-events-none" />

      <div className="w-full max-w-md relative z-10">
        <div className="p-6 sm:p-8 rounded-xl bg-[#0E1320] border border-slate-400/[0.14] shadow-2xl">
          <div className="flex flex-col items-center text-center mb-8">
            <div className="w-12 h-12 rounded-xl bg-[#6EE7B7]/10 border border-[#6EE7B7]/30 text-[#6EE7B7] flex items-center justify-center mb-4">
              <Terminal size={20} />
            </div>
            <h1 className="text-lg font-bold font-mono tracking-tight text-[#F8FAFC] mb-1">
              SAM CODES · COMMAND CENTER
            </h1>
            <p className="text-xs text-[#94A3B8] font-mono">
              Ops &amp; CRM Console · Private Access
            </p>
          </div>

          {error && (
            <div className="mb-6 p-3.5 rounded-xl bg-[#F43F5E]/10 border border-[#F43F5E]/30 text-[#F8FAFC] text-xs font-mono flex items-center gap-2.5">
              <AlertCircle size={16} className="text-[#F43F5E] shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-[11px] font-mono text-[#94A3B8] uppercase tracking-wider mb-1.5">
                Admin Email
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-[#94A3B8]">
                  <Mail size={15} />
                </div>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  autoComplete="email"
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[#07090F] border border-slate-400/[0.14] focus:border-[#6EE7B7] focus:ring-2 focus:ring-[#6EE7B7]/20 text-xs font-mono text-[#F8FAFC] placeholder:text-slate-600 focus:outline-none transition-all min-h-[44px]"
                  placeholder="operator@domain.com"
                />
              </div>
            </div>

            <div>
              <label className="block text-[11px] font-mono text-[#94A3B8] uppercase tracking-wider mb-1.5">
                Password or Master Key
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-[#94A3B8]">
                  <Lock size={15} />
                </div>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  autoComplete="current-password"
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[#07090F] border border-slate-400/[0.14] focus:border-[#6EE7B7] focus:ring-2 focus:ring-[#6EE7B7]/20 text-xs font-mono text-[#F8FAFC] placeholder:text-slate-600 focus:outline-none transition-all min-h-[44px]"
                  placeholder="••••••••••••"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full mt-2 py-3 px-4 rounded-xl bg-[#6EE7B7] hover:bg-[#34D399] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6EE7B7]/40 text-[#07090F] font-mono font-bold text-xs flex items-center justify-center gap-2 transition-all cursor-pointer min-h-[44px] disabled:opacity-60"
            >
              {loading ? (
                <Loader2 size={16} className="animate-spin text-[#07090F]" />
              ) : (
                <>
                  <span>Authenticate Session</span>
                  <ArrowRight size={15} />
                </>
              )}
            </button>
          </form>

          <div className="mt-7 pt-5 border-t border-slate-400/[0.14] text-center text-[10px] font-mono text-[#94A3B8]">
            Protected with HMAC-SHA256 sessions and strict Origin validation.
          </div>
        </div>
      </div>
    </div>
  );
}

export default function AdminLoginPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center bg-[#07090F] text-xs font-mono text-[#94A3B8]">
          Loading authentication gate...
        </div>
      }
    >
      <AdminLoginForm />
    </Suspense>
  );
}
