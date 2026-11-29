import React from "react";

export function SutraDBSchematic({ className = "" }: { className?: string }) {
  return (
    <div
      className={`w-full rounded-lg border border-[var(--border)] bg-[var(--canvas)] p-3 overflow-hidden ${className}`}
    >
      <div className="flex items-center justify-between text-[10px] font-mono text-[var(--text-muted)] mb-2">
        <span>ARCH // NATIVECOLLECTION CORE</span>
        <span className="tabular-nums text-[var(--accent)] font-semibold">v5.5.0</span>
      </div>
      <svg
        viewBox="0 0 640 156"
        role="img"
        aria-label="SutraDB v5.5.0 architecture schematic: PyO3 ABI3 and gRPC/HTTP server feeding NativeCollection Rust core, RoaringBitmap filter, HNSW SIMD + SQ8/BQ/PQ + BM25 WAND, and SWB1 Binary WAL"
        className="w-full h-auto"
      >
        {/* Client / Bindings */}
        <rect x="8" y="16" width="136" height="52" rx="4" fill="var(--surface)" stroke="var(--border-strong)" strokeWidth="1" />
        <text x="18" y="37" fill="var(--text-primary)" fontSize="11" fontFamily="monospace" fontWeight="700">PyO3 ABI3</text>
        <text x="18" y="54" fill="var(--text-muted)" fontSize="9.5" fontFamily="monospace">Python Bindings</text>

        <rect x="8" y="84" width="136" height="52" rx="4" fill="var(--surface)" stroke="var(--border-strong)" strokeWidth="1" />
        <text x="18" y="105" fill="var(--text-primary)" fontSize="11" fontFamily="monospace" fontWeight="700">sutradb-server</text>
        <text x="18" y="122" fill="var(--text-muted)" fontSize="9.5" fontFamily="monospace">gRPC + HTTP · RBAC</text>

        {/* Connector arrows to Core */}
        <line x1="144" y1="42" x2="180" y2="68" stroke="var(--accent)" strokeWidth="1.5" />
        <line x1="144" y1="110" x2="180" y2="86" stroke="var(--accent)" strokeWidth="1.5" />

        {/* Unified Rust Core */}
        <rect x="180" y="16" width="276" height="120" rx="4" fill="var(--surface)" stroke="var(--accent)" strokeWidth="1.25" />
        <text x="192" y="35" fill="var(--accent)" fontSize="10" fontFamily="monospace" fontWeight="700">RUST :: NativeCollection</text>

        {/* Internal Engines */}
        <rect x="192" y="45" width="122" height="36" rx="3" fill="var(--canvas)" stroke="var(--border)" strokeWidth="1" />
        <text x="200" y="61" fill="var(--text-primary)" fontSize="9.5" fontFamily="monospace" fontWeight="600">HNSW + SIMD</text>
        <text x="200" y="74" fill="var(--text-muted)" fontSize="8.5" fontFamily="monospace">AVX-512 / AVX2 / NEON</text>

        <rect x="322" y="45" width="122" height="36" rx="3" fill="var(--canvas)" stroke="var(--border)" strokeWidth="1" />
        <text x="330" y="61" fill="var(--text-primary)" fontSize="9.5" fontFamily="monospace" fontWeight="600">RoaringBitmap</text>
        <text x="330" y="74" fill="var(--text-muted)" fontSize="8.5" fontFamily="monospace">Pre-Filter Bitmask</text>

        <rect x="192" y="88" width="122" height="36" rx="3" fill="var(--canvas)" stroke="var(--border)" strokeWidth="1" />
        <text x="200" y="104" fill="var(--text-primary)" fontSize="9.5" fontFamily="monospace" fontWeight="600">BM25 + WAND</text>
        <text x="200" y="117" fill="var(--text-muted)" fontSize="8.5" fontFamily="monospace">Lock-Free Lexical</text>

        <rect x="322" y="88" width="122" height="36" rx="3" fill="var(--canvas)" stroke="var(--border)" strokeWidth="1" />
        <text x="330" y="104" fill="var(--text-primary)" fontSize="9.5" fontFamily="monospace" fontWeight="600">SQ8 / BQ / PQ</text>
        <text x="330" y="117" fill="var(--text-muted)" fontSize="8.5" fontFamily="monospace">mmap Eviction</text>

        {/* Connector to Storage/Metrics */}
        <line x1="456" y1="54" x2="492" y2="42" stroke="var(--border-strong)" strokeWidth="1.5" />
        <line x1="456" y1="98" x2="492" y2="110" stroke="var(--border-strong)" strokeWidth="1.5" />

        {/* SWB1 WAL + Prometheus */}
        <rect x="492" y="16" width="140" height="52" rx="4" fill="var(--surface)" stroke="var(--border-strong)" strokeWidth="1" />
        <text x="502" y="37" fill="var(--text-primary)" fontSize="10.5" fontFamily="monospace" fontWeight="700">SWB1 Binary WAL</text>
        <text x="502" y="54" fill="var(--status-dot)" fontSize="9" fontFamily="monospace">3× SIGKILL Verified</text>

        <rect x="492" y="84" width="140" height="52" rx="4" fill="var(--surface)" stroke="var(--border-strong)" strokeWidth="1" />
        <text x="502" y="105" fill="var(--text-primary)" fontSize="10.5" fontFamily="monospace" fontWeight="700">Prometheus</text>
        <text x="502" y="122" fill="var(--text-muted)" fontSize="9" fontFamily="monospace">4,913.9 QPS · 100% R@10</text>
      </svg>
    </div>
  );
}

