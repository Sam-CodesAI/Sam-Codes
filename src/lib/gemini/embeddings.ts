/**
 * Shared zero-dependency Gemini embedding & chunk-grounded synthesis helpers.
 * Safe in both Next.js Node route handlers and standalone CLI scripts (zero Next server imports).
 */

export const DEFAULT_EMBEDDING_DIMENSION = 768;

const EMBEDDING_MODELS = ["text-embedding-004", "gemini-embedding-001"] as const;

export async function embedTextWithGemini(
  text: string,
  apiKey: string,
  timeoutMs = 1500
): Promise<number[] | null> {
  const cleanText = text.trim();
  if (!cleanText || !apiKey) return null;

  for (const model of EMBEDDING_MODELS) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), timeoutMs);
    try {
      const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${model}:embedContent?key=${encodeURIComponent(
        apiKey
      )}`;
      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: `models/${model}`,
          content: { parts: [{ text: cleanText }] },
          outputDimensionality: DEFAULT_EMBEDDING_DIMENSION,
        }),
        signal: controller.signal,
      });

      if (!res.ok) continue;

      const data = (await res.json()) as {
        embedding?: { values?: number[] };
      };
      const values = data.embedding?.values;
      if (Array.isArray(values) && values.length > 0) {
        return values;
      }
    } catch {
      // Try next embedding model or return null on timeout
    } finally {
      clearTimeout(timer);
    }
  }

  return null;
}

export async function synthesizeGroundedAnswerWithGemini(
  query: string,
  chunks: string[],
  apiKey: string,
  timeoutMs = 3500
): Promise<string | null> {
  if (!apiKey || chunks.length === 0) return null;

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);

  const contextBlock = chunks
    .slice(0, 3)
    .map((chunk, idx) => `[Chunk ${idx + 1}]\n${chunk}`)
    .join("\n\n");

  try {
    const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(
      apiKey
    )}`;

    const res = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        systemInstruction: {
          parts: [
            {
              text:
                "You are Ask Sam, the grounded technical assistant for Samarth Nimangre (SAM CODES / Sam-CodesAI). " +
                "Respond in 2 to 4 crisp, conversational, accurate sentences using ONLY the verified context chunks below. " +
                "Never invent numbers, benchmarks, endpoints, pricing, or mention discontinued projects (PinForge-AI, VaniEdge, AegisAgent). " +
                "If exact requested details are not in the context, state only what is verified and invite the user to /contact.",
            },
          ],
        },
        contents: [
          {
            role: "user",
            parts: [
              {
                text: `Context:\n${contextBlock}\n\nQuestion: ${query}`,
              },
            ],
          },
        ],
        generationConfig: {
          temperature: 0.2,
          maxOutputTokens: 280,
        },
      }),
      signal: controller.signal,
    });

    if (!res.ok) return null;

    const data = (await res.json()) as {
      candidates?: Array<{
        content?: { parts?: Array<{ text?: string }> };
      }>;
    };

    const text = data.candidates?.[0]?.content?.parts?.[0]?.text?.trim();
    return text || null;
  } catch {
    return null;
  } finally {
    clearTimeout(timer);
  }
}
