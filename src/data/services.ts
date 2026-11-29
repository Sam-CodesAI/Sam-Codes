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
    id: "ai-agents-intake-automation",
    indexNumber: "01",
    title: "AI Agents & Intake Automation",
    tagline: "Telegram/WhatsApp qualifiers, grounded RAG assistants, and CRM webhooks.",
    description:
      "Autonomous conversational intake pipelines that qualify inbound prospects, answer product questions strictly from verified knowledge, and push structured briefs directly into your CRM or Telegram.",
    deliverables: [
      "Telegram or WhatsApp AI lead qualifier with deterministic guardrails",
      "Grounded RAG assistant connected to your verified docs & catalog",
      "Webhook bridges syncing structured leads to Supabase, Notion, or CRM",
      "Real-time operator alerts with rate limiting & failure fallbacks",
    ],
    pricing: {
      inr: "24–48h Turnaround",
      usd: "24–48h Turnaround",
      startingAt: "24–48h",
      turnaround: "24–48h",
      paymentModel: "Scoped milestone",
    },
    idealFor: "Founders and agencies automating inbound lead capture and triage.",
  },
  {
    id: "production-web-apps-mvps",
    indexNumber: "02",
    title: "Production Web Apps & Rapid MVPs",
    tagline: "Next.js App Router, strict TypeScript, and Supabase auth & PostgreSQL.",
    description:
      "Full-stack web applications and customer-facing products engineered for fast first paint, zero layout shift, clean schema design, and reliable authentication from day one.",
    deliverables: [
      "Next.js App Router frontend & route handlers in strict TypeScript",
      "Supabase PostgreSQL schema, Row-Level Security, and auth flows",
      "Responsive light/dark UI built with clean Tailwind design tokens",
      "Production Vercel deployment with verified build & smoke checks",
    ],
    pricing: {
      inr: "3–7 Days",
      usd: "3–7 Days",
      startingAt: "3–7 Days",
      turnaround: "3–7 Days",
      paymentModel: "Scoped milestone",
    },
    idealFor: "Teams shipping a working MVP, internal console, or high-speed storefront.",
  },
  {
    id: "custom-search-rag-backend",
    indexNumber: "03",
    title: "Custom Search, RAG & Backend Systems",
    tagline: "Hybrid vector/BM25 search, FastAPI/Rust APIs, RBAC, and telemetry.",
    description:
      "High-throughput retrieval engines and backend services built from first principles—combining dense vector search, BM25 lexical ranking, metadata filtering, and observable API gateways.",
    deliverables: [
      "Hybrid dense HNSW + BM25 search pipelines with metadata bitmask filtering",
      "Rust / Python (FastAPI / PyO3) services or gRPC + HTTP API servers",
      "Role-based access control (RBAC), WAL persistence, and Prometheus metrics",
      "Reproducible benchmark suite and stress-tested deployment artifacts",
    ],
    pricing: {
      inr: "Custom Scope",
      usd: "Custom Scope",
      startingAt: "Custom",
      turnaround: "Custom Scope",
      paymentModel: "Scoped engagement",
    },
    idealFor: "Engineering teams needing sub-millisecond retrieval or custom backend infrastructure.",
  },
];