export function TeleFlowSchematic({ className = "" }: { className?: string }) {
  return (
    <div
      className={`w-full rounded-lg border border-[var(--border)] bg-[var(--canvas)] p-3 overflow-hidden ${className}`}
    >
      <div className="flex items-center justify-between text-[10px] font-mono text-[var(--text-muted)] mb-2">
        <span>ARCH // ASYNC EDGE INTAKE PIPELINE</span>
        <span className="text-[var(--status-dot)] font-semibold">GUARDRAILED</span>
      </div>
      <svg
        viewBox="0 0 640 156"
        role="img"
        aria-label="TeleFlow architecture schematic: Telegram webhook ingress, secret and rate guard, deterministic FSM with grounded knowledge, Postgres CRM sink, and operator alert"
        className="w-full h-auto"
      >
        {/* Stage 1: Telegram Ingress */}
        <rect x="8" y="36" width="132" height="84" rx="4" fill="var(--surface)" stroke="var(--border-strong)" strokeWidth="1" />
        <text x="18" y="58" fill="var(--text-primary)" fontSize="10.5" fontFamily="monospace" fontWeight="700">Telegram API</text>
        <text x="18" y="76" fill="var(--text-muted)" fontSize="9" fontFamily="monospace">Secret Header Gate</text>
        <text x="18" y="92" fill="var(--text-muted)" fontSize="9" fontFamily="monospace">Sliding Rate Limit</text>
        <text x="18" y="108" fill="var(--status-dot)" fontSize="8.5" fontFamily="monospace">Async Edge Ingress</text>

        <line x1="140" y1="78" x2="174" y2="78" stroke="var(--accent)" strokeWidth="1.5" />

        {/* Stage 2: Deterministic FSM + Guardrails */}
        <rect x="174" y="20" width="276" height="116" rx="4" fill="var(--surface)" stroke="var(--accent)" strokeWidth="1.25" />
        <text x="186" y="40" fill="var(--accent)" fontSize="10" fontFamily="monospace" fontWeight="700">DETERMINISTIC QUALIFIER FSM</text>

        <rect x="186" y="50" width="120" height="72" rx="3" fill="var(--canvas)" stroke="var(--border)" strokeWidth="1" />
        <text x="194" y="68" fill="var(--text-primary)" fontSize="9.5" fontFamily="monospace" fontWeight="600">Grounded KB</text>
        <text x="194" y="84" fill="var(--text-muted)" fontSize="8.5" fontFamily="monospace">Zero Fabricated</text>
        <text x="194" y="98" fill="var(--text-muted)" fontSize="8.5" fontFamily="monospace">Pricing or Scope</text>

        <rect x="318" y="50" width="120" height="72" rx="3" fill="var(--canvas)" stroke="var(--border)" strokeWidth="1" />
        <text x="326" y="68" fill="var(--text-primary)" fontSize="9.5" fontFamily="monospace" fontWeight="600">Lead Extractor</text>
        <text x="326" y="84" fill="var(--text-muted)" fontSize="8.5" fontFamily="monospace">Scope · Contact</text>
        <text x="326" y="98" fill="var(--text-muted)" fontSize="8.5" fontFamily="monospace">Timeline Schema</text>

        <line x1="450" y1="56" x2="486" y2="42" stroke="var(--border-strong)" strokeWidth="1.5" />
        <line x1="450" y1="100" x2="486" y2="112" stroke="var(--border-strong)" strokeWidth="1.5" />

        {/* Stage 3: Sinks */}
        <rect x="486" y="16" width="146" height="52" rx="4" fill="var(--surface)" stroke="var(--border-strong)" strokeWidth="1" />
        <text x="496" y="37" fill="var(--text-primary)" fontSize="10.5" fontFamily="monospace" fontWeight="700">Postgres CRM</text>
        <text x="496" y="54" fill="var(--text-muted)" fontSize="9" fontFamily="monospace">Supabase Inquiries</text>

        <rect x="486" y="84" width="146" height="52" rx="4" fill="var(--surface)" stroke="var(--border-strong)" strokeWidth="1" />
        <text x="496" y="105" fill="var(--text-primary)" fontSize="10.5" fontFamily="monospace" fontWeight="700">Operator Push</text>
        <text x="496" y="122" fill="var(--status-dot)" fontSize="9" fontFamily="monospace">Real-Time Brief Alert</text>
      </svg>
    </div>
  );
}
