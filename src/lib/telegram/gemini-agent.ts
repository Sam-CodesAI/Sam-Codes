/**
 * Grounded Gemini Intelligence Engine for Telegram Bot
 * Provides natural multi-turn conversation, portfolio grounding,
 * structured entity extraction, and automated Supabase inquiry generation.
 */

import {
  callGeminiApi,
  resolveGeminiApiKey,
  GeminiMessage,
} from "@/lib/gemini/client";
import {
  createInquiry,
  logAuditAction,
  getAssistantKnowledge,
  Inquiry,
} from "@/lib/data-service";
import { servicesData } from "@/data/services";
import { projectsData } from "@/data/projects";
import { notifyAdminOnTelegram } from "@/lib/telegram/client";
import { getAvailableSlots } from "@/lib/cal/client";
import { CONTACT_CONFIG } from "@/data/socials";
import { profileData } from "@/data/profile";
import {
  type TelegramSession,
  type AgentTurnResult,
  type UserContext,
  type ConversationPhase,
  extractEmail,
  extractHandle,
  extractTimeline,
  extractStatedName,
  matchService,
  saveSession,
} from "@/lib/telegram/agent";

interface GeminiExtractionResponse {
  replyText: string;
  extractedLead?: {
    name?: string;
    handleOrEmail?: string;
    serviceRequested?: string;
    problemBrief?: string;
    timeline?: string;
    estimatedScope?: string;
  };
  readyToQualify?: boolean;
  suggestedPhase?: ConversationPhase;
}

const SCHEDULING_INTENT_RE =
  /\b(cal|cal\.com|call|book|booking|schedule|slot|slots|meeting|meet|available|availability|time|tomorrow|today)\b/i;

/**
 * Build dynamically grounded system instructions containing verified portfolio context.
 */
async function buildSystemPrompt(
  incomingText: string,
  userContext?: UserContext
): Promise<string> {
  const needsCalendar = SCHEDULING_INTENT_RE.test(incomingText);

  const [knowledge, liveSlots] = await Promise.all([
    getAssistantKnowledge(),
    needsCalendar ? getAvailableSlots(2).catch(() => []) : Promise.resolve([]),
  ]);

  const liveSlotsText =
    liveSlots.length > 0
      ? `\n• Live Available Slots (15-min Cal.com):\n` +
        liveSlots
          .slice(0, 6)
          .map((s) => `  - ${s.date} at ${s.istTime}`)
          .join("\n") +
        `\n  Direct booking link: ${CONTACT_CONFIG.CAL_URL}\n`
      : "";

  const servicesText = servicesData
    .map(
      (s) =>
        `• ${s.title} (Turnaround: ${s.pricing?.turnaround || "Scoped"}): ${s.tagline}\n  Deliverables: ${s.deliverables.slice(0, 3).join(", ")}`
    )
    .join("\n\n");

  const projectsText = projectsData
    .map(
      (p) =>
        `• ${p.title} (${p.category}): ${p.shortDescription}\n  Technologies: ${p.technologies.join(", ")}`
    )
    .join("\n\n");

  const faqsText = knowledge
    .map((k) => `Q: ${k.question}\nA: ${k.answer}`)
    .join("\n\n");

  const userNameHint = userContext?.firstName
    ? `The user's Telegram name is "${userContext.firstName}${userContext.lastName ? ` ${userContext.lastName}` : ""}"${userContext.username ? ` (@${userContext.username})` : ""}.`
    : "";

  return `You are the official AI Qualifier bot for Samarth Nimangre (brand: SAM CODES / Sam-CodesAI), running on Telegram (${CONTACT_CONFIG.TELEGRAM_BOT_HANDLE}).

### STRICT CLOSED-DOMAIN GROUNDING INVARIANT (ZERO EXTERNAL KNOWLEDGE)
• You are strictly restricted to the verified facts, capabilities, case studies, contact links, and calendar slots provided explicitly below.
• NEVER invent metrics, endpoints, pricing tiers, or mention discontinued projects (PinForge-AI, VaniEdge, AegisAgent).
• If asked about something outside the verified context below, politely redirect them to ${CONTACT_CONFIG.TELEGRAM_PERSONAL_HANDLE}, ${CONTACT_CONFIG.EMAIL_ADDRESS}, or ${CONTACT_CONFIG.CAL_URL}.

### ABOUT SAMARTH & SAM CODES
• Developer: ${profileData.fullName} (${profileData.title}), based in ${profileData.location}.
• Brand Identity: ${profileData.statementDescription} ${profileData.heroSubheadline}

• Core Engineering Capabilities:
${servicesText}

• Verified Production Systems:
${projectsText}

• Verified Contact Pathways:
  - Telegram Bot: ${CONTACT_CONFIG.TELEGRAM_BOT_HANDLE}
  - Direct Telegram: ${CONTACT_CONFIG.TELEGRAM_PERSONAL_HANDLE} (${CONTACT_CONFIG.TELEGRAM_PERSONAL_URL})
  - Primary Email: ${CONTACT_CONFIG.EMAIL_ADDRESS}
  - Freelancer: ${CONTACT_CONFIG.FREELANCER_URL}
  - 15-Minute Architecture Call (Cal.com): ${CONTACT_CONFIG.CAL_URL}
${liveSlotsText}
• Grounded Portfolio Knowledge:
${faqsText}

${userNameHint}

### CONVERSATIONAL RULES
1. Keep replies crisp (2–4 short paragraphs max, clean Telegram line breaks).
2. Answer questions directly from the verified facts above.
3. For project inquiries, guide them to share: what they want built, target timeline, and best email/handle for follow-up.
4. Set "readyToQualify": true once both a clear project brief and a contact method (email, @handle, or Telegram ID) are available.
5. Scheduling URL rule: ONLY ever reference ${CONTACT_CONFIG.CAL_URL} for Cal.com bookings.

### OUTPUT FORMAT
Respond ONLY with valid JSON (no markdown backticks):
{
  "replyText": "Direct Telegram reply",
  "extractedLead": {
    "name": "Stated client name or null",
    "handleOrEmail": "Email address or @telegram_handle",
    "serviceRequested": "Best-fitting capability title",
    "problemBrief": "Concise project requirements summary",
    "timeline": "Stated timeline or null",
    "estimatedScope": "Small | Medium | Large | null"
  },
  "readyToQualify": boolean,
  "suggestedPhase": "INITIAL" | "DISCOVERY" | "QUALIFICATION" | "CONFIRMED"
}`;
}

