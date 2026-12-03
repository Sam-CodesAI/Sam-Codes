export interface ProjectEvidenceMetric {
  label: string;
  value: string;
  type?: "performance" | "time-saved" | "workflow-steps" | "tests" | "measurements";
  evidenceNotes?: string;
}

export interface ArchitectureNode {
  title: string;
  role: string;
  detail: string;
}

export interface ProjectLiveDestination {
  label: string;
  detail: string;
  href: string;
  external?: boolean;
}

export interface Project {
  title: string;
  slug: string;
  indexNumber?: string;
  version?: string;
  cartridgeCode?: string;
  highlightBadge?: string;
  punchyOutcome?: string;
  shortDescription: string;
  fullDescription: string;
  category: "AI Application" | "Agentic Workflow" | "Automation" | "Web System" | "Prototype";
  technologies: string[];
  tools: string[];
  image: string;
  gallery?: string[];
  liveUrl?: string;
  githubUrl?: string;
  liveDestinations?: ProjectLiveDestination[];
  status: "In Development" | "Shipped" | "Experimental";
  featured: boolean;
  date: string;
  problem: string;
  approach: string;
  architecture?: string[];
  architecturePipeline?: ArchitectureNode[];
  result: string;
  lessons: string;
  metrics?: ProjectEvidenceMetric[];
}

export interface LabExperiment {
  id: string;
  title: string;
  state: "SYSTEM IN DEVELOPMENT" | "AUTOMATION EXPERIMENT" | "AGENT WORKFLOW" | "WEB EXPERIENCE" | "BUILD LOG";
  category: "AI Application" | "Agentic Workflow" | "Automation" | "Web System" | "Prototype";
  description: string;
  techStack: string[];
}

/**
 * Selected Flagship Systems (SutraDB v5.6.1, TeleFlow v2.0.0, SAM CODES Command Center v2.0.0)
 */
