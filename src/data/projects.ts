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

export interface Project {
  title: string;
  slug: string;
  indexNumber?: string;
  version?: string;
  cartridgeCode?: string;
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
 * Selected Flagship Systems (01 // SutraDB, 02 // TeleFlow)
 */
export const projectsData: Project[] = [
  {
    title: "SutraDB",
    slug: "sutradb",
    indexNumber: "01",
    version: "v5.5.0",
    cartridgeCode: "01 // SUTRADB v5.5.0",
    punchyOutcome:
      "0.187 ms P50 filtered hybrid vector & BM25 retrieval in a native Rust core with PyO3 ABI3 Python bindings.",
    shortDescription:
      "Unified native Rust search engine (NativeCollection) with PyO3 ABI3 Python bindings, AVX-512F / AVX2+FMA / ARM NEON SIMD kernels, flat dense HNSW + RoaringBitmap filtering, SQ8/BQ/PQ quantization with mmap eviction, lock-free BM25 + WAND, SWB1 binary WAL, and standalone gRPC + HTTP server.",
    fullDescription:
      "SutraDB v5.5.0 is a high-throughput embedded and networked hybrid search engine built around a unified native Rust core (NativeCollection) exposed via PyO3 ABI3 Python bindings. It pairs hardware-dispatched SIMD distance kernels (AVX-512F, AVX2+FMA, ARM NEON) with flat dense HNSW graphs, RoaringBitmap pre-filtering, SQ8/BQ/PQ vector quantization with mmap page eviction, lock-free BM25 + WAND lexical pruning, crash-safe SWB1 binary write-ahead logging, and a standalone sutradb-server exposing gRPC + HTTP APIs, RBAC, and Prometheus telemetry.",
    category: "AI Application",
    technologies: [
      "Rust (NativeCollection)",
      "PyO3 ABI3",
      "SIMD (AVX-512F / AVX2 / NEON)",
      "HNSW + RoaringBitmap",
      "Lock-Free BM25 + WAND",
      "gRPC + HTTP Server",
    ],
    tools: ["SQ8 / BQ / PQ Quantization", "mmap Eviction", "SWB1 Binary WAL", "RBAC & Prometheus"],
    image: "/opengraph-image",
    status: "Shipped",
    featured: true,
    date: "2026-10",
    problem:
      "AI search workloads on 100K+ high-dimensional vectors hit steep trade-offs: Python wrappers bottleneck on GIL/allocation overhead, external cloud vector stores add 30–60 ms network hops, and naive post-filtering breaks Recall@10 when metadata filters are selective.",
    approach:
      "Engineered a single native Rust engine (NativeCollection) compiled as a PyO3 ABI3 wheel for zero-copy Python ergonomics and wrapped in a standalone sutradb-server (gRPC + HTTP, RBAC, Prometheus). Combined flat dense HNSW traversal with RoaringBitmap bitmask filtering, lock-free BM25 + WAND early termination, SQ8/BQ/PQ quantization with mmap eviction, and an fsync-backed SWB1 binary WAL.",
    architecture: [
      "NativeCollection Rust Core + PyO3 ABI3 Python Bindings",
      "Runtime SIMD Dispatch (AVX-512F, AVX2+FMA, ARM NEON)",
      "Flat Dense HNSW Graph + RoaringBitmap Pre-Filtering",
      "SQ8 / BQ / PQ Quantization with mmap Segment Eviction",
      "Lock-Free BM25 Inverted Index + WAND Top-K Pruning",
      "SWB1 Binary WAL + Standalone sutradb-server (gRPC + HTTP, RBAC, Prometheus)",
    ],
    architecturePipeline: [
      {
        title: "01. Ingest & SWB1 WAL",
        role: "Crash-Safe Persistence",
        detail: "Appends framed binary mutations to the SWB1 WAL for deterministic recovery across abrupt process kills.",
      },
      {
        title: "02. SIMD + Quantization",
        role: "AVX-512F / AVX2 / NEON",
        detail: "Dispatches hardware-native distance kernels across flat dense or SQ8/BQ/PQ quantized mmap segments.",
      },
      {
        title: "03. RoaringBitmap Filter",
        role: "Compressed Predicate Mask",
        detail: "Evaluates metadata predicates into compressed RoaringBitmaps prior to HNSW graph expansion.",
      },
      {
        title: "04. HNSW + BM25 WAND",
        role: "Hybrid Parallel Search",
        detail: "Executes filtered dense HNSW traversal alongside lock-free BM25 + WAND lexical scoring.",
      },
      {
        title: "05. PyO3 & sutradb-server",
        role: "Embedded or gRPC + HTTP",
        detail: "Serves embedded Python callers via ABI3 or networked clients over gRPC + HTTP with RBAC & Prometheus.",
      },
    ],
    result:
      "Verified on 100K × 768d vectors: 0.187 ms P50 filtered query latency (4,913.9 QPS), 0.417 ms P50 unfiltered query latency (2,291.2 QPS), 100% Recall@10, 332/332 passing tests, and 5/5 chaos stress tests including 3× SIGKILL WAL recovery.",
    lessons:
      "Unifying embedded PyO3 execution and standalone server mode on top of one Rust NativeCollection eliminates behavioral drift between local prototyping and production gRPC/HTTP deployments.",
    metrics: [
      {
        label: "Filtered P50 Latency",
        value: "0.187 ms",
        type: "performance",
        evidenceNotes: "100K × 768d vectors · 4,913.9 QPS",
      },
      {
        label: "Unfiltered P50 Latency",
        value: "0.417 ms",
        type: "performance",
        evidenceNotes: "100K × 768d vectors · 2,291.2 QPS",
      },
      {
        label: "Recall@10",
        value: "100%",
        type: "measurements",
        evidenceNotes: "Verified across 100K × 768d filtered & unfiltered runs",
      },
      {
        label: "Test & Chaos Suite",
        value: "332 / 332",
        type: "tests",
        evidenceNotes: "Plus 5/5 chaos tests incl. 3× SIGKILL WAL recovery",
      },
    ],
    githubUrl: "https://github.com/Sam-CodesAI/SutraDB",
  },
  {
    title: "TeleFlow",
    slug: "teleflow",
    indexNumber: "02",
    version: "v2.0",
    cartridgeCode: "02 // TELEFLOW",
    punchyOutcome:
      "Asynchronous Telegram AI lead qualification & edge CRM intake engine with deterministic guardrails.",
    shortDescription:
      "Production Telegram webhook state machine that qualifies incoming client briefs asynchronously, enforces deterministic response guardrails, extracts structured lead schemas, and dispatches real-time operator alerts.",
    fullDescription:
      "TeleFlow is an asynchronous Telegram AI lead qualification and edge CRM intake engine engineered to turn inbound chat messages into structured, verified project briefs. It validates webhook signatures in constant time, applies sliding-window rate limiting, executes deterministic knowledge grounding with multi-turn state tracking, extracts validated lead entities into PostgreSQL, and notifies the operator in real time.",
    category: "Agentic Workflow",
    technologies: [
      "Telegram Bot API",
      "TypeScript",
      "Next.js Route Handlers",
      "Supabase PostgreSQL",
      "Deterministic FSM",
    ],
    tools: ["Webhook Verification", "Rate Limiter", "Structured Extraction", "Operator Alerts"],
    image: "/opengraph-image",
    status: "Shipped",
    featured: true,
    date: "2026-09",
    problem:
      "Founders and agencies lose qualified leads when inbound Telegram inquiries sit unanswered for hours or get handled by unconstrained chatbots that invent pricing and timelines.",
    approach:
      "Built an asynchronous webhook intake pipeline backed by a deterministic finite-state machine and grounded knowledge retrieval. Replies are constrained to verified offerings, structured fields (scope, contact, timeline) are extracted into PostgreSQL, and operator alerts fire immediately upon qualification.",
    architecture: [
      "Constant-Time Telegram Secret Token Webhook Gate",
      "Per-IP Sliding-Window Rate Limiter & Payload Validation",
      "Deterministic Grounded Knowledge Resolver",
      "Asynchronous Multi-Turn Qualification State Machine",
      "Structured Lead Entity Extractor -> PostgreSQL CRM",
      "Real-Time Operator Alert Dispatch",
    ],
    architecturePipeline: [
      {
        title: "01. Webhook Ingress",
        role: "Authenticated Edge Route",
        detail: "Verifies X-Telegram-Bot-Api-Secret-Token and filters non-actionable updates cleanly.",
      },
      {
        title: "02. Abuse & Flood Guard",
        role: "Sliding-Window Limiter",
        detail: "Throttles bursts per IP before invoking downstream model or database writes.",
      },
      {
        title: "03. Grounded Context",
        role: "Deterministic Guardrails",
        detail: "Anchors pricing, scope, and turnaround replies strictly to verified catalog data.",
      },
      {
        title: "04. Schema Extraction",
        role: "Multi-Turn Lead FSM",
        detail: "Captures name, service track, timeline, and contact channel across conversation turns.",
      },
      {
        title: "05. CRM & Operator Alert",
        role: "PostgreSQL + Telegram Push",
        detail: "Persists the qualified brief to Supabase and pushes an instant summary alert to the operator.",
      },
    ],
    result:
      "Eliminates multi-hour triage lag with deterministic schema extraction, zero hallucinated pricing claims, and instant operator handoff.",
    lessons:
      "Separating deterministic state transitions and schema validation from conversational phrasing prevents LLM drift from corrupting CRM records.",
    metrics: [
      {
        label: "Architecture",
        value: "Async Edge",
        type: "workflow-steps",
        evidenceNotes: "Webhook-driven serverless pipeline with retry safety",
      },
      {
        label: "Guardrails",
        value: "Deterministic",
        type: "measurements",
        evidenceNotes: "Zero ungrounded pricing or fabricated delivery claims",
      },
      {
        label: "Lead Extraction",
        value: "Structured",
        type: "measurements",
        evidenceNotes: "Typed scope, contact, and timeline persistence in Postgres",
      },
      {
        label: "Operator Handoff",
        value: "Real-Time",
        type: "time-saved",
        evidenceNotes: "Instant Telegram dispatch upon brief qualification",
      },
    ],
    githubUrl: "https://github.com/Sam-CodesAI/teleflow-agent",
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
