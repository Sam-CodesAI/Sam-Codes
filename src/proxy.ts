import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { verifyAdminSession } from "@/lib/auth-service";

export async function proxy(req: NextRequest) {
  const { pathname } = req.nextUrl;

  const isLoginPage = pathname === "/admin/login";
  const isLoginApi = pathname === "/api/admin/login";

  // Fail-closed CSRF validation on ALL mutating Admin API requests (including /api/admin/login)
  if (pathname.startsWith("/api/admin")) {
    const method = req.method.toUpperCase();
    if (["POST", "PUT", "PATCH", "DELETE"].includes(method)) {
      const origin = req.headers.get("origin");
      const rawHost = req.headers.get("x-forwarded-host") || req.headers.get("host") || "";
      const expectedHost = rawHost.split(",")[0]?.trim();

      if (!origin || !expectedHost) {
        return addSecurityHeaders(
          NextResponse.json(
            {
              success: false,
              error: {
                message: "CSRF validation failed: Origin header required.",
                code: "CSRF_ERROR",
                requestId: `req_${Date.now().toString(36)}`,
              },
            },
            { status: 403 }
          )
        );
      }

      try {
        const originHost = new URL(origin).host;
        if (originHost !== expectedHost) {
          return addSecurityHeaders(
            NextResponse.json(
              {
                success: false,
                error: {
                  message: "CSRF cross-origin validation failed.",
                  code: "CSRF_ERROR",
                  requestId: `req_${Date.now().toString(36)}`,
                },
              },
              { status: 403 }
            )
          );
        }
      } catch {
        return addSecurityHeaders(
          NextResponse.json(
            {
              success: false,
              error: {
                message: "Invalid Origin header.",
                code: "CSRF_ERROR",
                requestId: `req_${Date.now().toString(36)}`,
              },
            },
            { status: 403 }
          )
        );
      }
    }
  }

  // Verify admin session using shared verifyAdminSession() (Supabase Auth or HMAC cookie + authorized email directory)
  const session = await verifyAdminSession();
  const isAuthenticated = session.authenticated;

  // 1. If visiting /admin/login while already authenticated -> redirect to /admin
  if (isLoginPage) {
    if (isAuthenticated) {
      return addSecurityHeaders(NextResponse.redirect(new URL("/admin", req.url)));
    }
    return addSecurityHeaders(NextResponse.next());
  }

  // 2. Protect Admin UI Routes (/admin/*)
  if (pathname.startsWith("/admin")) {
    if (!isAuthenticated) {
      const loginUrl = new URL("/admin/login", req.url);
      loginUrl.searchParams.set("next", pathname);
      return addSecurityHeaders(NextResponse.redirect(loginUrl));
    }
    return addSecurityHeaders(NextResponse.next());
  }

  // 3. Protect Admin API Routes (/api/admin/*)
  if (pathname.startsWith("/api/admin")) {
    if (isLoginApi) {
      return addSecurityHeaders(NextResponse.next());
    }

    if (!isAuthenticated) {
      return addSecurityHeaders(
        NextResponse.json(
          {
            success: false,
            error: {
              message: "Unauthorized. Valid administrative session required.",
              code: "UNAUTHORIZED",
              requestId: `req_${Date.now().toString(36)}`,
            },
          },
          { status: 401 }
        )
      );
    }

    return addSecurityHeaders(NextResponse.next());
  }

  return addSecurityHeaders(NextResponse.next());
}

/**
 * Attach hardening security headers to every response passing through the proxy.
 */
function addSecurityHeaders(response: NextResponse): NextResponse {
  response.headers.set("X-Content-Type-Options", "nosniff");
  response.headers.set("X-Frame-Options", "DENY");
  response.headers.set("Referrer-Policy", "strict-origin-when-cross-origin");
  response.headers.set("X-XSS-Protection", "1; mode=block");
  response.headers.set(
    "Permissions-Policy",
    "camera=(), microphone=(), geolocation=(), interest-cohort=()"
  );
  return response;
}

export const config = {
  matcher: [
    "/admin/:path*",
    "/api/admin/:path*",
  ],
};
