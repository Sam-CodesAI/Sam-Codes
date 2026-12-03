"use client";

import React from "react";

export function SutraDBSchematic() {
  return (
    <div className="w-full rounded-xl bg-[#07090F]/95 border border-slate-400/15 p-3.5 overflow-hidden">
      <div className="flex items-center justify-between text-[10px] font-mono text-[#94A3B8] mb-2">
        <span className="uppercase tracking-wider">ARCHITECTURE · NATIVE RUST CORE</span>
        <span className="px-2 py-0.5 rounded bg-[#F59E0B]/15 border border-[#F59E0B]/35 text-[#F59E0B] font-semibold tabular-nums">
          v5.6.1 · 262× FASTER
        </span>
      </div>

      <svg
        viewBox="0 0 600 132"
        className="w-full h-auto"
        role="img"
        aria-label="SutraDB v5.6.1 architecture pipeline across Rust, PyO3, napi-rs, SIMD mmap, HNSW plus RoaringBitmap plus BM25 ColBERT, SWB1 WAL, and sutradb-server"
      >
        <defs>
          <linearGradient id="sutradbFlow" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#6EE7B7" />
            <stop offset="100%" stopColor="#38BDF8" />
          </linearGradient>
        </defs>

        <line x1="112" y1="54" x2="144" y2="54" stroke="#1E293B" strokeWidth="2" />
        <line x1="252" y1="54" x2="284" y2="54" stroke="#1E293B" strokeWidth="2" />
        <line x1="406" y1="54" x2="438" y2="54" stroke="#1E293B" strokeWidth="2" />

        <line x1="112" y1="54" x2="144" y2="54" stroke="url(#sutradbFlow)" strokeWidth="2" className="svg-data-flow" />
        <line x1="252" y1="54" x2="284" y2="54" stroke="url(#sutradbFlow)" strokeWidth="2" className="svg-data-flow" />
        <line x1="406" y1="54" x2="438" y2="54" stroke="url(#sutradbFlow)" strokeWidth="2" className="svg-data-flow" />

        <rect x="8" y="24" width="104" height="60" rx="6" fill="#0E1320" stroke="#6EE7B7" strokeOpacity="0.4" />
        <text x="60" y="45" textAnchor="middle" fill="#6EE7B7" fontSize="9.5" fontFamily="monospace" fontWeight="700">
          TRIFECTA API
        </text>
        <text x="60" y="61" textAnchor="middle" fill="#F8FAFC" fontSize="8.5" fontFamily="monospace">
          Rust · PyO3
        </text>
        <text x="60" y="74" textAnchor="middle" fill="#94A3B8" fontSize="8" fontFamily="monospace">
          napi-rs (npm)
        </text>

        <rect x="144" y="24" width="108" height="60" rx="6" fill="#0E1320" stroke="#38BDF8" strokeOpacity="0.35" />
        <text x="198" y="45" textAnchor="middle" fill="#38BDF8" fontSize="9.5" fontFamily="monospace" fontWeight="700">
          SIMD + MMAP
        </text>
        <text x="198" y="61" textAnchor="middle" fill="#F8FAFC" fontSize="8.5" fontFamily="monospace">
          AVX-512 / NEON
        </text>
        <text x="198" y="74" textAnchor="middle" fill="#94A3B8" fontSize="8" fontFamily="monospace">
          SQ8 / BQ / PQ
        </text>

        <rect x="284" y="24" width="122" height="60" rx="6" fill="#0E1320" stroke="#6EE7B7" strokeOpacity="0.45" />
        <text x="345" y="45" textAnchor="middle" fill="#6EE7B7" fontSize="9.5" fontFamily="monospace" fontWeight="700">
          HYBRID INDEX
        </text>
        <text x="345" y="61" textAnchor="middle" fill="#F8FAFC" fontSize="8.5" fontFamily="monospace">
          HNSW + Bitmask
        </text>
        <text x="345" y="74" textAnchor="middle" fill="#94A3B8" fontSize="8" fontFamily="monospace">
          BM25 + ColBERT
        </text>

        <rect x="438" y="24" width="154" height="60" rx="6" fill="#0E1320" stroke="#38BDF8" strokeOpacity="0.45" />
        <text x="515" y="45" textAnchor="middle" fill="#38BDF8" fontSize="9.5" fontFamily="monospace" fontWeight="700">
          SERVER &amp; WAL
        </text>
        <text x="515" y="61" textAnchor="middle" fill="#F8FAFC" fontSize="8.5" fontFamily="monospace">
          SWB1 + SUTRAIDX v2
        </text>
        <text x="515" y="74" textAnchor="middle" fill="#94A3B8" fontSize="8" fontFamily="monospace">
          gRPC · HTTP · /ui
        </text>

        <circle cx="16" cy="112" r="3" fill="#6EE7B7" />
        <text x="26" y="115" fill="#94A3B8" fontSize="9" fontFamily="monospace">
          0.183 ms Filtered P50 (vs 48.018 ms ChromaDB)
        </text>
        <text x="488" y="115" fill="#6EE7B7" fontSize="9" fontFamily="monospace">
          349/349 Tests
        </text>
      </svg>
    </div>
  );
}

