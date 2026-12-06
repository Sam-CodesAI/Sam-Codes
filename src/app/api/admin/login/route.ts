import { NextRequest, NextResponse } from "next/server";
import { authenticateAdmin } from "@/lib/auth-service";
import { logAuditAction } from "@/lib/data-service";
import { getClientIp, checkRateLimit, recordFailure, clearRateLimit } from "@/lib/rate-limiter";

export async function POST(req: NextRequest) {
  const ip = getClientIp(req);
  const rateLimitKey = `login_${ip}`;

  // 1. Check rate limit / brute-force lockout (max 5 failed attempts per 15 min)
  const rateStatus = checkRateLimit(rateLimitKey, 5, 15 * 60 * 1000);
  if (!rateStatus.allowed) {
    return NextResponse.json(
      {
        success: false,
        error: `Too many failed login attempts. Access temporarily locked for ${Math.ceil(rateStatus.resetSeconds / 60)} more minutes.`,
        retryAfter: rateStatus.resetSeconds,
      },
      {
        status: 429,
        headers: {
          "Retry-After": rateStatus.resetSeconds.toString(),
          "Cache-Control": "no-store",
        },
      }
    );
  }

  try {
    const body = (await req.json()) as { email?: unknown; password?: unknown };
    const email = typeof body.email === "string" ? body.email.trim() : "";
    const password = typeof body.password === "string" ? body.password : "";

    if (!email || !password || email.length > 254 || password.length > 512) {
      return NextResponse.json(
        { success: false, error: "Valid email and password are required." },
        { status: 400, headers: { "Cache-Control": "no-store" } }
      );
    }

    const result = await authenticateAdmin(email, password);

    if (!result.success) {
      const updatedStatus = recordFailure(rateLimitKey, 15 * 60 * 1000, 5);

      await logAuditAction("FAILED_LOGIN_ATTEMPT", "AUTH", email, email, {
        ip,
        userAgent: req.headers.get("user-agent") || "unknown",
        attemptsRemaining: updatedStatus.remainingAttempts,
      });

      const remainingMsg =
        updatedStatus.remainingAttempts > 0
          ? ` (${updatedStatus.remainingAttempts} attempts remaining before temporary lockout)`
          : ` (Locked out for 15 minutes)`;

      return NextResponse.json(
        {
          success: false,
          error: "Invalid credentials provided." + remainingMsg,
          attemptsRemaining: updatedStatus.remainingAttempts,
        },
        { status: 401, headers: { "Cache-Control": "no-store" } }
      );
    }

    clearRateLimit(rateLimitKey);

    await logAuditAction("ADMIN_LOGIN_SUCCESS", "AUTH", email, email, {
      ip,
      userAgent: req.headers.get("user-agent") || "unknown",
    });

    return NextResponse.json(
      {
        success: true,
        message: "Welcome to SAM CODES Command Center.",
      },
      { headers: { "Cache-Control": "no-store" } }
    );
  } catch (err) {
    console.error("[Login] Internal error:", err);
    return NextResponse.json(
      { success: false, error: "Internal authentication error. Please try again." },
      { status: 500, headers: { "Cache-Control": "no-store" } }
    );
  }
}