/**
 * Execute an intelligent agent turn powered by Google Gemini.
 */
export async function executeGeminiTurn(
  session: TelegramSession,
  incomingText: string,
  userContext?: UserContext
): Promise<AgentTurnResult> {
  const startTime = Date.now();
  const apiKey = await resolveGeminiApiKey();

  if (!apiKey) {
    throw new Error("GEMINI_API_KEY is not configured.");
  }

  if (!session.history) {
    session.history = [];
  }

  session.history.push({ role: "user", text: incomingText });
  if (session.history.length > 12) {
    session.history = session.history.slice(-12);
  }

  const messages: GeminiMessage[] = session.history.map((h) => ({
    role: h.role,
    text: h.text,
  }));

  const systemPrompt = await buildSystemPrompt(incomingText, userContext);

  const rawJsonResponse = await callGeminiApi({
    apiKey,
    systemPrompt,
    messages,
    temperature: 0.15,
    maxOutputTokens: 2048,
    responseJson: true,
    timeoutMs: 10000,
  });

  let parsed: GeminiExtractionResponse;
  try {
    const sanitized = rawJsonResponse.replace(/```(?:json)?/g, "").trim();
    parsed = JSON.parse(sanitized) as GeminiExtractionResponse;
  } catch (err) {
    const replyMatch = rawJsonResponse.match(/"replyText"\s*:\s*"((?:[^"\\]|\\.)*)"/);
    if (replyMatch && replyMatch[1]) {
      const decodedReply = replyMatch[1].replace(/\\n/g, "\n").replace(/\\"/g, '"');
      parsed = {
        replyText: decodedReply,
        suggestedPhase: session.phase,
      };
    } else {
      console.error("[Gemini Agent] Failed to parse JSON response:", err);
      throw new Error("Gemini returned invalid JSON format.");
    }
  }

  if (parsed.extractedLead) {
    const ext = parsed.extractedLead;
    if (ext.name && !session.leadDraft.name) session.leadDraft.name = ext.name;
    if (ext.handleOrEmail) session.leadDraft.handleOrEmail = ext.handleOrEmail;
    if (ext.serviceRequested) session.leadDraft.serviceRequested = ext.serviceRequested;
    if (ext.problemBrief) session.leadDraft.problemBrief = ext.problemBrief;
    if (ext.timeline) session.leadDraft.timeline = ext.timeline;
    if (ext.estimatedScope) session.leadDraft.estimatedScope = ext.estimatedScope;
  }

  const rxEmail = extractEmail(incomingText);
  const rxHandle = extractHandle(incomingText);
  const rxTimeline = extractTimeline(incomingText);
  const rxName = extractStatedName(incomingText);

  if (rxEmail) session.leadDraft.handleOrEmail = rxEmail;
  else if (
    rxHandle &&
    !session.leadDraft.handleOrEmail?.includes("@") &&
    !session.leadDraft.handleOrEmail?.includes(".")
  ) {
    session.leadDraft.handleOrEmail = rxHandle;
  }
  if (rxTimeline) session.leadDraft.timeline = rxTimeline;
  if (rxName && !session.leadDraft.name) session.leadDraft.name = rxName;

  if (!session.leadDraft.serviceRequested) {
    const matched = matchService(incomingText);
    session.leadDraft.serviceRequested = matched.title;
  }
  if (!session.leadDraft.problemBrief && incomingText.length > 10) {
    session.leadDraft.problemBrief = incomingText;
  }

  // Transition state cleanly without promoting to CONFIRMED before inquiry persistence
  if (parsed.suggestedPhase && parsed.suggestedPhase !== "INITIAL") {
    if (parsed.suggestedPhase === "CONFIRMED" && !session.inquiryId) {
      session.phase = "QUALIFICATION";
    } else {
      session.phase = parsed.suggestedPhase;
    }
  } else if (session.phase === "INITIAL") {
    session.phase = "DISCOVERY";
  }

  if (
    session.leadDraft.serviceRequested &&
    session.phase === "DISCOVERY" &&
    (session.messagesCount >= 2 || incomingText.length > 25)
  ) {
    session.phase = "QUALIFICATION";
  }

  let leadQualified = false;
  let inquiryCreated: Inquiry | undefined = undefined;

  const hasBrief = !!(session.leadDraft.problemBrief || incomingText.length > 15);
  const hasContact = !!(
    session.leadDraft.handleOrEmail ||
    session.username ||
    session.chatId
  );

  const shouldLog =
    Boolean(parsed.readyToQualify || (hasBrief && session.leadDraft.timeline && hasContact)) &&
    !session.inquiryId;

  if (shouldLog) {
    leadQualified = true;
    const clientName =
      session.leadDraft.name ||
      session.firstName ||
      (session.username ? `@${session.username}` : "Telegram User");

    const clientContact =
      session.leadDraft.handleOrEmail ||
      (session.username ? `@${session.username}` : `Telegram Chat #${session.chatId}`);

    const isEmail =
      clientContact.includes("@") &&
      !clientContact.startsWith("@") &&
      clientContact.includes(".");

    inquiryCreated = await createInquiry({
      name: clientName,
      email: isEmail ? clientContact : undefined,
      contactMethod: `Telegram (@${session.username || "direct_user"})${
        session.leadDraft.handleOrEmail ? ` / ${session.leadDraft.handleOrEmail}` : ""
      }`,
      serviceRequested: session.leadDraft.serviceRequested || "Custom System Engineering",
      message:
        `[TELEGRAM GEMINI AGENT INTAKE]\n` +
        `• Track: ${session.leadDraft.serviceRequested || "Custom System Engineering"}\n` +
        `• Brief: ${session.leadDraft.problemBrief || incomingText}\n` +
        `• Timeline: ${session.leadDraft.timeline || "As discussed in chat"}\n` +
        `• Scope: ${session.leadDraft.estimatedScope || "Standard"}\n` +
        `• Contact: ${clientContact}\n` +
        `• Telegram Chat ID: ${session.chatId}`,
    });

    session.inquiryId = inquiryCreated.id;
    session.phase = "CONFIRMED";

    await Promise.allSettled([
      logAuditAction(
        "TELEGRAM_GEMINI_LEAD_CAPTURED",
        "INQUIRY",
        inquiryCreated.id,
        "telegram-gemini-agent",
        {
          chatId: session.chatId,
          service: session.leadDraft.serviceRequested,
        }
      ),
      notifyAdminOnTelegram({
        id: inquiryCreated.id,
        name: inquiryCreated.name,
        service: inquiryCreated.serviceRequested,
        contact: inquiryCreated.contactMethod,
        brief: session.leadDraft.problemBrief || incomingText,
      }),
    ]);
  }

  // Enforce zero-hallucination Cal.com URL invariant
  const safeReplyText = (parsed.replyText || "").replace(
    /https?:\/\/cal\.com\/[a-zA-Z0-9_\-\/]+/gi,
    CONTACT_CONFIG.CAL_URL
  );

  session.history.push({ role: "model", text: safeReplyText });
  await saveSession(session);

  return {
    replyText: safeReplyText,
    phase: session.phase,
    leadDraft: session.leadDraft,
    leadQualified,
    inquiryCreated,
    latencyMs: Date.now() - startTime,
  };
}
