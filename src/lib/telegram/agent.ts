import {
  getAssistantKnowledge,
  createInquiry,
  logAuditAction,
  Inquiry,
} from "@/lib/data-service";
import { servicesData } from "@/data/services";
import { notifyAdminOnTelegram } from "@/lib/telegram/client";
import { CONTACT_CONFIG } from "@/data/socials";
import { resolveGeminiApiKey } from "@/lib/gemini/client";
import { executeGeminiTurn } from "@/lib/telegram/gemini-agent";
import { createAdminClient } from "@/lib/supabase/admin";

export type ConversationPhase = "INITIAL" | "DISCOVERY" | "QUALIFICATION" | "CONFIRMED";

export interface LeadDraft {
  name?: string;
  handleOrEmail?: string;
  serviceRequested?: string;
  problemBrief?: string;
  timeline?: string;
  estimatedScope?: string;
}

export interface TelegramSession {
  chatId: string;
  username?: string;
  firstName?: string;
  lastName?: string;
  phase: ConversationPhase;
  messagesCount: number;
  leadDraft: LeadDraft;
  lastActiveAt: number;
  inquiryId?: string;
  history: Array<{ role: "user" | "model"; text: string }>;
}

export interface AgentTurnResult {
  replyText: string;
  phase: ConversationPhase;
  leadDraft: LeadDraft;
  leadQualified: boolean;
  inquiryCreated?: Inquiry;
  latencyMs: number;
}

export interface UserContext {
  username?: string;
  firstName?: string;
  lastName?: string;
}

// Local in-memory cache/fallback when Supabase is unconfigured or offline
const sessionStore = new Map<string, TelegramSession>();
const SESSION_TTL_MS = 2 * 60 * 60 * 1000;

interface StoredLeadDraft extends LeadDraft {
  _inquiryId?: string;
  _history?: Array<{ role: "user" | "model"; text: string }>;
}

function buildFreshLeadDraft(context?: UserContext): LeadDraft {
  return {
    name: context?.firstName
      ? `${context.firstName}${context.lastName ? ` ${context.lastName}` : ""}`
      : undefined,
    handleOrEmail: context?.username ? `@${context.username}` : undefined,
  };
}

/**
 * Persist session state cleanly to Supabase `telegram_sessions` (and local fallback cache).
 */
export async function saveSession(session: TelegramSession): Promise<void> {
  session.lastActiveAt = Date.now();
  sessionStore.set(session.chatId, session);

  try {
    const supabase = createAdminClient();
    if (!supabase) return;

    const storedDraft: StoredLeadDraft = {
      ...session.leadDraft,
      _inquiryId: session.inquiryId,
      _history: (session.history || []).slice(-12),
    };

    const { error } = await supabase.from("telegram_sessions").upsert(
      {
        chat_id: session.chatId,
        username: session.username || null,
        first_name: session.firstName || null,
        last_name: session.lastName || null,
        phase: session.phase,
        messages_count: session.messagesCount,
        lead_draft: storedDraft,
        last_active_at: new Date(session.lastActiveAt).toISOString(),
      },
      { onConflict: "chat_id" }
    );

    if (error) {
      console.warn("[Telegram Session] Supabase upsert warning:", error.message);
    }
  } catch (err) {
    console.warn("[Telegram Session] Failed to persist session to Supabase:", err);
  }
}

/**
 * Retrieve or initialize a durable conversation session for a given chat ID.
 */