export function TeleFlowSchematic() {
  return (
    <div className="w-full rounded-xl bg-[#07090F]/95 border border-slate-400/15 p-3.5 overflow-hidden">
      <div className="flex items-center justify-between text-[10px] font-mono text-[#94A3B8] mb-2">
        <span className="uppercase tracking-wider">ARCHITECTURE · DETERMINISTIC FSM</span>
        <span className="text-[#6EE7B7] font-semibold tabular-nums">~240 ms · 37/37 TESTS</span>
      </div>

      <svg
        viewBox="0 0 600 132"
        className="w-full h-auto"
        role="img"
        aria-label="TeleFlow architecture pipeline from Telegram fast ACK webhook through 4-phase FSM, Gemini 2.5 plus SutraDB RAG, Supabase RLS plus HMAC-SHA256 webhooks, and Cal.com scheduling"
      >
        <defs>
          <linearGradient id="teleflowGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#38BDF8" />
            <stop offset="100%" stopColor="#6EE7B7" />
          </linearGradient>
        </defs>

        <line x1="112" y1="54" x2="146" y2="54" stroke="#1E293B" strokeWidth="2" />
        <line x1="258" y1="54" x2="292" y2="54" stroke="#1E293B" strokeWidth="2" />
        <line x1="418" y1="54" x2="452" y2="54" stroke="#1E293B" strokeWidth="2" />

        <line x1="112" y1="54" x2="146" y2="54" stroke="url(#teleflowGrad)" strokeWidth="2" className="svg-data-flow" />
        <line x1="258" y1="54" x2="292" y2="54" stroke="url(#teleflowGrad)" strokeWidth="2" className="svg-data-flow" />
        <line x1="418" y1="54" x2="452" y2="54" stroke="url(#teleflowGrad)" strokeWidth="2" className="svg-data-flow" />

        <rect x="8" y="24" width="104" height="60" rx="6" fill="#0E1320" stroke="#38BDF8" strokeOpacity="0.4" />
        <text x="60" y="45" textAnchor="middle" fill="#38BDF8" fontSize="9.5" fontFamily="monospace" fontWeight="700">
          FAST ACK GATE
        </text>
        <text x="60" y="61" textAnchor="middle" fill="#F8FAFC" fontSize="8.5" fontFamily="monospace">
          Telegram Hook
        </text>
        <text x="60" y="74" textAnchor="middle" fill="#94A3B8" fontSize="8" fontFamily="monospace">
          &lt; 20ms Callback
        </text>

        <rect x="146" y="24" width="112" height="60" rx="6" fill="#0E1320" stroke="#6EE7B7" strokeOpacity="0.4" />
        <text x="202" y="45" textAnchor="middle" fill="#6EE7B7" fontSize="9.5" fontFamily="monospace" fontWeight="700">
          4-PHASE FSM
        </text>
        <text x="202" y="61" textAnchor="middle" fill="#F8FAFC" fontSize="8.5" fontFamily="monospace">
          Discovery Flow
        </text>
        <text x="202" y="74" textAnchor="middle" fill="#94A3B8" fontSize="8" fontFamily="monospace">
          Node 22 + TS 5.6
        </text>

        <rect x="292" y="24" width="126" height="60" rx="6" fill="#0E1320" stroke="#38BDF8" strokeOpacity="0.4" />
        <text x="355" y="45" textAnchor="middle" fill="#38BDF8" fontSize="9.5" fontFamily="monospace" fontWeight="700">
          GEMINI + RAG
        </text>
        <text x="355" y="61" textAnchor="middle" fill="#F8FAFC" fontSize="8.5" fontFamily="monospace">
          Gemini 2.5 Flash
        </text>
        <text x="355" y="74" textAnchor="middle" fill="#94A3B8" fontSize="8" fontFamily="monospace">
          SutraDB Fallback
        </text>

        <rect x="452" y="24" width="140" height="60" rx="6" fill="#0E1320" stroke="#6EE7B7" strokeOpacity="0.45" />
        <text x="522" y="45" textAnchor="middle" fill="#6EE7B7" fontSize="9.5" fontFamily="monospace" fontWeight="700">
          CRM + BOOKING
        </text>
        <text x="522" y="61" textAnchor="middle" fill="#F8FAFC" fontSize="8.5" fontFamily="monospace">
          HMAC-SHA256
        </text>
        <text x="522" y="74" textAnchor="middle" fill="#94A3B8" fontSize="8" fontFamily="monospace">
          RLS + Cal.com
        </text>

        <circle cx="16" cy="112" r="3" fill="#6EE7B7" />
        <text x="26" y="115" fill="#94A3B8" fontSize="9" fontFamily="monospace">
          X-Teleflow-Signature CRM webhooks + instant operator alert
        </text>
        <text x="488" y="115" fill="#38BDF8" fontSize="9" fontFamily="monospace">
          &lt; 95MB Docker
        </text>
      </svg>
    </div>
  );
}

