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
      `Samarth Nimangre (SAM CODES) is an independent Systems & AI Engineer building search infrastructure and autonomous intake pipelines. SAM CODES is his personal developer identity, and Sam-CodesAI is his AI lab and studio (${CONTACT_CONFIG.GITHUB_URL} · ${CONTACT_CONFIG.FREELANCER_URL}).`,
  },
  {
    id: "sutradb-v561",
    question: "Tell me about SutraDB v5.6.1 and its benchmarks.",
    keywords: [
      "sutradb",
      "vector",
      "rust",
      "pyo3",
      "napi",
      "npm",
      "pypi",
      "crates",
      "chromadb",
      "hnsw",
      "bm25",
      "colbert",
      "roaringbitmap",
      "wal",
      "swb1",
      "benchmark",
      "latency",
      "262",
      "simd",
      "workbench",
    ],
    category: "PORTFOLIO",
    answer:
      "SutraDB v5.6.1 (MIT) is a security-hardened trifecta hybrid vector engine built on a unified Rust core (NativeCollection), distributed natively on PyPI (sutradb-core==5.6.1 via PyO3 ABI3), npm (sutradb-core via napi-rs + zero-dep SutraClient), and crates.io.\n\n" +
      "It combines MmapVectorStorage (SQ8/BQ/PQ), AVX-512F/AVX2+FMA/ARM NEON SIMD kernels, flat dense HNSW + RoaringBitmap filtering, BM25 + WAND + ColBERT, SWB1 binary WAL + SUTRAIDX v2, sutra> CLI, and sutradb-server (Tonic gRPC, HTTP, embedded /ui & /dashboard workbench, constant-time RBAC, CSP/Slowloris hardening).\n\n" +
      "Verified same-host 100K×768d bake-off vs. chromadb==1.5.9: 0.183 ms vs. 48.018 ms 1%-filtered P50 (262× faster), 0.398 ms vs. 1.961 ms unfiltered P50 (4.9× faster), 96.6 ms vs. 511.7 ms cold start (5.3× faster), 41.71 s vs. 77.80 s build, 334.8 MiB disk, and 349/349 passing tests (103 Rust + 240 Python + 6 Node.js, 0 Clippy warnings). Repo: https://github.com/Sam-CodesAI/SutraDB",
  },
  {
    id: "teleflow-engine",
    question: "What is TeleFlow v2.0.0?",
    keywords: [
      "teleflow",
      "telegram",
      "intake",
      "lead",
      "crm",
      "qualifier",
      "webhook",
      "hmac",
      "bot",
      "docker",
      "fsm",
      "cal.com",
    ],
    category: "PORTFOLIO",
    answer:
      "TeleFlow v2.0.0 is an autonomous Telegram lead qualification & edge CRM router built with TypeScript 5.6 + Node 22 (zero-bloat: only @supabase/supabase-js + native fetch).\n\n" +
      "It runs a 4-phase deterministic FSM (INITIAL → DISCOVERY → QUALIFICATION → CONFIRMED) with Gemini 2.5 Flash + SutraDB RAG and deterministic fallback, enforces Supabase RLS, sends signed HMAC-SHA256 lead.qualified webhooks (X-Teleflow-Signature), triggers operator alerts, and links straight to Cal.com booking.\n\n" +
      "Verified telemetry: ~240 ms turn latency, < 20 ms callback ACK, < 95 MB multi-stage Docker image (~38 MB RSS), and 37/37 passing tests. Repo: https://github.com/Sam-CodesAI/teleflow-agent",
  },
  {
    id: "command-center",
    question: "What is the SAM CODES Command Center?",
    keywords: [
      "command center",
      "admin",
      "supabase",
      "tables",
      "csrf",
      "proxy",
      "portfolio",
      "backup",
      "calendar",
      "booking",
    ],
    category: "PORTFOLIO",
    answer:
      "SAM CODES Command Center (v2.0.0) powers sam-codes.vercel.app. Built on Next.js 16 App Router, React 19, and strict TypeScript, it orchestrates 17 Supabase PostgreSQL tables (14 Command Center tables + 3 ecosystem tables) with Row-Level Security, signed session + same-host Origin CSRF enforcement in src/proxy.ts, sliding-window rate limiters, SHA-256 JSON backups, Telegram + Cal.com API v2 booking automation, and the 2-tier Ask Sam RAG assistant (SutraClient SUTRADB_URL → Grounded KB). Repo: https://github.com/Sam-CodesAI/Sam-Codes",
  },
  {
    id: "what-does-sam-build",
    question: "What expertise and services does Sam-CodesAI offer?",
    keywords: [
      "build",
      "service",
      "services",
      "expertise",
      "capabilities",
      "offer",
      "help",
      "what",
      "rag",
      "mvp",
      "web",
      "search",
      "backend",
      "devops",
      "docker",
    ],
    category: "SERVICES",
    answer:
      "Sam-CodesAI delivers across 4 core engineering capabilities:\n" +
      "• AI Agents & Autonomous Workflows (24–48h): Deterministic FSM qualifiers, Gemini/SutraDB RAG, signed HMAC CRM webhooks, and Cal.com scheduling.\n" +
      "• Search & Core Backend Systems (Custom Scope): Hybrid vector/BM25 retrieval across Rust, PyO3 ABI3, and Node.js napi-rs plus gRPC/HTTP APIs.\n" +
      "• Full-Stack Web Platforms (3–7 Days): Next.js 16 App Router, React 19, strict TypeScript, Supabase RLS, and Vercel deployment.\n" +
      "• DevOps, Containers & Automation (24–72h): Multi-stage Docker images, GitHub Actions multi-ecosystem releases, and SHA-256 operational automation.",
  },
  {
    id: "turnaround-and-scope",
    question: "What are the turnarounds and how is work scoped?",
    keywords: ["timeline", "turnaround", "fast", "how long", "price", "pricing", "cost", "scope", "quote"],
    category: "TIMELINE",
    answer:
      "Turnarounds map cleanly to scope:\n" +
      "• AI Agents & Autonomous Workflows: 24–48h turnaround.\n" +
      "• Full-Stack Web Platforms: 3–7 days.\n" +
      "• DevOps, Containers & Automation: 24–72h.\n" +
      "• Search & Core Backend Systems: Scoped to throughput, persistence, and API specs.\n\n" +
      `Submit a brief on /contact, book a 15-min call (${CONTACT_CONFIG.CAL_URL}), or hire via Freelancer (${CONTACT_CONFIG.FREELANCER_URL}).`,
  },
  {
    id: "tech-stack",
    question: "What is Sam's core technical stack?",
    keywords: ["stack", "tech", "rust", "python", "nextjs", "typescript", "supabase", "grpc", "postgres", "fastapi"],
    category: "SERVICES",
    answer:
      "Core stack: Rust (NativeCollection, PyO3 ABI3, napi-rs, SIMD), Python (FastAPI, Pytest), TypeScript, Node.js, Next.js 16 App Router, React 19, Tailwind CSS, Supabase PostgreSQL (RLS), Tonic gRPC / HTTP APIs, Docker, and GitHub Actions.",
  },
  {
    id: "how-to-hire-or-contact",
    question: "How can I contact or hire Samarth?",
    keywords: ["work", "hire", "contact", "reach", "freelancer", "email", "gmail", "telegram", "github", "brief", "instagram", "cal"],
    category: "CONTACT",
    answer:
      `You can start a project brief or reach Samarth directly via:\n` +
      `• Project Brief & Mail Drafter: /contact\n` +
      `• 15-Min Call: ${CONTACT_CONFIG.CAL_URL}\n` +
      `• Freelancer: ${CONTACT_CONFIG.FREELANCER_URL}\n` +
      `• Telegram: ${CONTACT_CONFIG.TELEGRAM_PERSONAL_HANDLE} (${CONTACT_CONFIG.TELEGRAM_PERSONAL_URL})\n` +
      `• Email: ${CONTACT_CONFIG.EMAIL_ADDRESS}\n` +
      `• X / Instagram: ${CONTACT_CONFIG.X_HANDLE} · ${CONTACT_CONFIG.INSTAGRAM_HANDLE}\n` +
      `• GitHub: ${CONTACT_CONFIG.GITHUB_URL}`,
  },
];

