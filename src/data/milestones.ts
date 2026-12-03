export interface Milestone {
  id: string;
  category: "HACKATHONS" | "OPEN SOURCE" | "PROJECTS" | "CERTIFICATIONS" | "COMMUNITIES" | "ACADEMIC" | "OTHER";
  title: string;
  organizationOrEvent: string;
  date: string;
  description: string;
  url?: string;
}

/**
 * Milestones Data
 * Synced to verified Sam-CodesAI releases and deployments.
 */
export const milestonesData: Milestone[] = [
  {
    id: "milestone-sutradb",
    category: "OPEN SOURCE",
    title: "SutraDB v5.6.1: Security-Hardened Trifecta Release (PyPI, npm, crates.io)",
    organizationOrEvent: "GitHub / PyPI / npm / crates.io",
    date: "November 2026",
    description:
      "Shipped unified Rust NativeCollection core with PyO3 ABI3, Node.js napi-rs bindings, embedded /ui & /dashboard workbench, and 349/349 passing tests. Achieved 0.183 ms 1%-filtered P50 (262× faster than chromadb==1.5.9) on 100K×768d.",
    url: "https://github.com/Sam-CodesAI/SutraDB",
  },
  {
    id: "milestone-teleflow",
    category: "OPEN SOURCE",
    title: "TeleFlow v2.0.0: Autonomous Telegram Intake & CRM Webhook Agent",
    organizationOrEvent: "GitHub / Open Source Release",
    date: "October 2026",
    description:
      "Delivered zero-bloat TypeScript 5.6 + Node 22 lead qualifier (~240 ms turn latency, <20 ms ACK, <95 MB Docker image, 37/37 tests) with Gemini 2.5 Flash + SutraDB RAG, HMAC-SHA256 webhooks, Supabase RLS, and Cal.com scheduling.",
    url: "https://github.com/Sam-CodesAI/teleflow-agent",
  },
  {
    id: "milestone-command-center",
    category: "PROJECTS",
    title: "SAM CODES Command Center v2.0.0 & Autonomous Client OS",
    organizationOrEvent: "Production Platform",
    date: "December 2026",
    description:
      "Engineered Next.js 16 + React 19 portfolio and client OS backed by 17 Supabase PostgreSQL tables with RLS, signed CSRF edge proxy, Cal.com API v2 booking bot, SHA-256 backups, and 2-tier SutraDB Ask Sam RAG.",
    url: "https://sam-codes.vercel.app",
  },
];
