import { NextRequest, NextResponse } from "next/server";
import { SutraClient } from "@/lib/sutradb/client";
import { resolveGeminiApiKey } from "@/lib/gemini/client";
import {
  embedTextWithGemini,
  synthesizeGroundedAnswerWithGemini,
} from "@/lib/gemini/embeddings";
import { getAssistantKnowledge } from "@/lib/data-service";
import {
  queryDeterministicAssistant,
  retrieveTopKnowledgeMatches,
  mergeKnowledgeWithSupabase,
  assistantKnowledgeBase,
  type KnowledgeQnA,
} from "@/data/assistantKnowledge";
import { projectsData } from "@/data/projects";
import { servicesData } from "@/data/services";
import { profileData } from "@/data/profile";

export const runtime = "nodejs";

function buildGroundedContextChunks(
  query: string,
  mergedKb: KnowledgeQnA[]
): string[] {
  const matchedQa = retrieveTopKnowledgeMatches(query, mergedKb, 4).map(
    (item) => `Q: ${item.question}\nA: ${item.answer}`
  );

  const projectChunks = projectsData.map((p) => {
    const metrics = (p.metrics || [])
      .map((m) => `${m.label}: ${m.value}${m.evidenceNotes ? ` (${m.evidenceNotes})` : ""}`)
      .join(" | ");
    return `${p.title} (${p.version || p.status}, ${p.category}): ${p.punchyOutcome || p.shortDescription}\nResult: ${p.result}\nMetrics: ${metrics}\nRepo: ${p.githubUrl || ""}`;
  });

  const capabilitiesSummary = servicesData
    .map(
      (s) =>
        `${s.title} (${s.pricing?.turnaround || "Custom Scope"}): ${s.tagline} Deliverables: ${s.deliverables.join("; ")}`
    )
    .join("\n");

  const profileSummary = `${profileData.fullName} (${profileData.brandName} / Sam-CodesAI, ${profileData.location}): ${profileData.statementHeadline} ${profileData.statementDescription}`;

  return [
    ...matchedQa,
    `Verified Flagship Projects:\n${projectChunks.join("\n\n")}`,
    `Verified Capabilities & Services:\n${capabilitiesSummary}\n\nBuilder Identity:\n${profileSummary}`,
  ];
}

export async function POST(req: NextRequest) {
  const requestStart = Date.now();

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
      (await resolveGeminiApiKey().catch(() => null)) ||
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
            ? await synthesizeGroundedAnswerWithGemini(query, chunks, geminiKey, 4500)
            : null;

          const answer = synthesized || top.text;
          const totalLatencyMs =
            queryResult.latencyMs ?? Math.max(1, Date.now() - requestStart);

          return NextResponse.json({
            answer,
            retrievalEngine: synthesized
              ? "SutraDB v5.6.1 · Gemini"
              : "SutraDB v5.6.1",
            source: "sutradb",
            confidence: top.score,
            latencyMs: totalLatencyMs,
            latency_ms: totalLatencyMs,
          });
        }
      } catch {
        // Fall through cleanly to Tier 2 / Tier 3
      }
    }

    // Merge fresh code assistantKnowledgeBase (precedence) + any extra non-conflicting Supabase rows
    let mergedKb: KnowledgeQnA[] = assistantKnowledgeBase;
    const hasSupabaseConfig = Boolean(
      process.env.NEXT_PUBLIC_SUPABASE_URL &&
        process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
    );

    if (hasSupabaseConfig) {
      try {
        const liveKnowledge = await getAssistantKnowledge();
        if (liveKnowledge && liveKnowledge.length > 0) {
          mergedKb = mergeKnowledgeWithSupabase(assistantKnowledgeBase, liveKnowledge);
        }
      } catch {
        // Ignore Supabase error and continue with code assistantKnowledgeBase
      }
    }

    // Tier 2: Gemini 2.5 Flash synthesis whenever GEMINI_API_KEY is available
    if (geminiKey) {
      const contextChunks = buildGroundedContextChunks(query, mergedKb);
      const synthesized = await synthesizeGroundedAnswerWithGemini(
        query,
        contextChunks,
        geminiKey,
        4500
      );
      if (synthesized) {
        const latencyMs = Math.max(1, Date.now() - requestStart);
        return NextResponse.json({
          answer: synthesized,
          retrievalEngine: "Gemini · Grounded KB",
          source: "gemini_grounded_kb",
          confidence: 1.0,
          latencyMs,
          latency_ms: latencyMs,
        });
      }
    }

    // Tier 3: Deterministic KB fallback (always prioritizes fresh code assistantKnowledgeBase)
    const fallbackAnswer = queryDeterministicAssistant(query, mergedKb);
    const latencyMs = Math.max(1, Date.now() - requestStart);
    return NextResponse.json({
      answer: fallbackAnswer,
      retrievalEngine: "Grounded KB",
      source: "deterministic_fallback",
      confidence: 1.0,
      latencyMs,
      latency_ms: latencyMs,
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Internal server error";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