const PROTECTED_CORE_TOPICS = new Set([
  "sutradb",
  "teleflow",
  "command center",
  "telegram",
  "services",
  "capabilities",
  "turnaround",
  "timeline",
  "contact",
  "hire",
  "sam",
  "samarth",
  "sam-codesai",
  "stack",
]);

const STALE_MARKERS_RE =
  /\b(5\.5\.0|2\.1\.0|0\.187|0\.417|332\s*\/\s*332|4,913|2,291|pinforge|vaniedge|aegis)\b/i;

/**
 * Merge authoritative code-owned knowledge with extra non-conflicting Supabase rows.
 */
export function mergeKnowledgeWithSupabase(
  codeKb: KnowledgeQnA[],
  supabaseKb: KnowledgeQnA[]
): KnowledgeQnA[] {
  const codeIds = new Set(codeKb.map((k) => k.id.toLowerCase()));
  const codeQuestions = new Set(codeKb.map((k) => k.question.toLowerCase().trim()));

  const extras: KnowledgeQnA[] = [];
  for (const row of supabaseKb) {
    if (!row?.question || !row?.answer) continue;
    if (codeIds.has(row.id.toLowerCase())) continue;
    if (codeQuestions.has(row.question.toLowerCase().trim())) continue;

    const combinedText = `${row.id} ${row.question} ${row.keywords.join(" ")} ${row.answer}`;
    if (STALE_MARKERS_RE.test(combinedText)) continue;

    const rowKeywordsLower = row.keywords.map((k) => k.toLowerCase().trim());
    if (rowKeywordsLower.some((kw) => PROTECTED_CORE_TOPICS.has(kw))) continue;

    extras.push(row);
  }

  return [...codeKb, ...extras];
}

/**
 * Retrieve top matching KnowledgeQnA items ranked by keyword overlap score.
 */
export function retrieveTopKnowledgeMatches(
  query: string,
  knowledge: KnowledgeQnA[] = assistantKnowledgeBase,
  limit = 3
): KnowledgeQnA[] {
  const normalized = query.toLowerCase().trim();
  const scored = knowledge
    .map((item) => {
      let score = 0;
      for (const kw of item.keywords) {
        if (normalized.includes(kw.toLowerCase())) {
          score += kw.length;
        }
      }
      return { item, score };
    })
    .filter((entry) => entry.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map((entry) => entry.item);

  return scored.length > 0 ? scored : knowledge.slice(0, limit);
}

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
    "I answer strictly from verified SAM CODES & Sam-CodesAI facts: SutraDB v5.6.1 (Rust + PyO3 + napi-rs, 262× faster filtered search vs. ChromaDB), " +
    "TeleFlow v2.0.0 (deterministic Telegram qualification), SAM CODES Command Center (Next.js 16 + 17-table Supabase OS), and core engineering capabilities. " +
    "Ask about benchmarks, architecture, timelines, or start a brief on /contact."
  );
}
