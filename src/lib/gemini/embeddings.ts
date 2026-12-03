/**
 * Shared zero-dependency Gemini embedding & chunk-grounded synthesis helpers.
 * Safe in both Next.js Node route handlers and standalone CLI scripts (zero Next server imports).
 */

export const DEFAULT_EMBEDDING_DIMENSION = 768;

const EMBEDDING_MODELS = ["gemini-embedding-001"] as const;
const SYNTHESIS_MODELS = [
  "gemini-3.5-flash-lite",
  "gemini-3.5-flash",
  "gemini-3.1-flash-lite",
  "gemini-flash-lite-latest",
  "gemini-2.5-flash",
] as const;

export async function embedTextWithGemini(
  text: string,
  apiKey: string,
  timeoutMs = 1500
): Promise<number[] | null> {
  const cleanText = text.trim();
  if (!cleanText || !apiKey) return null;

  const deadline = Date.now() + timeoutMs;

  for (const model of EMBEDDING_MODELS) {
    const remaining = deadline - Date.now();
    if (remaining <= 50) break;

    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), remaining);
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

      if (!res.ok) {
        console.warn(`[AskSam Gemini] embedContent (${model}) returned HTTP ${res.status}`);
        continue;
      }

      const data = (await res.json()) as {
        embedding?: { values?: number[] };
      };
      const values = data.embedding?.values;
      if (Array.isArray(values) && values.length > 0) {
        return values;
      }
    } catch (err) {
      const reason =
        err instanceof Error && err.name === "AbortError"
          ? `timeout after ${timeoutMs}ms`
          : err instanceof Error
            ? err.name
            : "network error";
      console.warn(`[AskSam Gemini] embedContent (${model}) failed (${reason})`);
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
  timeoutMs = 4500
): Promise<string | null> {
  if (!apiKey || chunks.length === 0) return null;

  const deadline = Date.now() + timeoutMs;
  const contextBlock = chunks
    .slice(0, 6)
    .map((chunk, idx) => `[Context ${idx + 1}]\n${chunk}`)
    .join("\n\n");

  for (const model of SYNTHESIS_MODELS) {
    const remaining = deadline - Date.now();
    if (remaining <= 100) break;

    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), remaining);

    try {
      const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${encodeURIComponent(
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
                  "Respond in 2 to 4 crisp, conversational, accurate sentences using ONLY the verified context blocks below. " +
                  "Synthesize multi-part questions cleanly across all relevant projects or capabilities. " +
                  "Never invent numbers, benchmarks, endpoints, pricing, or mention discontinued projects (PinForge-AI, VaniEdge, AegisAgent). " +
                  "If requested details are absent from the context, state only what is verified and invite the user to /contact.",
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
            maxOutputTokens: 320,
          },
        }),
        signal: controller.signal,
      });

      if (!res.ok) {
        let apiStatus = "";
        try {
          const errJson = (await res.json()) as {
            error?: { status?: string; message?: string };
          };
          apiStatus = errJson?.error?.status || errJson?.error?.message?.slice(0, 120) || "";
        } catch {
          // Ignore parse failures
        }
        console.warn(
          `[AskSam Gemini] generateContent (${model}) HTTP ${res.status}${
            apiStatus ? `: ${apiStatus}` : ""
          }`
        );
        continue;
      }

      const data = (await res.json()) as {
        candidates?: Array<{
          content?: { parts?: Array<{ text?: string }> };
        }>;
      };

      const text = data.candidates?.[0]?.content?.parts?.[0]?.text?.trim();
      if (!text) {
        console.warn(`[AskSam Gemini] generateContent (${model}) returned empty candidate text`);
        continue;
      }
      return text;
    } catch (err) {
      const reason =
        err instanceof Error && err.name === "AbortError"
          ? `timeout after ${timeoutMs}ms`
          : err instanceof Error
            ? err.name
            : "network error";
      console.warn(`[AskSam Gemini] generateContent (${model}) failed (${reason})`);
    } finally {
      clearTimeout(timer);
    }
  }

  return null;
}
