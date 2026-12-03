import fs from "fs";
import path from "path";
import { registerHooks, stripTypeScriptTypes } from "node:module";
import { fileURLToPath, pathToFileURL } from "node:url";

import type { Project } from "../src/data/projects";
import type { ServiceOffering } from "../src/data/services";
import type { ProfileData } from "../src/data/profile";
import type { KnowledgeQnA } from "../src/data/assistantKnowledge";
import type { SocialLink } from "../src/data/socials";
import type { SutraDocumentInput } from "../src/lib/sutradb/client";

const COLLECTION_NAME = "portfolio_knowledge";

/**
 * Enable clean execution under Node 24 (`node scripts/sync-sutradb.ts`)
 * across extensionless relative TypeScript imports and `@/` aliases.
 */
registerHooks({
  resolve(specifier, context, nextResolve) {
    if (specifier.startsWith("@/")) {
      const target = path.resolve(process.cwd(), "src", specifier.slice(2));
      for (const candidate of [target, `${target}.ts`, `${target}.tsx`]) {
        if (fs.existsSync(candidate) && fs.statSync(candidate).isFile()) {
          return { url: pathToFileURL(candidate).href, shortCircuit: true };
        }
      }
    }

    if (
      (specifier.startsWith("./") || specifier.startsWith("../")) &&
      !path.extname(specifier) &&
      context.parentURL?.startsWith("file:")
    ) {
      const parentDir = path.dirname(fileURLToPath(context.parentURL));
      const base = path.resolve(parentDir, specifier);
      for (const candidate of [`${base}.ts`, `${base}.tsx`, path.join(base, "index.ts")]) {
        if (fs.existsSync(candidate) && fs.statSync(candidate).isFile()) {
          return { url: pathToFileURL(candidate).href, shortCircuit: true };
        }
      }
    }

    return nextResolve(specifier, context);
  },
  load(url, context, nextLoad) {
    if (url.startsWith("file:") && (url.endsWith(".ts") || url.endsWith(".tsx"))) {
      const source = fs.readFileSync(fileURLToPath(url), "utf-8");
      const stripped = stripTypeScriptTypes(source, { mode: "strip" });
      return { format: "module", source: stripped, shortCircuit: true };
    }
    return nextLoad(url, context);
  },
});

