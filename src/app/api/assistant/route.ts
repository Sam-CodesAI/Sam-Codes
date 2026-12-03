import { NextRequest, NextResponse } from "next/server";
import { SutraClient } from "@/lib/sutradb/client";
import {
  embedTextWithGemini,
  synthesizeGroundedAnswerWithGemini,
} from "@/lib/gemini/embeddings";
import { getAssistantKnowledge } from "@/lib/data-service";
import {
  queryDeterministicAssistant,
  retrieveTopKnowledgeMatches,
  assistantKnowledgeBase,
  type KnowledgeQnA,
} from "@/data/assistantKnowledge";
import { projectsData } from "@/data/projects";
import { servicesData } from "@/data/services";
import { profileData } from "@/data/profile";

export const runtime = "nodejs";

function buildGroundedContextChunks(
  query: string,
  kbItems: KnowledgeQnA[]
): string[] {
  const matchedQa = retrieveTopKnowledgeMatches(query, kbItems, 3).map(
    (item) => `Q: ${item.question}\nA: ${item.answer}`
  );

  const projectSummary = projectsData
    .map(
      (p) =>
        `${p.title} (${p.version || p.status}): ${p.punchyOutcome || p.shortDescription} | Metrics: ${(
          p.metrics || []
        )
          .map((m) => `${m.label}=${m.value}`)
          .join(", ")} | Repo: ${p.githubUrl || ""}`
    )
    .join("\n");

  const capabilitiesSummary = servicesData
    .map(
      (s) =>
        `${s.title} (${s.pricing?.turnaround || "Custom Scope"}): ${s.tagline}`
    )
    .join("\n");

  const profileSummary = `${profileData.fullName} (${profileData.brandName} / Sam-CodesAI, ${profileData.location}): ${profileData.statementHeadline} ${profileData.statementDescription}`;

  return [
    ...matchedQa,
    `Verified Projects:\n${projectSummary}\n\nVerified Capabilities:\n${capabilitiesSummary}\n\nBuilder Profile:\n${profileSummary}`,
  ];
}

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as { query?: unknown };
    const query = typeof body?.query === "string" ? body.query.trim() : "";

    if (!query) {
      return NextResponse.json(
        { error: "Query parameter is required." },
        { status: 400 }
      );
    }

    const geminiKey =
      process.env.GEMINI_API_KEY?.trim() ||
      process.env.GOOGLE_AI_API_KEY?.trim() ||
      "";

    // Tier 1: Live SutraDB v5.6.1 retrieval when SUTRADB_URL is configured
    const sutraUrl = process.env.SUTRADB_URL?.trim();
    if (sutraUrl) {
      try {
        const queryVector = geminiKey
          ? await embedTextWithGemini(query, geminiKey, 1500)
          : null;

        const isHybridVectorMode = Boolean(queryVector && queryVector.length > 0);
        const minScoreThreshold = isHybridVectorMode ? 0.01 : 0.5;

        const client = new SutraClient({
          baseUrl: sutraUrl,
          apiKey: process.env.SUTRADB_API_KEY,
          timeoutMs: 1500,
        });

        const queryResult = await client.query("portfolio_knowledge", {
          text: query,
          ...(isHybridVectorMode && queryVector ? { vector: queryVector } : {}),
          top_k: 3,
          hybrid: true,
        });

        const validHits = (queryResult.results || []).filter(
          (item) => typeof item.text === "string" && item.text.trim().length > 0
        );
        const top = validHits[0];

        if (top && top.score >= minScoreThreshold && top.text) {
          const chunks = validHits.slice(0, 3).map((h) => h.text as string);
          const synthesized = geminiKey
            ? await synthesizeGroundedAnswerWithGemini(query, chunks, geminiKey, 3500)
            : null;

          const answer = synthesized || top.text;
          const latencyMs = queryResult.latencyMs ?? 0;

          return NextResponse.json({
            answer,
            retrievalEngine: synthesized
              ? "SutraDB v5.6.1 · Gemini"
              : "SutraDB v5.6.1",
            source: "sutradb",
            confidence: top.score,
            latencyMs,
            latency_ms: latencyMs,
          });
        }
      } catch {
        // Fall through cleanly to Tier 2 Supabase / Grounded KB
      }
    }

    // Tier 2: Gather context from live Supabase assistant_knowledge or static Grounded KB
    let activeKb: KnowledgeQnA[] = assistantKnowledgeBase;
    let usingSupabase = false;

    const hasSupabaseConfig = Boolean(
      process.env.NEXT_PUBLIC_SUPABASE_URL &&
        process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
    );

    if (hasSupabaseConfig) {
      try {
        const liveKnowledge = await getAssistantKnowledge();
        if (liveKnowledge && liveKnowledge.length > 0) {
          activeKb = liveKnowledge;
          usingSupabase = true;
        }
      } catch {
        // Fall through seamlessly to static Grounded KB
      }
    }

    // Synthesize with Gemini 2.5 Flash whenever GEMINI_API_KEY is present (even without SUTRADB_URL)
    if (geminiKey) {
      const startSynth = Date.now();
      const contextChunks = buildGroundedContextChunks(query, activeKb);
      const synthesized = await synthesizeGroundedAnswerWithGemini(
        query,
        contextChunks,
        geminiKey,
        3500
      );
      if (synthesized) {
        const synthLatency = Date.now() - startSynth;
        return NextResponse.json({
          answer: synthesized,
          retrievalEngine: usingSupabase
            ? "Gemini · Supabase KB"
            : "Gemini · Grounded KB",
          source: usingSupabase ? "gemini_supabase_kb" : "gemini_grounded_kb",
          confidence: 1.0,
          latencyMs: synthLatency,
          latency_ms: synthLatency,
        });
      }
    }

    // Tier 3 (or Gemini failure fallback): Deterministic matching against live Supabase or static Grounded KB
    const fallbackAnswer = queryDeterministicAssistant(query, activeKb);
    return NextResponse.json({
      answer: fallbackAnswer,
      retrievalEngine: usingSupabase ? "Supabase KB" : "Grounded KB",
      source: usingSupabase ? "supabase_kb" : "deterministic_fallback",
      confidence: 1.0,
      latencyMs: 0,
      latency_ms: 0,
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Internal server error";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