export function CommandCenterSchematic() {
  return (
    <div className="w-full rounded-xl bg-[#07090F]/95 border border-slate-400/15 p-3.5 overflow-hidden">
      <div className="flex items-center justify-between text-[10px] font-mono text-[#94A3B8] mb-2">
        <span className="uppercase tracking-wider">ARCHITECTURE · FULL-STACK CLIENT OS</span>
        <span className="text-[#6EE7B7] font-semibold tabular-nums">17 TABLES · ZERO-TRUST RLS</span>
      </div>

      <svg
        viewBox="0 0 600 132"
        className="w-full h-auto"
        role="img"
        aria-label="SAM CODES Command Center architecture flowing through edge CSRF proxy, rate-limited intake API, 17-table Supabase RLS store with SHA-256 backups, Cal.com API v2 booking, and 2-tier Ask Sam RAG"
      >
        <defs>
          <linearGradient id="cmdFlow" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#6EE7B7" />
            <stop offset="100%" stopColor="#38BDF8" />
          </linearGradient>
        </defs>

        <line x1="112" y1="54" x2="146" y2="54" stroke="#1E293B" strokeWidth="2" />
        <line x1="258" y1="54" x2="292" y2="54" stroke="#1E293B" strokeWidth="2" />
        <line x1="418" y1="54" x2="452" y2="54" stroke="#1E293B" strokeWidth="2" />

        <line x1="112" y1="54" x2="146" y2="54" stroke="url(#cmdFlow)" strokeWidth="2" className="svg-data-flow" />
        <line x1="258" y1="54" x2="292" y2="54" stroke="url(#cmdFlow)" strokeWidth="2" className="svg-data-flow" />
        <line x1="418" y1="54" x2="452" y2="54" stroke="url(#cmdFlow)" strokeWidth="2" className="svg-data-flow" />

        <rect x="8" y="24" width="104" height="60" rx="6" fill="#0E1320" stroke="#6EE7B7" strokeOpacity="0.45" />
        <text x="60" y="45" textAnchor="middle" fill="#6EE7B7" fontSize="9.5" fontFamily="monospace" fontWeight="700">
          EDGE PROXY
        </text>
        <text x="60" y="61" textAnchor="middle" fill="#F8FAFC" fontSize="8.5" fontFamily="monospace">
          src/proxy.ts
        </text>
        <text x="60" y="74" textAnchor="middle" fill="#94A3B8" fontSize="8" fontFamily="monospace">
          Auth + CSRF Guard
        </text>

        <rect x="146" y="24" width="112" height="60" rx="6" fill="#0E1320" stroke="#38BDF8" strokeOpacity="0.4" />
        <text x="202" y="45" textAnchor="middle" fill="#38BDF8" fontSize="9.5" fontFamily="monospace" fontWeight="700">
          17-TABLE DB
        </text>
        <text x="202" y="61" textAnchor="middle" fill="#F8FAFC" fontSize="8.5" fontFamily="monospace">
          Supabase + RLS
        </text>
        <text x="202" y="74" textAnchor="middle" fill="#94A3B8" fontSize="8" fontFamily="monospace">
          SHA-256 Backups
        </text>

        <rect x="292" y="24" width="126" height="60" rx="6" fill="#0E1320" stroke="#6EE7B7" strokeOpacity="0.4" />
        <text x="355" y="45" textAnchor="middle" fill="#6EE7B7" fontSize="9.5" fontFamily="monospace" fontWeight="700">
          BOT &amp; CALENDAR
        </text>
        <text x="355" y="61" textAnchor="middle" fill="#F8FAFC" fontSize="8.5" fontFamily="monospace">
          Cal.com API v2
        </text>
        <text x="355" y="74" textAnchor="middle" fill="#94A3B8" fontSize="8" fontFamily="monospace">
          Telegram + Resend
        </text>

        <rect x="452" y="24" width="140" height="60" rx="6" fill="#0E1320" stroke="#38BDF8" strokeOpacity="0.45" />
        <text x="522" y="45" textAnchor="middle" fill="#38BDF8" fontSize="9.5" fontFamily="monospace" fontWeight="700">
          2-TIER ASK SAM
        </text>
        <text x="522" y="61" textAnchor="middle" fill="#F8FAFC" fontSize="8.5" fontFamily="monospace">
          SutraClient RAG
        </text>
        <text x="522" y="74" textAnchor="middle" fill="#94A3B8" fontSize="8" fontFamily="monospace">
          Grounded Fallback
        </text>

        <circle cx="16" cy="112" r="3" fill="#6EE7B7" />
        <text x="26" y="115" fill="#94A3B8" fontSize="9" fontFamily="monospace">
          Next.js 16 + React 19 · 17 admin views · 24 API routes
        </text>
        <text x="488" y="115" fill="#6EE7B7" fontSize="9" fontFamily="monospace">
          Rate-Limited
        </text>
      </svg>
    </div>
  );
}