function loadLocalEnv(): void {
  for (const filename of [".env", ".env.local"]) {
    const filePath = path.resolve(process.cwd(), filename);
    if (!fs.existsSync(filePath)) continue;
    const content = fs.readFileSync(filePath, "utf-8");
    for (const line of content.split("\n")) {
      const trimmed = line.trim();
      if (!trimmed || trimmed.startsWith("#")) continue;
      const eqIdx = trimmed.indexOf("=");
      if (eqIdx <= 0) continue;
      const key = trimmed.slice(0, eqIdx).trim();
      const val = trimmed.slice(eqIdx + 1).trim().replace(/^["']|["']$/g, "");
      if (!process.env[key]) {
        process.env[key] = val;
      }
    }
  }
}

export interface SyncChunk {
  id: string;
  text: string;
  metadata: Record<string, unknown>;
}

export function buildKnowledgeChunks(sources: {
  projectsData: Project[];
  servicesData: ServiceOffering[];
  profileData: ProfileData;
  assistantKnowledgeBase: KnowledgeQnA[];
  socialsData: SocialLink[];
  CONTACT_CONFIG: Record<string, unknown>;
}): SyncChunk[] {
  const {
    projectsData,
    servicesData,
    profileData,
    assistantKnowledgeBase,
    socialsData,
    CONTACT_CONFIG,
  } = sources;

  const chunks: SyncChunk[] = [];

  // 1. Profile summary & why work with Sam
  chunks.push({
    id: "portfolio_profile_summary",
    text: [
      `${profileData.fullName} (${profileData.brandName}) — ${profileData.title}. Location: ${profileData.location}.`,
      profileData.statementHeadline,
      profileData.statementDescription,
      ...profileData.aboutStory,
      `Core Tags: ${profileData.identityTags.join(", ")}.`,
    ].join("\n\n"),
    metadata: { category: "profile", slug: "summary" },
  });

  profileData.whyWorkWithMe.forEach((item, idx) => {
    chunks.push({
      id: `portfolio_profile_why_${idx + 1}`,
      text: `${item.title} (${item.tag}): ${item.description}`,
      metadata: { category: "profile", slug: `why-${idx + 1}` },
    });
  });

  // 2. Projects overview + verified metrics/architecture chunks
  for (const proj of projectsData) {
    const destText = (proj.liveDestinations || [])
      .map((d) => `${d.label}: ${d.href} (${d.detail})`)
      .join(" | ");

    chunks.push({
      id: `portfolio_project_${proj.slug}`,
      text: [
        `${proj.title} (${proj.version || proj.status}, ${proj.category}): ${proj.punchyOutcome || proj.shortDescription}`,
        proj.fullDescription,
        `Problem: ${proj.problem}`,
        `Approach: ${proj.approach}`,
        `Result: ${proj.result}`,
        `Stack: ${[...proj.technologies, ...proj.tools].join(", ")}`,
        proj.githubUrl ? `GitHub: ${proj.githubUrl}` : "",
        destText ? `Destinations: ${destText}` : "",
      ]
        .filter(Boolean)
        .join("\n"),
      metadata: { category: "project", slug: proj.slug, version: proj.version || "" },
    });

    const metricLines = (proj.metrics || [])
      .map((m) => `${m.label}: ${m.value}${m.evidenceNotes ? ` (${m.evidenceNotes})` : ""}`)
      .join(" | ");
    const stageLines = (proj.architecturePipeline || [])
      .map((s) => `${s.title} (${s.role}): ${s.detail}`)
      .join(" | ");

    chunks.push({
      id: `portfolio_project_${proj.slug}_telemetry`,
      text: [
        `${proj.title} ${proj.version || ""} Benchmarks & Architecture`,
        metricLines ? `Verified Metrics: ${metricLines}` : "",
        stageLines ? `Pipeline: ${stageLines}` : "",
        `Takeaway: ${proj.lessons}`,
      ]
        .filter(Boolean)
        .join("\n"),
      metadata: { category: "project_telemetry", slug: proj.slug },
    });
  }

  // 3. Services / Capabilities
  for (const svc of servicesData) {
    chunks.push({
      id: `portfolio_service_${svc.id.replace(/[^a-z0-9_]/gi, "_")}`,
      text: [
        `${svc.title} (${svc.pricing?.turnaround || "Custom Scope"}): ${svc.tagline}`,
        svc.description,
        `Deliverables: ${svc.deliverables.join("; ")}`,
        svc.idealFor ? `Ideal for: ${svc.idealFor}` : "",
      ]
        .filter(Boolean)
        .join("\n"),
      metadata: { category: "service", serviceId: svc.id },
    });
  }

  // 4. Grounded Q&A knowledge pairs
  for (const qa of assistantKnowledgeBase) {
    chunks.push({
      id: `portfolio_qa_${qa.id.replace(/[^a-z0-9_]/gi, "_")}`,
      text: `Q: ${qa.question}\nA: ${qa.answer}`,
      metadata: {
        category: "qa",
        qaId: qa.id,
        keywords: qa.keywords,
      },
    });
  }

  // 5. Direct socials & contact channels
  const socialLines = socialsData
    .map((s) => `${s.platform}: ${s.handleOrLabel} (${s.url})`)
    .join(" | ");
  chunks.push({
    id: "portfolio_socials_contact",
    text: [
      `Contact Samarth Nimangre (SAM CODES / Sam-CodesAI):`,
      `Email: ${String(CONTACT_CONFIG.EMAIL_ADDRESS || "")}`,
      `15-Min Call: ${String(CONTACT_CONFIG.CAL_URL || "")}`,
      `Telegram: ${String(CONTACT_CONFIG.TELEGRAM_PERSONAL_HANDLE || "")} (${String(CONTACT_CONFIG.TELEGRAM_PERSONAL_URL || "")})`,
      `Freelancer: ${String(CONTACT_CONFIG.FREELANCER_URL || "")}`,
      `Channels: ${socialLines}`,
    ].join("\n"),
    metadata: { category: "contact" },
  });

  return chunks;
}

async function main(): Promise<void> {
  loadLocalEnv();
  const dryRun = process.argv.includes("--dry-run");

  const [
    { projectsData },
    { servicesData },
    { profileData },
    { assistantKnowledgeBase },
    { socialsData, CONTACT_CONFIG },
    { SutraClient },
    { embedTextWithGemini, DEFAULT_EMBEDDING_DIMENSION },
  ] = await Promise.all([
    import("../src/data/projects"),
    import("../src/data/services"),
    import("../src/data/profile"),
    import("../src/data/assistantKnowledge"),
    import("../src/data/socials"),
    import("../src/lib/sutradb/client"),
    import("../src/lib/gemini/embeddings"),
  ]);

  const chunks = buildKnowledgeChunks({
    projectsData,
    servicesData,
    profileData,
    assistantKnowledgeBase,
    socialsData,
    CONTACT_CONFIG,
  });

  if (dryRun) {
    console.log(
      `[sync-sutradb --dry-run] Generated ${chunks.length} deterministic chunks for collection '${COLLECTION_NAME}':`
    );
    for (const chunk of chunks) {
      console.log(
        `  - ${chunk.id} (${chunk.text.length} chars, category=${String(chunk.metadata.category)})`
      );
    }
    return;
  }

  const sutraUrl = process.env.SUTRADB_URL?.trim();
  const adminKey =
    process.env.SUTRA_API_KEY?.trim() || process.env.SUTRADB_API_KEY?.trim();
  const geminiKey = process.env.GEMINI_API_KEY?.trim();

  if (!sutraUrl) {
    console.error("Missing SUTRADB_URL environment variable.");
    process.exit(1);
  }
  if (!adminKey) {
    console.error("Missing SUTRA_API_KEY (or SUTRADB_API_KEY) admin/write key.");
    process.exit(1);
  }
  if (!geminiKey) {
    console.error(
      "Missing GEMINI_API_KEY (required to compute dense vectors for SutraDB v5.6.1 upsert)."
    );
    process.exit(1);
  }

  const client = new SutraClient({
    baseUrl: sutraUrl,
    apiKey: adminKey,
    timeoutMs: 15000,
  });

  try {
    await client.createCollection({
      name: COLLECTION_NAME,
      dimension: DEFAULT_EMBEDDING_DIMENSION,
      metric: "cosine",
      enable_wal: true,
    });
    console.log(`[sync-sutradb] Created collection '${COLLECTION_NAME}'.`);
  } catch (err) {
    const msg = err instanceof Error ? err.message : String(err);
    if (msg.includes("409") || msg.toLowerCase().includes("already exists")) {
      console.log(`[sync-sutradb] Collection '${COLLECTION_NAME}' already exists.`);
    } else {
      throw err;
    }
  }

  const documents: SutraDocumentInput[] = [];
  for (const chunk of chunks) {
    const vector = await embedTextWithGemini(chunk.text, geminiKey, 8000);
    if (!vector) {
      throw new Error(`Failed to compute embedding vector for chunk '${chunk.id}'.`);
    }
    documents.push({
      id: chunk.id,
      vector,
      text: chunk.text,
      metadata: chunk.metadata,
    });
  }

  const upsertRes = await client.upsert(COLLECTION_NAME, documents);
  console.log(
    `[sync-sutradb] Upserted ${upsertRes.upserted} chunks (collection total_count=${upsertRes.total_count}).`
  );

  await client.save(COLLECTION_NAME);
  console.log(`[sync-sutradb] Saved collection '${COLLECTION_NAME}' snapshot cleanly.`);
}

const isEntrypoint =
  typeof process !== "undefined" &&
  Array.isArray(process.argv) &&
  process.argv[1] &&
  path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);

if (isEntrypoint) {
  main().catch((err) => {
    console.error("[sync-sutradb] Sync failed:", err);
    process.exit(1);
  });
}