export async function getOrCreateSession(
  chatId: string | number,
  context?: UserContext
): Promise<TelegramSession> {
  const key = String(chatId);
  const now = Date.now();

  try {
    const supabase = createAdminClient();
    if (supabase) {
      const { data } = await supabase
        .from("telegram_sessions")
        .select("*")
        .eq("chat_id", key)
        .maybeSingle();

      if (data) {
        const lastActiveMs = data.last_active_at ? new Date(data.last_active_at).getTime() : 0;
        if (now - lastActiveMs < SESSION_TTL_MS) {
          const rawDraft = (data.lead_draft && typeof data.lead_draft === "object"
            ? data.lead_draft
            : {}) as StoredLeadDraft;
          const { _inquiryId, _history, ...leadDraft } = rawDraft;

          const restored: TelegramSession = {
            chatId: key,
            username: context?.username || data.username || undefined,
            firstName: context?.firstName || data.first_name || undefined,
            lastName: context?.lastName || data.last_name || undefined,
            phase: (data.phase as ConversationPhase) || "INITIAL",
            messagesCount: typeof data.messages_count === "number" ? data.messages_count : 0,
            leadDraft,
            lastActiveAt: now,
            inquiryId: typeof _inquiryId === "string" ? _inquiryId : undefined,
            history: Array.isArray(_history) ? _history : [],
          };

          sessionStore.set(key, restored);
          return restored;
        }
      }
    }
  } catch (err) {
    console.warn("[Telegram Session] Supabase load fallback:", err);
  }

  const existing = sessionStore.get(key);
  if (existing && now - existing.lastActiveAt < SESSION_TTL_MS) {
    existing.lastActiveAt = now;
    if (context?.username && !existing.username) existing.username = context.username;
    if (context?.firstName && !existing.firstName) existing.firstName = context.firstName;
    if (!existing.history) existing.history = [];
    return existing;
  }

  const newSession: TelegramSession = {
    chatId: key,
    username: context?.username,
    firstName: context?.firstName,
    lastName: context?.lastName,
    phase: "INITIAL",
    messagesCount: 0,
    leadDraft: buildFreshLeadDraft(context),
    lastActiveAt: now,
    history: [],
  };

  sessionStore.set(key, newSession);
  return newSession;
}

/**
 * Reset a session (used for admin testing or user /reset commands).
 */
export async function resetSession(chatId: string | number): Promise<void> {
  const key = String(chatId);
  sessionStore.delete(key);

  try {
    const supabase = createAdminClient();
    if (supabase) {
      await supabase.from("telegram_sessions").delete().eq("chat_id", key);
    }
  } catch (err) {
    console.warn("[Telegram Session] Failed to delete Supabase session:", err);
  }
}

/**
 * Get the count of active sessions in the last 2 hours.
 */
export async function getActiveSessionCount(): Promise<number> {
  const cutoffIso = new Date(Date.now() - SESSION_TTL_MS).toISOString();
  try {
    const supabase = createAdminClient();
    if (supabase) {
      const { count, error } = await supabase
        .from("telegram_sessions")
        .select("chat_id", { count: "exact", head: true })
        .gte("last_active_at", cutoffIso);
      if (!error && typeof count === "number") {
        return count;
      }
    }
  } catch {
    // Fall back to local cache count
  }

  const now = Date.now();
  let active = 0;
  for (const session of sessionStore.values()) {
    if (now - session.lastActiveAt < SESSION_TTL_MS) {
      active++;
    }
  }
  return active;
}

/**
 * Extract email address from input text.
 */
export function extractEmail(text: string): string | undefined {
  const emailRegex = /\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}\b/;
  const match = text.match(emailRegex);
  return match ? match[0].trim() : undefined;
}

/**
 * Extract Telegram handle or social handle from input text.
 */
export function extractHandle(text: string): string | undefined {
  const handleRegex = /(?:^|\s)@([a-zA-Z0-9_]{3,32})\b/;
  const match = text.match(handleRegex);
  return match ? `@${match[1]}` : undefined;
}

/**
 * Extract timeline signals from text.
 */
export function extractTimeline(text: string): string | undefined {
  const lower = text.toLowerCase();
  if (lower.includes("asap") || lower.includes("immediately") || lower.includes("urgent")) {
    return "ASAP / Immediate priority";
  }
  const weekMatch = text.match(/(\d+)\s*(?:-|to)?\s*(\d*)\s*weeks?/i);
  if (weekMatch) {
    return weekMatch[0].trim();
  }
  const monthMatch = text.match(/(\d+)\s*(?:-|to)?\s*(\d*)\s*months?/i);
  if (monthMatch) {
    return monthMatch[0].trim();
  }
  if (lower.includes("next week")) return "Next week";
  if (lower.includes("this month")) return "This month";
  if (lower.includes("end of month")) return "End of month";
  return undefined;
}

/**
 * Extract prospect's stated name if explicitly introduced.
 */
