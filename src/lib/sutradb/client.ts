/**
 * SutraDB Zero-Dependency TypeScript Client (v5.6.1)
 * Matches upstream Sam-CodesAI/SutraDB `src/grpc/http_bridge.rs`, `src/grpc/auth.rs`,
 * and `bindings/node/client.js` HTTP bridge contracts.
 */

export interface SutraClientConfig {
  baseUrl?: string;
  apiKey?: string;
  timeoutMs?: number;
}

export interface SutraCreateCollectionParams {
  name: string;
  dimension: number;
  metric?: "cosine" | "euclidean" | "dot";
  enable_wal?: boolean;
}

export type SutraSparseVectorInput =
  | Record<string, number>
  | { indices: number[]; values: number[] };

export interface SutraDocumentInput {
  id?: string;
  vector: number[];
  text?: string;
  metadata?: Record<string, unknown>;
  namespace?: string;
  sparse_vector?: SutraSparseVectorInput;
  colbert_tokens?: number[][];
}

export interface SutraQueryOptions {
  text?: string;
  vector?: number[];
  sparse_vector?: SutraSparseVectorInput;
  colbert_tokens?: number[][];
  namespace?: string;
  filter?: Record<string, unknown>;
  top_k?: number;
  hybrid?: boolean;
  alpha?: number;
  rrf_constant?: number;
  dense_weight?: number;
  bm25_weight?: number;
  sparse_weight?: number;
  colbert_weight?: number;
  use_ann?: boolean;
}

export interface SutraQueryResultItem {
  id: string;
  score: number;
  text?: string;
  metadata?: Record<string, unknown>;
  dense_score?: number;
  bm25_score?: number;
  sparse_score?: number;
  colbert_score?: number;
  namespace?: string | null;
}

export interface SutraQueryResponse {
  count: number;
  results: SutraQueryResultItem[];
  latencyMs?: number;
  latency_micros?: number;
  latency_ms?: number;
}

export interface SutraHealthResponse {
  status: string;
  version: string;
  collections: string[];
  uptime_seconds?: number;
}

export interface SutraCollectionStats {
  name?: string;
  count?: number;
  dimension?: number;
  wal_records?: number;
  is_dirty?: boolean;
  [key: string]: unknown;
}

function validateAndNormalizeUrl(raw: string): string {
  const cleaned = raw.trim().replace(/\/+$/, "");
  let parsed: URL;
  try {
    parsed = new URL(cleaned);
  } catch {
    throw new Error(`[SutraClient] Invalid baseUrl: ${raw}`);
  }
  if (parsed.protocol !== "http:" && parsed.protocol !== "https:") {
    throw new Error(
      `[SutraClient] Unsupported protocol '${parsed.protocol}'; expected http: or https:`
    );
  }
  return cleaned;
}

function validateDocumentsWithVectors(
  documents: SutraDocumentInput[],
  action: "insert" | "upsert"
): SutraDocumentInput[] {
  if (!Array.isArray(documents) || documents.length === 0) {
    throw new Error(`[SutraClient] ${action} requires a non-empty documents array`);
  }
  for (let i = 0; i < documents.length; i++) {
    const doc = documents[i];
    if (!doc || !Array.isArray(doc.vector) || doc.vector.length === 0) {
      throw new Error(
        `[SutraClient] Document at index ${i} (${doc?.id || "unnamed"}) is missing a non-empty 'vector' array required by SutraDB v5.6.1`
      );
    }
  }
  return documents;
}

export class SutraClient {
  private readonly baseUrl: string;
  private readonly apiKey?: string;
  private readonly timeoutMs: number;

  constructor(config: SutraClientConfig = {}) {
    let resolvedUrl = config.baseUrl;
    if (!resolvedUrl && typeof process !== "undefined" && process.env?.SUTRADB_URL) {
      resolvedUrl = process.env.SUTRADB_URL;
    }
    this.baseUrl = validateAndNormalizeUrl(resolvedUrl || "http://localhost:8765");
    this.apiKey =
      config.apiKey ||
      (typeof process !== "undefined" ? process.env?.SUTRADB_API_KEY : undefined);
    this.timeoutMs = config.timeoutMs ?? 3000;
  }

