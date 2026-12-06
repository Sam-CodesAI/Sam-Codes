import { NextRequest, NextResponse } from "next/server";
import { verifyAdminSession } from "@/lib/auth-service";
import { resolveTelegramConfig, sendTelegramMessage } from "@/lib/telegram/client";
import { consumeRateLimit, getClientIp } from "@/lib/rate-limiter";

export const runtime = "nodejs";

export async function GET(): Promise<NextResponse> {
  const session = await verifyAdminSession();
  if (!session.authenticated) {
    return NextResponse.json({ error: "Unauthorized access" }, { status: 401 });
  }

  try {
    const cfg = await resolveTelegramConfig();
    return NextResponse.json({
      status: "online",
      hasBotToken: !!cfg.botToken,
      hasAdminChatId: !!cfg.adminChatId,
    });
  } catch (err) {
    console.error("[Telegram Send GET Error]:", err);
    return NextResponse.json({ error: "Failed to resolve Telegram config" }, { status: 500 });
  }
}

export async function POST(req: NextRequest): Promise<NextResponse> {
  const session = await verifyAdminSession();
  if (!session.authenticated) {
    return NextResponse.json({ error: "Unauthorized access" }, { status: 401 });
  }

  const ip = getClientIp(req);
  const rate = consumeRateLimit(`tg-send:${ip}`, 15, 60 * 1000);
  if (!rate.allowed) {
    return NextResponse.json(
      { error: "Rate limit exceeded" },
      { status: 429, headers: { "Retry-After": rate.resetSeconds.toString() } }
    );
  }

  try {
    const body = (await req.json()) as { text?: unknown; chatId?: unknown };
    const text = typeof body.text === "string" ? body.text.trim() : "";

    if (!text || text.length > 4096) {
      return NextResponse.json(
        { error: "Text is required and must be <= 4096 characters" },
        { status: 400 }
      );
    }

    const cfg = await resolveTelegramConfig();
    let targetChatId: string | number = cfg.adminChatId;

    if (body.chatId !== undefined && body.chatId !== null && body.chatId !== "") {
      const candidate = String(body.chatId).trim();
      if (!/^(-?\d{5,20}|@[A-Za-z0-9_]{3,32})$/.test(candidate)) {
        return NextResponse.json({ error: "Invalid chatId format" }, { status: 400 });
      }
      targetChatId = candidate;
    }

    if (!cfg.botToken) {
      return NextResponse.json(
        { error: "TELEGRAM_BOT_TOKEN is not configured" },
        { status: 500 }
      );
    }

    if (!targetChatId) {
      return NextResponse.json(
        { error: "TELEGRAM_ADMIN_CHAT_ID is not configured" },
        { status: 500 }
      );
    }

    const result = await sendTelegramMessage(targetChatId, text);

    return NextResponse.json({
      success: result.ok,
      result,
    });
  } catch (err) {
    console.error("[Telegram Send API Error]:", err);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}