export function extractStatedName(text: string): string | undefined {
  const patterns = [
    /(?:my name is|i am|i'm|this is)\s+([A-Z][a-z]+(?:\s+[A-Z][a-z]+)?)/i,
    /(?:call me)\s+([A-Z][a-z]+)/i,
  ];
  for (const pattern of patterns) {
    const match = text.match(pattern);
    if (match && match[1]) {
      return match[1].trim();
    }
  }
  return undefined;
}

/**
 * Match user request against verified Sam-CodesAI capabilities in src/data/services.ts.
 */
export function matchService(text: string): { title: string; tagline: string; deliverables: string[] } {
  const lower = text.toLowerCase();

  if (
    lower.includes("vector") ||
    lower.includes("search") ||
    lower.includes("sutradb") ||
    lower.includes("rust") ||
    lower.includes("grpc") ||
    lower.includes("bm25") ||
    lower.includes("hnsw") ||
    lower.includes("backend")
  ) {
    return servicesData[1];
  }

  if (
    lower.includes("bot") ||
    lower.includes("chat") ||
    lower.includes("assistant") ||
    lower.includes("agent") ||
    lower.includes("automat") ||
    lower.includes("workflow") ||
    lower.includes("webhook") ||
    lower.includes("crm") ||
    lower.includes("rag") ||
    lower.includes("cal")
  ) {
    return servicesData[0];
  }

  if (
    lower.includes("website") ||
    lower.includes("web app") ||
    lower.includes("next.js") ||
    lower.includes("react") ||
    lower.includes("dashboard") ||
    lower.includes("portal") ||
    lower.includes("supabase") ||
    lower.includes("mvp")
  ) {
    return servicesData[2];
  }

  if (
    lower.includes("docker") ||
    lower.includes("ci/cd") ||
    lower.includes("devops") ||
    lower.includes("deploy") ||
    lower.includes("github action") ||
    lower.includes("container")
  ) {
    return servicesData[3];
  }

  return {
    title: "Custom System Engineering",
    tagline: "Bespoke automation, retrieval systems, and full-stack software",
    deliverables: [
      "Architecture scoping and technical feasibility analysis",
      "Production-grade Rust / TypeScript / Next.js / Supabase execution",
      "End-to-end testing and verified deliverables",
    ],
  };
}

/**
 * Check if the input message is a question directly about Samarth,
 * his background, benchmarks, tech stack, or philosophy.
 */
async function checkAssistantKnowledge(text: string): Promise<string | null> {
  const lower = text.toLowerCase().trim();

  // Do not hijack project build requests into FAQ answers
  if (
    (lower.includes("need") ||
      lower.includes("want") ||
      lower.includes("build") ||
      lower.includes("hire") ||
      lower.includes("looking for")) &&
    text.split(/\s+/).length > 5
  ) {
    return null;
  }

  const knowledge = await getAssistantKnowledge();
  let bestMatch = null;
  let highestScore = 0;

  for (const item of knowledge) {
    let score = 0;
    for (const kw of item.keywords) {
      if (lower.includes(kw.toLowerCase())) {
        score += kw.length;
      }
    }
    if (score > highestScore) {
      highestScore = score;
      bestMatch = item;
    }
  }

  if (bestMatch && highestScore >= 4) {
    return bestMatch.answer;
  }

  return null;
}

/**
 * Main AI Agent Reasoning Engine.
 * Processes multi-turn conversation, grounds against real portfolio capabilities,
 * extracts lead entities, persists session in Supabase, and inserts qualified inquiries.
 */
export async function executeAgentTurn(
  chatId: string | number,
  incomingText: string,
  context?: UserContext
): Promise<AgentTurnResult> {
  const startTime = Date.now();
  const session = await getOrCreateSession(chatId, context);

  const raw = incomingText.trim();
  const lower = raw.toLowerCase();

  // 1. Check for command resets or starts (clears prior inquiryId and turn counter cleanly)
  if (lower === "/start" || lower === "/restart" || lower === "/reset") {
    session.phase = "INITIAL";
    session.messagesCount = 0;
    session.inquiryId = undefined;
    session.history = [];
    session.leadDraft = buildFreshLeadDraft(context);
  }

  session.messagesCount += 1;

  // 2. Check for Google Gemini Intelligence if configured
  const geminiApiKey = await resolveGeminiApiKey();
  if (geminiApiKey) {
    try {
      const geminiResult = await executeGeminiTurn(session, raw, context);
      return geminiResult;
    } catch (geminiError) {
      console.warn(
        "[Telegram Agent] Gemini intelligence unavailable or timed out. Falling back to deterministic engine:",
        geminiError
      );
    }
  }

  // 3. Extract entities greedily across all turns (Deterministic Fallback)
  const extractedEmail = extractEmail(raw);
  const extractedHandle = extractHandle(raw);
  const extractedTimeline = extractTimeline(raw);
  const extractedName = extractStatedName(raw);

  if (extractedEmail) session.leadDraft.handleOrEmail = extractedEmail;
  else if (
    extractedHandle &&
    !session.leadDraft.handleOrEmail?.includes("@") &&
    !session.leadDraft.handleOrEmail?.includes(".")
  ) {
    session.leadDraft.handleOrEmail = extractedHandle;
  }

  if (extractedTimeline) session.leadDraft.timeline = extractedTimeline;
  if (extractedName) session.leadDraft.name = extractedName;

  // 4. Answer grounded FAQ queries on any non-command turn when applicable
  const faqAnswer = !raw.startsWith("/") ? await checkAssistantKnowledge(raw) : null;
  if (faqAnswer && session.phase !== "CONFIRMED") {
    const replyText = `${faqAnswer}\n\nWant to build or automate something right now? Tell me your project brief or book a 15-min call: ${CONTACT_CONFIG.CAL_URL}`;
    if (session.phase === "INITIAL") {
      session.phase = "DISCOVERY";
    }
    session.history.push({ role: "user", text: raw });
    session.history.push({ role: "model", text: replyText });
    await saveSession(session);

    return {
      replyText,
      phase: session.phase,
      leadDraft: session.leadDraft,
      leadQualified: false,
      latencyMs: Date.now() - startTime,
    };
  }

  // 5. Multi-Turn State Machine Execution
  let replyText = "";
  let leadQualified = false;
  let inquiryCreated: Inquiry | undefined = undefined;

  switch (session.phase) {
    case "INITIAL": {
      const greetingName = session.leadDraft.name || (session.firstName ? session.firstName : "there");
      replyText =
        `Hey ${greetingName} — I'm Samarth's AI Qualifier for SAM CODES.\n\n` +
        `Samarth builds AI agents & workflows, Rust/Python/Node retrieval backends, Next.js web platforms, and lean Docker/CI automation.\n\n` +
        `What are you looking to build or automate?`;
      session.phase = "DISCOVERY";
      break;
    }

    case "DISCOVERY": {
      const matched = matchService(raw);
      session.leadDraft.serviceRequested = matched.title;
      session.leadDraft.problemBrief = raw;

      const hasContact = !!session.leadDraft.handleOrEmail;
      const hasTimeline = !!session.leadDraft.timeline;

      if (hasContact && hasTimeline && !session.inquiryId) {
        leadQualified = true;
        inquiryCreated = await createInquiry({
          name: session.leadDraft.name || session.firstName || `@${session.username || "telegram_user"}`,
          email:
            session.leadDraft.handleOrEmail?.includes("@") &&
            !session.leadDraft.handleOrEmail.startsWith("@")
              ? session.leadDraft.handleOrEmail
              : undefined,
          contactMethod: `Telegram (@${session.username || "direct_client"})${
            session.leadDraft.handleOrEmail ? ` / ${session.leadDraft.handleOrEmail}` : ""
          }`,
          serviceRequested: session.leadDraft.serviceRequested,
          message:
            `[TELEGRAM AGENT INTAKE - COMPREHENSIVE]\n` +
            `• Capability: ${session.leadDraft.serviceRequested}\n` +
            `• Brief: ${session.leadDraft.problemBrief}\n` +
            `• Target Timeline: ${session.leadDraft.timeline}\n` +
            `• Telegram Chat ID: ${session.chatId}`,
        });

        await Promise.allSettled([
          logAuditAction("TELEGRAM_LEAD_CAPTURED", "INQUIRY", inquiryCreated.id, "telegram-agent", {
            chatId: session.chatId,
            service: session.leadDraft.serviceRequested,
          }),
          notifyAdminOnTelegram({
            id: inquiryCreated.id,
            name: inquiryCreated.name,
            service: inquiryCreated.serviceRequested,
            contact: inquiryCreated.contactMethod,
            brief: session.leadDraft.problemBrief || raw,
          }),
        ]);

        session.inquiryId = inquiryCreated.id;
        session.phase = "CONFIRMED";

        replyText =
          `Project brief logged to Samarth's Command Center (#${inquiryCreated.id.slice(-6)}).\n\n` +
          `• Track: ${session.leadDraft.serviceRequested}\n` +
          `• Timeline: ${session.leadDraft.timeline}\n` +
          `• Contact: ${session.leadDraft.handleOrEmail || `@${session.username || "telegram"}`}\n\n` +
          `Book a 15-minute architecture call anytime: ${CONTACT_CONFIG.CAL_URL}`;
      } else {
        session.phase = "QUALIFICATION";
        replyText =
          `Got it — that aligns with ${matched.title} (${matched.tagline}).\n\n` +
          `To log your brief cleanly for Samarth:\n` +
          `1. What is your target timeline (e.g. ASAP, 2 weeks, this month)?\n` +
          `2. What is your best email or handle for follow-up?`;
      }
      break;
    }

    case "QUALIFICATION": {
      if (!session.leadDraft.timeline && extractedTimeline) {
        session.leadDraft.timeline = extractedTimeline;
      } else if (!session.leadDraft.timeline) {
        session.leadDraft.timeline = raw;
      }

      if (!session.leadDraft.handleOrEmail && (extractedEmail || extractedHandle)) {
        session.leadDraft.handleOrEmail = extractedEmail || extractedHandle;
      }

      const contactInfo =
        session.leadDraft.handleOrEmail ||
        (session.username ? `@${session.username}` : `Telegram ID: ${session.chatId}`);

      const clientName =
        session.leadDraft.name ||
        session.firstName ||
        (session.username ? `@${session.username}` : "Telegram Client");

      if (!session.inquiryId) {
        leadQualified = true;
        inquiryCreated = await createInquiry({
          name: clientName,
          email:
            session.leadDraft.handleOrEmail?.includes("@") &&
            !session.leadDraft.handleOrEmail.startsWith("@")
              ? session.leadDraft.handleOrEmail
              : undefined,
          contactMethod: `Telegram (@${session.username || "direct_client"})${
            session.leadDraft.handleOrEmail ? ` / ${session.leadDraft.handleOrEmail}` : ""
          }`,
          serviceRequested: session.leadDraft.serviceRequested || "Custom System Engineering",
          message:
            `[TELEGRAM AGENT INTAKE]\n` +
            `• Track: ${session.leadDraft.serviceRequested || "Custom System Engineering"}\n` +
            `• Brief: ${session.leadDraft.problemBrief || "Direct conversation intake"}\n` +
            `• Additional Notes: ${raw}\n` +
            `• Target Timeline: ${session.leadDraft.timeline || "Not specified"}\n` +
            `• Telegram Chat ID: ${session.chatId}\n` +
            `• Contact: ${contactInfo}`,
        });

        await Promise.allSettled([
          logAuditAction("TELEGRAM_LEAD_CAPTURED", "INQUIRY", inquiryCreated.id, "telegram-agent", {
            chatId: session.chatId,
            service: session.leadDraft.serviceRequested,
          }),
          notifyAdminOnTelegram({
            id: inquiryCreated.id,
            name: inquiryCreated.name,
            service: inquiryCreated.serviceRequested,
            contact: inquiryCreated.contactMethod,
            brief: session.leadDraft.problemBrief || raw,
          }),
        ]);

        session.inquiryId = inquiryCreated.id;
      }

      session.phase = "CONFIRMED";

      replyText =
        `Your project brief is logged in Samarth's Command Center!\n\n` +
        `• Track: ${session.leadDraft.serviceRequested}\n` +
        `• Timeline: ${session.leadDraft.timeline}\n` +
        `• Reference: #${(session.inquiryId || "logged").slice(-6)}\n\n` +
        `Schedule a 15-minute architecture call directly on Cal.com: ${CONTACT_CONFIG.CAL_URL}\n` +
        `Or message Samarth directly on Telegram: ${CONTACT_CONFIG.TELEGRAM_PERSONAL_HANDLE} (${CONTACT_CONFIG.TELEGRAM_PERSONAL_URL})`;
      break;
    }

    case "CONFIRMED": {
      if (faqAnswer) {
        replyText = `${faqAnswer}\n\nYour project brief is already saved. Send any extra repo links or notes here anytime.`;
      } else {
        replyText = `Noted! Your brief is saved and Samarth will review this alongside your inquiry.`;
      }
      break;
    }
  }

  if (!session.history) session.history = [];
  session.history.push({ role: "user", text: raw });
  session.history.push({ role: "model", text: replyText });
  await saveSession(session);

  return {
    replyText,
    phase: session.phase,
    leadDraft: session.leadDraft,
    leadQualified,
    inquiryCreated,
    latencyMs: Date.now() - startTime,
  };
}