  private async request<T>(
    endpoint: string,
    options: RequestInit = {}
  ): Promise<T> {
    const url = `${this.baseUrl}${endpoint.startsWith("/") ? "" : "/"}${endpoint}`;
    const controller = new AbortController();
    const timeoutTimer = setTimeout(() => controller.abort(), this.timeoutMs);

    const headers: Record<string, string> = {
      Accept: "application/json",
      ...(options.headers as Record<string, string> | undefined),
    };

    if (this.apiKey) {
      headers["Authorization"] = `Bearer ${this.apiKey}`;
      headers["X-API-Key"] = this.apiKey;
    }

    try {
      const response = await fetch(url, {
        ...options,
        headers,
        signal: controller.signal,
      });

      if (!response.ok) {
        let errorDetail = `HTTP ${response.status} ${response.statusText}`;
        try {
          const errJson = (await response.json()) as Record<string, unknown>;
          if (errJson && typeof errJson === "object") {
            const detail = errJson["detail"] || errJson["error"] || errJson["message"];
            if (typeof detail === "string") {
              errorDetail = detail;
            }
          }
        } catch {
          // Non-JSON error body fallback
        }
        throw new Error(`[SutraClient] Request failed (${response.status}): ${errorDetail}`);
      }

      return (await response.json()) as T;
    } finally {
      clearTimeout(timeoutTimer);
    }
  }

  public async health(): Promise<SutraHealthResponse> {
    return this.request<SutraHealthResponse>("/health", { method: "GET" });
  }

  public async listCollections(): Promise<{
    collections: SutraCollectionStats[];
    names: string[];
  }> {
    const data = await this.request<{ collections: Array<SutraCollectionStats | string> }>(
      "/collections",
      { method: "GET" }
    );
    const raw = Array.isArray(data?.collections) ? data.collections : [];
    const collections: SutraCollectionStats[] = raw.map((item) =>
      typeof item === "string" ? { name: item } : item
    );
    const names = collections
      .map((c) => c.name)
      .filter((n): n is string => typeof n === "string" && n.length > 0);
    return { collections, names };
  }

  public async stats(collectionName: string): Promise<SutraCollectionStats> {
    return this.request<SutraCollectionStats>(
      `/collections/${encodeURIComponent(collectionName)}/stats`,
      { method: "GET" }
    );
  }

  public async createCollection(
    params: SutraCreateCollectionParams
  ): Promise<{ message: string; stats: Record<string, unknown> }> {
    return this.request<{ message: string; stats: Record<string, unknown> }>(
      "/collections",
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(params),
      }
    );
  }

  public async insert(
    collectionName: string,
    documents: SutraDocumentInput[]
  ): Promise<{ inserted: number; total_count: number }> {
    validateDocumentsWithVectors(documents, "insert");
    return this.request<{ inserted: number; total_count: number }>(
      `/collections/${encodeURIComponent(collectionName)}/insert`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ documents }),
      }
    );
  }

  public async upsert(
    collectionName: string,
    documents: SutraDocumentInput[]
  ): Promise<{ upserted: number; total_count: number }> {
    validateDocumentsWithVectors(documents, "upsert");
    return this.request<{ upserted: number; total_count: number }>(
      `/collections/${encodeURIComponent(collectionName)}/upsert`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ documents }),
      }
    );
  }

  public async patchMetadata(
    collectionName: string,
    docId: string,
    metadata: Record<string, unknown>
  ): Promise<{ updated: boolean; message: string }> {
    return this.request<{ updated: boolean; message: string }>(
      `/collections/${encodeURIComponent(collectionName)}/documents/${encodeURIComponent(docId)}/metadata`,
      {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ metadata }),
      }
    );
  }

  public async delete(
    collectionName: string,
    ids: string | string[]
  ): Promise<{ deleted: number; message: string }> {
    const idList = Array.isArray(ids) ? ids : [ids];
    return this.request<{ deleted: number; message: string }>(
      `/collections/${encodeURIComponent(collectionName)}/documents`,
      {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ids: idList }),
      }
    );
  }

  public async save(collectionName: string): Promise<Record<string, unknown>> {
    return this.request<Record<string, unknown>>(
      `/collections/${encodeURIComponent(collectionName)}/save`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({}),
      }
    );
  }

  public async query(
    collectionName: string,
    options: SutraQueryOptions
  ): Promise<SutraQueryResponse> {
    const raw = await this.request<SutraQueryResponse>(
      `/collections/${encodeURIComponent(collectionName)}/query`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(options),
      }
    );

    const latencyMs =
      typeof raw.latency_micros === "number"
        ? Number((raw.latency_micros / 1000).toFixed(2))
        : typeof raw.latency_ms === "number"
          ? raw.latency_ms
          : undefined;

    return {
      count: raw.count ?? (Array.isArray(raw.results) ? raw.results.length : 0),
      results: Array.isArray(raw.results) ? raw.results : [],
      latencyMs,
      latency_micros: raw.latency_micros,
      latency_ms: latencyMs,
    };
  }
}
