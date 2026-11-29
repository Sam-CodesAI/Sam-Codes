import { CONTACT_CONFIG } from "./socials";

export interface KnowledgeQnA {
  id: string;
  question: string;
  keywords: string[];
  answer: string;
  category?: "SERVICES" | "PRICING" | "TIMELINE" | "PAYMENT" | "PORTFOLIO" | "ABOUT" | "CONTACT";
}

export const assistantKnowledgeBase: KnowledgeQnA[] = [
  {
    id: "identity-and-brand",
    question: "Who is Samarth Nimangre and what is SAM CODES vs Sam-CodesAI?",
    keywords: [
      "who",
      "sam",
      "samarth",
      "nimangre",
      "sam codes",
      "sam-codesai",
      "about",
      "builder",
      "agency",
      "lab",
    ],
    category: "ABOUT",
    answer:
      "Samarth Nimangre (SAM CODES) is a Systems & AI Engineer building sub-millisecond search infrastructure and autonomous intake pipelines. SAM CODES is his personal developer identity, and Sam-CodesAI is his AI lab and engineering studio (github.com/Sam-CodesAI · freelancer.com/u/samcodesai).",
  },
  {
    id: "sutradb-v550",
    question: "Tell me about SutraDB v5.5.0 and its benchmarks.",
    keywords: [
      "sutradb",
      "vector",
      "rust",
      "pyo3",
      "hnsw",
      "bm25",
      "roaringbitmap",
      "wal",
      "swb1",
      "benchmark",
      "latency",
      "qps",
      "recall",
      "simd",
      "avx",
    ],
    category: "PORTFOLIO",
    answer:
      "SutraDB v5.5.0 is a hybrid vector & lexical search engine built on a unified native Rust core (NativeCollection) with PyO3 ABI3 Python bindings, AVX-512F/AVX2+FMA/ARM NEON SIMD kernels, flat dense HNSW + RoaringBitmap filtering, SQ8/BQ/PQ quantization with mmap eviction, lock-free BM25 + WAND, SWB1 binary WAL, and standalone sutradb-server (gRPC + HTTP, RBAC, Prometheus).\n\nVerified 100K×768d benchmarks: 0.187 ms P50 filtered (4,913.9 QPS), 0.417 ms P50 unfiltered (2,291.2 QPS), 100% Recall@10, 332/332 passing tests, and 5/5 chaos stress tests (including 3× SIGKILL WAL recovery). Repo: https://github.com/Sam-CodesAI/SutraDB",
  },
  {
    id: "teleflow-engine",
    question: "What is TeleFlow?",
    keywords: [
      "teleflow",
      "telegram",
      "intake",
      "lead",
      "crm",
      "qualifier",
      "webhook",
      "bot",
      "guardrail",
    ],
    category: "PORTFOLIO",
    answer:
      "TeleFlow is an asynchronous Telegram AI lead qualification and edge CRM intake engine. It verifies webhooks, enforces deterministic guardrails against fabricated claims, extracts structured project briefs across turns into PostgreSQL, and sends real-time alerts to the operator. Repo: https://github.com/Sam-CodesAI/teleflow-agent",
  },
  {
    id: "what-does-sam-build",
    question: "What systems and services does Sam-CodesAI offer?",
    keywords: [
      "build",
      "service",
      "services",
      "offer",
      "help",
      "capabilities",
      "what",
      "rag",
      "mvp",
      "web",
      "search",
      "backend",
    ],
    category: "SERVICES",
    answer:
      "Sam-CodesAI delivers across 3 core tracks:\n" +
      "01 // AI Agents & Intake Automation (24–48h turnaround): Telegram/WhatsApp qualifiers, RAG assistants, CRM webhooks.\n" +
      "02 // Production Web Apps & Rapid MVPs (3–7 days): Next.js App Router, strict TypeScript, Supabase auth & PostgreSQL.\n" +
      "03 // Custom Search, RAG & Backend Systems (Custom scope): Hybrid vector/BM25 search, FastAPI/Rust APIs, RBAC & telemetry.",
  },
  {
    id: "turnaround-and-scope",
    question: "What are the turnarounds and how is work scoped?",
    keywords: ["timeline", "turnaround", "fast", "how long", "price", "pricing", "cost", "scope", "quote"],
    category: "TIMELINE",
    answer:
      "Turnarounds map cleanly to each engineering track:\n" +
      "• AI Agents & Intake Automation: 24–48h turnaround.\n" +
      "• Production Web Apps & Rapid MVPs: 3–7 days.\n" +
      "• Custom Search, RAG & Backend Systems: Custom scope based on throughput, persistence, and API requirements.\n\n" +
      "Submit a brief at /contact or hire directly on Freelancer (https://www.freelancer.com/u/samcodesai).",
  },
  {
    id: "tech-stack",
    question: "What is Sam's core technical stack?",
    keywords: ["stack", "tech", "rust", "python", "nextjs", "typescript", "supabase", "grpc", "postgres"],
    category: "SERVICES",
    answer:
      "Core stack: Rust (NativeCollection, PyO3 ABI3, SIMD), Python (FastAPI, Pytest), TypeScript, Next.js App Router, React, Tailwind CSS, Supabase PostgreSQL, gRPC/HTTP APIs, and deterministic AI workflow orchestration.",
  },
  {
    id: "how-to-hire-or-contact",
    question: "How can I contact or hire Samarth?",
    keywords: ["work", "hire", "contact", "reach", "freelancer", "email", "gmail", "telegram", "github", "brief"],
    category: "CONTACT",
    answer:
      `You can start a project brief or reach Samarth directly via:\n` +
      `• Project Brief Form: /contact\n` +
      `• Freelancer: https://www.freelancer.com/u/samcodesai\n` +
      `• Telegram: ${CONTACT_CONFIG.TELEGRAM_PERSONAL_HANDLE} (${CONTACT_CONFIG.TELEGRAM_PERSONAL_URL})\n` +
      `• Email: ${CONTACT_CONFIG.EMAIL_ADDRESS}\n` +
      `• GitHub: https://github.com/Sam-CodesAI`,
  },
];

/**
 * Deterministic Answer Resolver
 * Resolves user queries strictly against the verified portfolio knowledge base.
 */
export function queryDeterministicAssistant(
  query: string,
  knowledge: KnowledgeQnA[] = assistantKnowledgeBase
): string {
  const normalized = query.toLowerCase().trim();

  let bestMatch: KnowledgeQnA | null = null;
  let highestScore = 0;

  for (const item of knowledge) {
    let score = 0;
    for (const kw of item.keywords) {
      if (normalized.includes(kw.toLowerCase())) {
        score += kw.length;
      }
    }
    if (score > highestScore) {
      highestScore = score;
      bestMatch = item;
    }
  }

  if (bestMatch && highestScore > 2) {
    return bestMatch.answer;
  }

  return (
    "I answer strictly from verified SAM CODES & Sam-CodesAI facts: SutraDB v5.5.0 (Rust + PyO3 hybrid search), " +
    "TeleFlow (async Telegram lead intake), and the 3 Sam-CodesAI engineering tracks. " +
    "Ask about SutraDB benchmarks, TeleFlow architecture, turnarounds, or start a brief at /contact."
  );
}
