import { NextRequest, NextResponse } from "next/server";
import { verifyAdminSession } from "@/lib/auth-service";
import {
  getTelegramMe,
  getTelegramWebhookInfo,
  setTelegramWebhook,
  resolveTelegramConfig,
} from "@/lib/telegram/client";
import {
  executeAgentTurn,
  getOrCreateSession,
  resetSession,
  getActiveSessionCount,
} from "@/lib/telegram/agent";
import { resolveGeminiApiKey } from "@/lib/gemini/client";

export const runtime = "nodejs";

function isSafeWebhookUrl(rawUrl: string): boolean {
  try {
    const parsed = new URL(rawUrl);
    if (parsed.protocol !== "https:") return false;
    const host = parsed.hostname.toLowerCase();
    if (
      host === "localhost" ||
      host === "127.0.0.1" ||
      host === "0.0.0.0" ||
      host.startsWith("10.") ||
      host.startsWith("192.168.") ||
      /^172\.(1[6-9]|2\d|3[0-1])\./.test(host) ||
      host.endsWith(".local")
    ) {
      return false;
    }
    return true;
  } catch {
    return false;
  }
}

/**
 * GET: Bot status, Webhook status, and active simulation sessions.
 */
export async function GET(): Promise<NextResponse> {
  const session = await verifyAdminSession();
  if (!session.authenticated) {
    return NextResponse.json({ error: "Unauthorized access" }, { status: 401 });
  }

  try {
    const config = await resolveTelegramConfig();
    const hasToken = !!(process.env.TELEGRAM_BOT_TOKEN || config.botToken);
    const hasSecret = !!(process.env.TELEGRAM_WEBHOOK_SECRET || config.webhookSecret);

    let botInfo = null;
    let webhookInfo = null;

    if (hasToken && config.botToken) {
      const [botRes, whRes] = await Promise.all([
        getTelegramMe(config.botToken),
        getTelegramWebhookInfo(config.botToken),
      ]);
      if (botRes.ok) botInfo = botRes.result;
      if (whRes.ok) webhookInfo = whRes.result;
    }

    const [geminiKey, activeSessions] = await Promise.all([
      resolveGeminiApiKey(),
      getActiveSessionCount(),
    ]);

    return NextResponse.json({
      configured: hasToken,
      hasSecret,
      botInfo,
      webhookInfo,
      activeSessions,
      webhookEndpoint: "/api/telegram/webhook",
      geminiConfigured: !!geminiKey,
    });
  } catch (err) {
    console.error("[Admin Telegram GET Error]:", err);
    return NextResponse.json({ error: "Failed to fetch Telegram status" }, { status: 500 });
  }
}

/**
 * POST: Execute an agent simulation turn or configure webhook.
 */
export async function POST(req: NextRequest): Promise<NextResponse> {
  const session = await verifyAdminSession();
  if (!session.authenticated) {
    return NextResponse.json({ error: "Unauthorized access" }, { status: 401 });
  }

  try {
    const body = (await req.json()) as {
      action?: "simulate" | "set_webhook" | "reset_session";
      message?: unknown;
      chatId?: string | number;
      username?: string;
      firstName?: string;
      webhookUrl?: unknown;
    };

    if (body.action === "set_webhook") {
      const webhookUrl = typeof body.webhookUrl === "string" ? body.webhookUrl.trim() : "";
      if (!webhookUrl || !isSafeWebhookUrl(webhookUrl)) {
        return NextResponse.json(
          { error: "A valid public HTTPS webhookUrl is required." },
          { status: 400 }
        );
      }
      const config = await resolveTelegramConfig();
      const secret = process.env.TELEGRAM_WEBHOOK_SECRET || config.webhookSecret;
      const res = await setTelegramWebhook(webhookUrl, secret, config.botToken);
      return NextResponse.json(res);
    }

    const chatId = body.chatId || "admin-simulation-test";

    if (body.action === "reset_session") {
      await resetSession(chatId);
      return NextResponse.json({ success: true, message: `Session reset for chat ${chatId}` });
    }

    const message = typeof body.message === "string" ? body.message.trim() : "";
    if (!message || message.length > 4000) {
      return NextResponse.json(
        { error: "A valid message (1-4000 chars) is required to simulate" },
        { status: 400 }
      );
    }

    const result = await executeAgentTurn(chatId, message, {
      username: typeof body.username === "string" ? body.username : "admin_tester",
      firstName: typeof body.firstName === "string" ? body.firstName : "Tester",
    });

    const activeSession = await getOrCreateSession(chatId);

    return NextResponse.json({
      success: true,
      result,
      session: activeSession,
    });
  } catch (err) {
    console.error("[Admin Telegram POST Error]:", err);
    return NextResponse.json({ error: "Failed to process simulation request" }, { status: 500 });
  }
}