export const projectsData: Project[] = [
  {
    title: "SutraDB",
    slug: "sutradb",
    indexNumber: "01",
    version: "v5.6.1",
    cartridgeCode: "MIT OPEN SOURCE",
    highlightBadge: "262× FASTER FILTERED",
    punchyOutcome:
      "0.183 ms P50 filtered hybrid vector & lexical retrieval (262× faster than ChromaDB) across Rust, Python PyO3 ABI3, and Node.js napi-rs.",
    shortDescription:
      "Security-hardened trifecta hybrid vector engine built on a unified Rust NativeCollection core with PyO3 ABI3 (PyPI), napi-rs (npm), crates.io, SIMD kernels, and an embedded /ui Developer Workbench.",
    fullDescription:
      "SutraDB v5.6.1 is a security-hardened hybrid vector, sparse, and multi-vector search engine powered by a single native Rust core (NativeCollection). It ships natively across three ecosystems—Python via PyO3 ABI3 (sutradb-core==5.6.1 on PyPI), Node.js/TypeScript via napi-rs plus a zero-dependency Web fetch SutraClient (sutradb-core on npm), and Rust crates.io—alongside the sutra> CLI shell and standalone sutradb-server featuring Tonic gRPC, HTTP bridge, embedded Rust /ui & /dashboard Developer Workbench, constant-time RBAC, Prometheus telemetry, and CSP/Slowloris hardening.",
    category: "AI Application",
    technologies: [
      "Rust",
      "PyO3 ABI3",
      "napi-rs",
      "SIMD (AVX-512F / AVX2 / NEON)",
      "HNSW + RoaringBitmap",
      "BM25 + WAND + ColBERT",
    ],
    tools: ["MmapVectorStorage (SQ8/BQ/PQ)", "SWB1 WAL + SUTRAIDX v2", "Tonic gRPC + HTTP", "Embedded /ui Workbench"],
    image: "/opengraph-image",
    liveUrl: "https://pypi.org/project/sutradb-core/",
    githubUrl: "https://github.com/Sam-CodesAI/SutraDB",
    liveDestinations: [
      {
        label: "PyPI (sutradb-core)",
        detail: "v5.6.1 · PyO3 ABI3 wheel",
        href: "https://pypi.org/project/sutradb-core/",
        external: true,
      },
      {
        label: "npm (sutradb-core)",
        detail: "Native napi-rs + SutraClient",
        href: "https://www.npmjs.com/package/sutradb-core",
        external: true,
      },
      {
        label: "crates.io",
        detail: "Native Rust NativeCollection crate",
        href: "https://crates.io/crates/sutradb-core",
        external: true,
      },
      {
        label: "Full Case Study",
        detail: "Benchmarks & architecture deep-dive",
        href: "/projects/sutradb",
        external: false,
      },
    ],
    status: "Shipped",
    featured: true,
    date: "2026-11",
    problem:
      "Hybrid RAG workloads hit steep bottlenecks: pure-Python wrappers stall on GIL contention, external vector servers add network jitter, and post-filtering collapses both latency and recall on selective metadata queries.",
    approach:
      "Built a unified Rust NativeCollection engine using zero-copy MmapVectorStorage, SQ8/BQ/PQ quantization, runtime SIMD dispatch (AVX-512F, AVX2+FMA, ARM NEON), flat dense HNSW with RoaringBitmap pre-filtering, lock-free BM25 + WAND + ColBERT scoring, crash-safe SWB1 binary WAL + SUTRAIDX v2 sidecars, and standalone sutradb-server with Tonic gRPC, HTTP, constant-time RBAC, and an embedded /ui workbench.",
    architecture: [
      "Unified Rust Core (NativeCollection) + PyO3 ABI3 + napi-rs + crates.io",
      "Zero-Copy MmapVectorStorage with SQ8 / BQ / PQ Quantization",
      "Runtime SIMD Dispatch (AVX-512F, AVX2+FMA, ARM NEON)",
      "Flat Dense HNSW + RoaringBitmap Pre-Filter + BM25/WAND + ColBERT",
      "SWB1 Binary WAL + SUTRAIDX v2 Sidecar + sutra> CLI Shell",
      "sutradb-server (Tonic gRPC, HTTP, /ui Workbench, Constant-Time RBAC, CSP/Slowloris)",
    ],
    architecturePipeline: [
      {
        title: "Stage 01 · Polyglot Core",
        role: "Rust · PyO3 · napi-rs",
        detail: "Exposes NativeCollection identically to Rust, Python (PyPI), and Node.js/TS (npm) callers.",
      },
      {
        title: "Stage 02 · Mmap + SIMD",
        role: "Zero-Copy Vector Engine",
        detail: "Runs AVX-512F, AVX2+FMA, or ARM NEON kernels over SQ8/BQ/PQ quantized mmap segments.",
      },
      {
        title: "Stage 03 · Hybrid Index",
        role: "HNSW + BM25 + ColBERT",
        detail: "Pairs RoaringBitmap bitmask pre-filtering with dense HNSW, lock-free BM25 WAND, and late interaction.",
      },
      {
        title: "Stage 04 · WAL & Sidecar",
        role: "SWB1 + SUTRAIDX v2",
        detail: "Persists framed binary writes with crash-safe recovery and zero-copy SUTRAIDX v2 index snapshots.",
      },
      {
        title: "Stage 05 · Network Server",
        role: "gRPC · HTTP · /ui",
        detail: "Serves Tonic gRPC, HTTP bridge, embedded Rust /ui & /dashboard workbench, RBAC, and Prometheus.",
      },
    ],
    result:
      "Clean-sweep victory on identical 2-vCPU AVX2/FMA 100K × 768d hardware vs. chromadb==1.5.9: 0.183 ms vs. 48.018 ms filtered P50 (262× faster), 0.398 ms vs. 1.961 ms unfiltered P50 (4.9× faster), 96.6 ms vs. 511.7 ms cold start (5.3× faster), 41.71 s vs. 77.80 s build, 334.8 MiB vs. 383.8 MiB disk, and 349/349 passing tests with 0 Clippy warnings.",
    lessons:
      "Sharing one hardened NativeCollection core across PyO3 ABI3, napi-rs, and sutradb-server guarantees identical filtered recall, memory footprint, and RBAC guarantees in every runtime.",
    metrics: [
      {
        label: "Filtered P50",
        value: "0.183 ms",
        type: "performance",
        evidenceNotes: "1%-filtered 100K×768d · 262× faster vs. ChromaDB 1.5.9 (48.018 ms)",
      },
      {
        label: "Unfiltered P50",
        value: "0.398 ms",
        type: "performance",
        evidenceNotes: "100K×768d clean-sweep · 4.9× faster vs. ChromaDB (1.961 ms)",
      },
      {
        label: "Cold Start",
        value: "96.6 ms",
        type: "performance",
        evidenceNotes: "5.3× faster vs. ChromaDB (511.7 ms) · 41.71s build · 334.8 MiB disk",
      },
      {
        label: "Test Health",
        value: "349 / 349",
        type: "tests",
        evidenceNotes: "103 Rust + 240 Python + 6 Node.js passing · 0 Clippy warnings",
      },
    ],
  },
  {
    title: "TeleFlow",
    slug: "teleflow",
    indexNumber: "02",
    version: "v2.0.0",
    cartridgeCode: "AUTONOMOUS INTAKE",
    punchyOutcome:
      "~240 ms deterministic Telegram lead qualification agent with Gemini 2.5 Flash + SutraDB RAG, Supabase RLS, and Cal.com scheduling.",
    shortDescription:
      "Zero-bloat TypeScript 5.6 + Node 22 autonomous intake agent combining a 4-phase deterministic FSM, Gemini 2.5 Flash + SutraDB RAG with grounded fallback, HMAC-SHA256 webhooks, and live Cal.com booking.",
    fullDescription:
      "TeleFlow v2.0.0 is a lightweight, high-reliability autonomous conversational lead qualification and CRM router built on TypeScript 5.6 and Node 22 using only @supabase/supabase-js and native fetch. Incoming webhooks drive a 4-phase finite-state machine (INITIAL → DISCOVERY → QUALIFICATION → CONFIRMED) backed by Gemini 2.5 Flash + SutraDB hybrid RAG with strict deterministic fallback, persisting sessions and qualified leads to Supabase with Row-Level Security, emitting signed HMAC-SHA256 CRM webhooks (X-Teleflow-Signature), dispatching Telegram admin alerts, and bridging prospects directly to Cal.com booking.",
    category: "Agentic Workflow",
    technologies: [
      "TypeScript 5.6",
      "Node.js 22",
      "Gemini 2.5 Flash",
      "SutraDB RAG",
      "Supabase RLS",
      "HMAC-SHA256 Webhooks",
    ],
    tools: ["4-Phase FSM", "Cal.com Scheduling Bridge", "Multi-Stage Docker (<95MB)", "Telegram Bot API"],
    image: "/opengraph-image",
    liveUrl: "/projects/teleflow",
    githubUrl: "https://github.com/Sam-CodesAI/teleflow-agent",
    liveDestinations: [
      {
        label: "Full Case Study",
        detail: "FSM architecture & benchmarks",
        href: "/projects/teleflow",
        external: false,
      },
      {
        label: "Cal.com Booking Flow",
        detail: "cal.com/sam-codesai/15min",
        href: "https://cal.com/sam-codesai/15min",
        external: true,
      },
      {
        label: "Telegram (@Samarth1306)",
        detail: "Direct engineering & qualifier chat",
        href: "https://t.me/Samarth1306",
        external: true,
      },
    ],
    status: "Shipped",
    featured: true,
    date: "2026-10",
    problem:
      "Unconstrained AI chatbots hallucinate pricing and miss required lead fields, while heavy Node frameworks bloat cold starts and drop webhook acknowledgments under burst traffic.",
    approach:
      "Built on bare Node 22 + native fetch and a 4-phase deterministic FSM (INITIAL → DISCOVERY → QUALIFICATION → CONFIRMED). Enforces Gemini 2.5 Flash + SutraDB grounded retrieval with instant FSM fallback, signs CRM webhook deliveries via HMAC-SHA256 (X-Teleflow-Signature), and ships in a sub-95MB multi-stage Docker container.",
    architecture: [
      "Telegram Webhook Receiver (< 20ms Callback ACK)",
      "4-Phase Deterministic State Machine (INITIAL → DISCOVERY → QUALIFICATION → CONFIRMED)",
      "Gemini 2.5 Flash + SutraDB Hybrid RAG with Grounded FSM Fallback",
      "Supabase telegram_sessions + inquiries Persistence (RLS Enforced)",
      "Signed HMAC-SHA256 lead.qualified Webhook (X-Teleflow-Signature) + Operator Alert",
      "Cal.com Scheduling Handoff Bridge",
    ],
    architecturePipeline: [
      {
        title: "Stage 01 · Fast ACK",
        role: "< 20ms Webhook Gate",
        detail: "Verifies Telegram webhook secrets and returns immediate callback ACKs before turn work.",
      },
      {
        title: "Stage 02 · 4-Phase FSM",
        role: "Deterministic State Graph",
        detail: "Transitions INITIAL → DISCOVERY → QUALIFICATION → CONFIRMED cleanly across turns.",
      },
      {
        title: "Stage 03 · Grounded AI",
        role: "Gemini 2.5 + SutraDB",
        detail: "Pairs Gemini 2.5 Flash + SutraDB RAG with a deterministic FSM fallback so pricing never drifts.",
      },
      {
        title: "Stage 04 · Signed CRM",
        role: "HMAC-SHA256 + Supabase",
        detail: "Saves qualified rows under RLS and fires X-Teleflow-Signature lead.qualified webhooks.",
      },
      {
        title: "Stage 05 · Call Booking",
        role: "Alert + Cal.com Bridge",
        detail: "Pushes instant Telegram operator notifications and routes qualified leads to Cal.com.",
      },
    ],
    result:
      "Sustains ~240 ms turn latency, < 20 ms callback ACK, < 95 MB multi-stage Docker footprint (~38 MB runtime RSS), and 37/37 passing tests.",
    lessons:
      "Eliminating third-party HTTP/agent wrappers in favor of native fetch plus an explicit 4-phase FSM keeps memory under 40 MB and failure modes deterministic.",
    metrics: [
      {
        label: "Turn Latency",
        value: "~240 ms",
        type: "performance",
        evidenceNotes: "End-to-end turn execution with < 20ms callback ACK",
      },
      {
        label: "Docker / RSS",
        value: "< 95 MB",
        type: "measurements",
        evidenceNotes: "Multi-stage container image · ~38 MB RSS at runtime",
      },
      {
        label: "CRM Security",
        value: "HMAC-SHA256",
        type: "workflow-steps",
        evidenceNotes: "X-Teleflow-Signature webhooks + Supabase RLS tables",
      },
      {
        label: "Test Health",
        value: "37 / 37",
        type: "tests",
        evidenceNotes: "Verified across FSM phases, webhooks, and Cal.com routing",
      },
    ],
  },
  {
    title: "SAM CODES Command Center",
    slug: "sam-codes-command-center",
    indexNumber: "03",
    version: "v2.0.0",
    cartridgeCode: "FULL-STACK OS",
    punchyOutcome:
      "Next.js 16 + 17-table Supabase autonomous client OS with signed CSRF edge proxy, Cal.com API v2 booking bot, and 2-tier SutraDB Ask Sam RAG.",
    shortDescription:
      "Production developer operating system powering sam-codes.vercel.app: Next.js 16 App Router, 17-table Supabase PostgreSQL with RLS, CSRF edge proxy, live Cal.com v2 scheduling, and 2-tier Ask Sam assistant.",
    fullDescription:
      "SAM CODES Command Center v2.0.0 is the autonomous backend and operational console behind sam-codes.vercel.app. Engineered with Next.js 16 App Router, React 19, and strict TypeScript, it orchestrates 17 Supabase PostgreSQL tables (14 core Command Center tables + 3 ecosystem session/analytics tables) protected by Row-Level Security, signed admin session cookies and same-host Origin CSRF enforcement in src/proxy.ts, sliding-window rate limiting, SHA-256 database backups, real-time Telegram + Cal.com API v2 booking automation, and a 2-tier Ask Sam RAG assistant powered by SutraClient.",
    category: "Web System",
    technologies: [
      "Next.js 16",
      "React 19",
      "TypeScript",
      "Supabase (17 Tables + RLS)",
      "Cal.com API v2",
      "SutraClient RAG",
    ],
    tools: ["CSRF Edge Proxy (src/proxy.ts)", "Sliding-Window Rate Limiter", "SHA-256 JSON Backup", "Telegram Webhook"],
    image: "/opengraph-image",
    liveUrl: "https://sam-codes.vercel.app",
    githubUrl: "https://github.com/Sam-CodesAI/Sam-Codes",
    liveDestinations: [
      {
        label: "Live Site",
        detail: "sam-codes.vercel.app production deployment",
        href: "https://sam-codes.vercel.app",
        external: true,
      },
      {
        label: "Full Case Study",
        detail: "17-table schema, CSRF proxy & Cal.com architecture",
        href: "/projects/sam-codes-command-center",
        external: false,
      },
    ],
    status: "Shipped",
    featured: true,
    date: "2026-12",
    problem:
      "Typical developer portfolios are static brochures with disconnected contact forms, manual calendar links, and zero auditability or admin workflows.",
    approach:
      "Architected a full-stack operating system: Supabase migrations enforcing strict RLS and length/regex constraints, src/proxy.ts validating signed admin tokens and same-host Origin CSRF headers alongside CSP/frame security headers, live Cal.com API v2 slot resolution, Telegram & Resend dispatch, and a 2-tier SutraDB + Grounded KB assistant.",
    architecture: [
      "Next.js 16 App Router (Public Showcase + 17 Admin Views + 24 API Routes)",
      "src/proxy.ts Auth Gate, Same-Host Origin CSRF Check & Security Headers",
      "17 Supabase PostgreSQL Tables with Tightened RLS & Check Constraints",
      "Telegram Webhook + Cal.com API v2 Live Slot Booking Integration",
      "Per-IP Sliding-Window Rate Limiter + SHA-256 JSON Backup Export",
      "2-Tier Ask Sam Assistant (SutraClient SUTRADB_URL → Grounded KB Fallback)",
    ],
    architecturePipeline: [
      {
        title: "Stage 01 · Edge Proxy",
        role: "src/proxy.ts Guard",
        detail: "Verifies signed session cookies, same-host Origin CSRF checks, and hardening headers.",
      },
      {
        title: "Stage 02 · Client Intake",
        role: "Contact + Rate Limit",
        detail: "Validates briefs, blocks bots via honeypots, enforces 5 req/10m limit, and saves to Supabase.",
      },
      {
        title: "Stage 03 · Bot & Calendar",
        role: "Telegram + Cal.com v2",
        detail: "Queries live 15-min slots via Cal.com API v2 and alerts the operator on Telegram immediately.",
      },
      {
        title: "Stage 04 · 17-Table Store",
        role: "PostgreSQL + RLS + SHA-256",
        detail: "Manages 14 Command Center + 3 ecosystem tables with audit logs and SHA-256 JSON backups.",
      },
      {
        title: "Stage 05 · Ask Sam RAG",
        role: "2-Tier Assistant",
        detail: "Queries live SutraDB when SUTRADB_URL is configured and falls back cleanly to Grounded KB.",
      },
    ],
    result:
      "Unifies public showcase, client brief capture, Telegram qualification, Cal.com scheduling, Ask Sam RAG, and admin operations into one zero-trust production app.",
    lessons:
      "Treating the personal site as an auditable operating system—with dual Supabase/local-store fallback, CSRF guards, and rate limits—makes intake effortless and resilient.",
    metrics: [
      {
        label: "Data Layer",
        value: "17 Tables",
        type: "measurements",
        evidenceNotes: "14 Command Center + 3 ecosystem tables across 5 RLS migrations",
      },
      {
        label: "Security Proxy",
        value: "Auth + CSRF",
        type: "workflow-steps",
        evidenceNotes: "Signed cookies, same-host Origin check & per-IP rate limiting",
      },
      {
        label: "Scheduling Sync",
        value: "Cal.com v2",
        type: "time-saved",
        evidenceNotes: "Live 15-min slot lookup + Telegram & Resend alerts",
      },
      {
        label: "AI Retrieval",
        value: "2-Tier RAG",
        type: "performance",
        evidenceNotes: "SutraClient SUTRADB_URL (1.5s timeout) + Grounded KB fallback",
      },
    ],
  },
];

export const experimentsData: LabExperiment[] = [];

export function getFeaturedProjects(): Project[] {
  return projectsData.filter((p) => p.featured);
}

export function getProjectBySlug(slug: string): Project | undefined {
  const normalized = slug.toLowerCase();
  return projectsData.find((p) => p.slug.toLowerCase() === normalized);
}