export function ProjectSchematic({ slug }: { slug: string }) {
  switch (slug) {
    case "sutradb":
      return <SutraDBSchematic />;
    case "teleflow":
      return <TeleFlowSchematic />;
    default:
      return <CommandCenterSchematic />;
  }
}

/**
 * Rich layered dark-glass UI / architecture preview visual rendered in the top half of Project Cards
 */
export function ProjectPreviewFrame({ slug }: { slug: string }) {
  if (slug === "sutradb") {
    return (
      <div className="relative h-52 sm:h-56 w-full overflow-hidden rounded-t-2xl bg-[#07090F] border-b border-slate-400/15 p-4 flex flex-col justify-between select-none">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-12 right-0 w-48 h-48 rounded-full bg-[#38BDF8]/12 blur-2xl"
        />

        {/* Mock Workbench Top Bar */}
        <div className="relative z-10 flex items-center justify-between gap-2 pb-2.5 border-b border-slate-400/15">
          <div className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-[#6EE7B7]" />
            <span className="text-[11px] font-mono text-[#F8FAFC] font-semibold">
              sutradb-server · /ui
            </span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="px-2 py-0.5 rounded-full bg-[#F59E0B]/15 border border-[#F59E0B]/40 text-[10px] font-mono font-bold text-[#F59E0B] tabular-nums">
              v5.6.1
            </span>
            <span className="px-2 py-0.5 rounded-full bg-[#F59E0B]/15 border border-[#F59E0B]/40 text-[10px] font-mono font-bold text-[#F59E0B] tabular-nums">
              262×
            </span>
          </div>
        </div>

        {/* Benchmark Visual Bars vs ChromaDB */}
        <div className="relative z-10 space-y-2.5 my-auto py-1">
          <div className="flex items-center justify-between text-[11px] font-mono">
            <span className="text-[#94A3B8]">1%-Filtered P50 (100K × 768d)</span>
            <span className="text-[#6EE7B7] font-bold tabular-nums">0.183 ms</span>
          </div>

          <div className="space-y-1.5">
            <div className="flex items-center gap-2 text-[10px] font-mono">
              <span className="w-20 text-[#F8FAFC] shrink-0">SutraDB</span>
              <div className="flex-1 h-2 rounded-full bg-[#0E1320] overflow-hidden border border-slate-400/10">
                <div className="h-full w-[4%] min-w-[10px] rounded-full bg-gradient-to-r from-[#6EE7B7] to-[#38BDF8]" />
              </div>
              <span className="text-[#6EE7B7] tabular-nums w-14 text-right">0.183ms</span>
            </div>
            <div className="flex items-center gap-2 text-[10px] font-mono">
              <span className="w-20 text-[#94A3B8] shrink-0">ChromaDB</span>
              <div className="flex-1 h-2 rounded-full bg-[#0E1320] overflow-hidden border border-slate-400/10">
                <div className="h-full w-full rounded-full bg-slate-500/45" />
              </div>
              <span className="text-[#94A3B8] tabular-nums w-14 text-right">48.02ms</span>
            </div>
          </div>
        </div>

        {/* Trifecta Ecosystem Strip */}
        <div className="relative z-10 flex flex-wrap items-center justify-between gap-2 pt-2.5 border-t border-slate-400/15 text-[10px] font-mono text-[#94A3B8]">
          <span>Rust · PyPI · npm</span>
          <span className="text-[#38BDF8] tabular-nums">349/349 tests · 0 Clippy</span>
        </div>
      </div>
    );
  }

  if (slug === "teleflow") {
    return (
      <div className="relative h-52 sm:h-56 w-full overflow-hidden rounded-t-2xl bg-[#07090F] border-b border-slate-400/15 p-4 flex flex-col justify-between select-none">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-12 right-0 w-48 h-48 rounded-full bg-[#6EE7B7]/10 blur-2xl"
        />

        <div className="relative z-10 flex items-center justify-between gap-2 pb-2.5 border-b border-slate-400/15">
          <div className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-[#6EE7B7]" />
            <span className="text-[11px] font-mono text-[#F8FAFC] font-semibold">
              teleflow-agent · fsm
            </span>
          </div>
          <span className="px-2 py-0.5 rounded-full bg-[#6EE7B7]/10 border border-[#6EE7B7]/30 text-[10px] font-mono text-[#6EE7B7] tabular-nums">
            v2.0.0 · ~240ms
          </span>
        </div>

        {/* 4-Phase FSM Nodes */}
        <div className="relative z-10 grid grid-cols-2 gap-2 my-auto">
          {[
            { phase: "INITIAL", sub: "<20ms ACK" },
            { phase: "DISCOVERY", sub: "Gemini + RAG" },
            { phase: "QUALIFICATION", sub: "Supabase RLS" },
            { phase: "CONFIRMED", sub: "HMAC + Cal.com" },
          ].map((item, idx) => (
            <div
              key={item.phase}
              className="px-2.5 py-2 rounded-lg bg-[#0E1320]/90 border border-slate-400/15 flex flex-col gap-0.5"
            >
              <span className="text-[10px] font-mono font-bold text-[#6EE7B7]">
                0{idx + 1} · {item.phase}
              </span>
              <span className="text-[10px] font-mono text-[#94A3B8]">{item.sub}</span>
            </div>
          ))}
        </div>

        <div className="relative z-10 flex items-center justify-between pt-2.5 border-t border-slate-400/15 text-[10px] font-mono text-[#94A3B8]">
          <span>X-Teleflow-Signature</span>
          <span className="text-[#38BDF8] tabular-nums">&lt; 95MB Docker · 37/37 tests</span>
        </div>
      </div>
    );
  }

  return (
    <div className="relative h-52 sm:h-56 w-full overflow-hidden rounded-t-2xl bg-[#07090F] border-b border-slate-400/15 p-4 flex flex-col justify-between select-none">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-12 right-0 w-48 h-48 rounded-full bg-[#38BDF8]/12 blur-2xl"
      />

      <div className="relative z-10 flex items-center justify-between gap-2 pb-2.5 border-b border-slate-400/15">
        <div className="flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-[#6EE7B7]" />
          <span className="text-[11px] font-mono text-[#F8FAFC] font-semibold">
            sam-codes · command-os
          </span>
        </div>
        <span className="px-2 py-0.5 rounded-full bg-[#38BDF8]/10 border border-[#38BDF8]/30 text-[10px] font-mono text-[#38BDF8]">
          Next.js 16
        </span>
      </div>

      <div className="relative z-10 grid grid-cols-2 gap-2 my-auto">
        <div className="p-2.5 rounded-lg bg-[#0E1320]/90 border border-slate-400/15">
          <div className="text-[10px] font-mono text-[#94A3B8]">SUPABASE SCHEMA</div>
          <div className="text-sm font-mono font-bold text-[#6EE7B7] tabular-nums mt-0.5">
            17 Tables + RLS
          </div>
        </div>
        <div className="p-2.5 rounded-lg bg-[#0E1320]/90 border border-slate-400/15">
          <div className="text-[10px] font-mono text-[#94A3B8]">EDGE SECURITY</div>
          <div className="text-sm font-mono font-bold text-[#38BDF8] mt-0.5">
            Proxy + CSRF
          </div>
        </div>
        <div className="p-2.5 rounded-lg bg-[#0E1320]/90 border border-slate-400/15">
          <div className="text-[10px] font-mono text-[#94A3B8]">SCHEDULING</div>
          <div className="text-xs font-mono font-semibold text-[#F8FAFC] mt-0.5">
            Cal.com API v2
          </div>
        </div>
        <div className="p-2.5 rounded-lg bg-[#0E1320]/90 border border-slate-400/15">
          <div className="text-[10px] font-mono text-[#94A3B8]">ASSISTANT</div>
          <div className="text-xs font-mono font-semibold text-[#F8FAFC] mt-0.5">
            2-Tier SutraRAG
          </div>
        </div>
      </div>

      <div className="relative z-10 flex items-center justify-between pt-2.5 border-t border-slate-400/15 text-[10px] font-mono text-[#94A3B8]">
        <span>SHA-256 JSON Backups</span>
        <span className="text-[#6EE7B7]">17 Admin Views · 24 APIs</span>
      </div>
    </div>
  );
}
