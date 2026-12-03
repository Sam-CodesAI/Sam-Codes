export interface ServiceOffering {
  id: string;
  indexNumber?: string;
  title: string;
  tagline: string;
  description: string;
  deliverables: string[];
  pricing?: {
    inr: string;
    usd: string;
    startingAt: string;
    turnaround: string;
    paymentModel: string;
  };
  idealFor?: string;
}

export const servicesData: ServiceOffering[] = [
  {
    id: "ai-agents-autonomous-workflows",
    indexNumber: "01",
    title: "AI Agents & Autonomous Workflows",
    tagline: "Deterministic FSM qualifiers, Gemini/RAG pipelines, and signed CRM webhooks.",
    description:
      "Autonomous conversational intake systems and agent workflows engineered with finite-state guardrails, grounded knowledge retrieval, Cal.com slot orchestration, and real-time Telegram/CRM handoff.",
    deliverables: [
      "Telegram & WhatsApp AI qualifiers backed by deterministic 4-phase FSMs",
      "Grounded RAG assistants wired to SutraDB or verified docs without hallucinated pricing",
      "Signed HMAC-SHA256 webhook bridges syncing briefs to Supabase or CRM",
      "Live Cal.com v2 scheduling handoff & instant operator notifications",
    ],
    pricing: {
      inr: "24–48h Turnaround",
      usd: "24–48h Turnaround",
      startingAt: "24–48h",
      turnaround: "24–48h",
      paymentModel: "Scoped milestone",
    },
    idealFor: "Founders and studios automating lead capture, qualification, and call booking.",
  },
  {
    id: "search-core-backend-systems",
    indexNumber: "02",
    title: "Search & Core Backend Systems",
    tagline: "Sub-millisecond hybrid retrieval across Rust, PyO3 ABI3, and Node.js napi-rs.",
    description:
      "High-throughput vector, sparse, and multi-vector search engines plus low-latency backend services built from the memory layout up with SIMD distance kernels, WAL durability, and observable gRPC/HTTP APIs.",
    deliverables: [
      "Hybrid HNSW + RoaringBitmap + BM25/WAND search across Rust, Python PyO3 & napi-rs",
      "Standalone gRPC + HTTP services with constant-time RBAC & Prometheus telemetry",
      "Crash-safe binary WAL persistence, mmap segment quantization, & clean-sweep benchmarks",
      "Embedded developer diagnostics and hardening against slow-body / header abuse",
    ],
    pricing: {
      inr: "Custom Scope",
      usd: "Custom Scope",
      startingAt: "Custom",
      turnaround: "Custom Scope",
      paymentModel: "Scoped engagement",
    },
    idealFor: "Engineering teams needing sub-millisecond retrieval or polyglot native bindings.",
  },
  {
    id: "full-stack-web-platforms",
    indexNumber: "03",
    title: "Full-Stack Web Platforms",
    tagline: "Next.js 16 App Router, React 19, strict TypeScript, and Supabase PostgreSQL.",
    description:
      "Fast, security-hardened web products and client command centers engineered for high Lighthouse performance, clean relational schemas with Row-Level Security, and streamlined deployment.",
    deliverables: [
      "Next.js App Router applications & route handlers in strict TypeScript",
      "Supabase PostgreSQL schemas, RLS policies, and CSRF-hardened session proxies",
      "Responsive dark-first interfaces built cleanly with Tailwind CSS v4 tokens",
      "Production Vercel launches verified end-to-end with smoke & browser checks",
    ],
    pricing: {
      inr: "3–7 Days",
      usd: "3–7 Days",
      startingAt: "3–7 Days",
      turnaround: "3–7 Days",
      paymentModel: "Scoped milestone",
    },
    idealFor: "Teams launching customer portals, internal command centers, or rapid MVPs.",
  },
  {
    id: "devops-containers-automation",
    indexNumber: "04",
    title: "DevOps, Containers & Automation",
    tagline: "Multi-stage Docker builds, GitHub Actions CI/CD, and automated operational loops.",
    description:
      "Lean container packaging, automated test-and-release pipelines across Rust/Python/Node ecosystems, SHA-256 backup automation, and resilient rate-limited webhook infrastructure.",
    deliverables: [
      "Slim multi-stage Docker images (<100 MB) running unprivileged workloads",
      "GitHub Actions CI/CD releasing crates, PyO3 wheels, and napi-rs npm packages",
      "Sliding-window API rate limiting, health probes, and automated SHA-256 backups",
      "Reproducible load & regression harnesses catching drift before deploy",
    ],
    pricing: {
      inr: "24–72h Turnaround",
      usd: "24–72h Turnaround",
      startingAt: "24–72h",
      turnaround: "24–72h",
      paymentModel: "Scoped milestone",
    },
    idealFor: "Builders wanting zero-surprise CI releases, lean containers, and resilient ops.",
  },
];
