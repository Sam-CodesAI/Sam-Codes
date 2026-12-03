import { NextRequest, NextResponse } from "next/server";
import { SutraClient } from "@/lib/sutradb/client";
import {
  embedTextWithGemini,
  synthesizeGroundedAnswerWithGemini,
} from "@/lib/gemini/embeddings";
import { getAssistantKnowledge } from "@/lib/data-service";
import {
  queryDeterministicAssistant,
  assistantKnowledgeBase,
} from "@/data/assistantKnowledge";

export const runtime = "nodejs";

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

    // Tier 1: Live SutraDB v5.6.1 retrieval when SUTRADB_URL is configured
    const sutraUrl = process.env.SUTRADB_URL;
    if (sutraUrl) {
      try {
        const geminiKey = process.env.GEMINI_API_KEY?.trim() || "";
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
            retrievalEngine: "SutraDB v5.6.1",
            source: "sutradb",
            confidence: top.score,
            latencyMs,
            latency_ms: latencyMs,
          });
        }
      } catch {
        // Fall through cleanly to Tier 2 Supabase KB on timeout or unreachable SutraDB
      }
    }

    // Tier 2: Live Supabase assistant_knowledge so /admin/assistant edits take effect immediately
    const hasSupabaseConfig = Boolean(
      process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
    );
    if (hasSupabaseConfig) {
      try {
        const liveKnowledge = await getAssistantKnowledge();
        if (liveKnowledge && liveKnowledge.length > 0) {
          const answer = queryDeterministicAssistant(query, liveKnowledge);
          return NextResponse.json({
            answer,
            retrievalEngine: "Supabase KB",
            source: "supabase_kb",
            confidence: 1.0,
            latencyMs: 0,
            latency_ms: 0,
          });
        }
      } catch {
        // Fall through cleanly to Tier 3 static fallback
      }
    }

    // Tier 3: Static Local Grounded Knowledge Base Fallback
    const fallbackAnswer = queryDeterministicAssistant(query, assistantKnowledgeBase);
    return NextResponse.json({
      answer: fallbackAnswer,
      retrievalEngine: "Grounded KB",
      source: "deterministic_fallback",
      confidence: 1.0,
      latencyMs: 0,
      latency_ms: 0,
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Internal server error";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
