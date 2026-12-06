import { NextResponse } from "next/server";
import { verifyAdminSession } from "@/lib/auth-service";
import { createAdminClient } from "@/lib/supabase/admin";
import { logAuditAction } from "@/lib/data-service";

const TABLES = [
  "admin_users",
  "profiles",
  "capabilities",
  "services",
  "projects",
  "experiments",
  "exploring_topics",
  "milestones",
  "social_links",
  "assistant_knowledge",
  "inquiries",
  "analytics_events",
  "site_settings",
  "audit_logs",
  "telegram_sessions",
] as const;

const SECRET_SETTING_KEYS = new Set([
  "gemini_config",
  "telegram_config",
  "whatsapp_auth_state",
  "twitter_oauth_tokens",
  "reddit_oauth_tokens",
  "linkedin_app_credentials",
  "linkedin_oauth_tokens",
]);

const SENSITIVE_FIELD_RE = /(api_?key|bot_?token|webhook_?secret|client_?secret|access_?token|refresh_?token|password|secret|token)/i;

function sanitizeValue(input: unknown): unknown {
  if (Array.isArray(input)) {
    return input.map((item) => sanitizeValue(item));
  }
  if (input && typeof input === "object") {
    const out: Record<string, unknown> = {};
    for (const [k, v] of Object.entries(input as Record<string, unknown>)) {
      if (SENSITIVE_FIELD_RE.test(k)) {
        out[k] = "[REDACTED]";
      } else {
        out[k] = sanitizeValue(v);
      }
    }
    return out;
  }
  return input;
}

export async function GET() {
  const session = await verifyAdminSession();
  if (!session.authenticated) {
    return NextResponse.json(
      { success: false, error: "Unauthorized access" },
      { status: 401, headers: { "Cache-Control": "no-store" } }
    );
  }

  try {
    const supabase = createAdminClient();
    if (!supabase) {
      return NextResponse.json(
        { success: false, error: "Supabase admin client unavailable. Backup aborted." },
        { status: 503, headers: { "Cache-Control": "no-store" } }
      );
    }

    const backupData: Record<string, unknown[]> = {};
    const tableCounts: Record<string, number> = {};
    const tableErrors: string[] = [];

    await Promise.all(
      TABLES.map(async (table) => {
        const { data, error } = await supabase.from(table).select("*").limit(5000);
        if (error) {
          console.warn(`[Backup] Table ${table} fetch warning:`, error.message);
          tableErrors.push(table);
          backupData[table] = [];
          tableCounts[table] = 0;
          return;
        }

        if (table === "site_settings") {
          const sanitizedRows = (data || [])
            .filter((row) => {
              const key = typeof row.key === "string" ? row.key : "";
              if (SECRET_SETTING_KEYS.has(key) || row.is_public === false) {
                return false;
              }
              return true;
            })
            .map((row) => ({
              ...row,
              value: sanitizeValue(row.value),
            }));
          backupData[table] = sanitizedRows;
          tableCounts[table] = sanitizedRows.length;
          return;
        }

        backupData[table] = data || [];
        tableCounts[table] = data ? data.length : 0;
      })
    );

    if (tableErrors.length === TABLES.length) {
      return NextResponse.json(
        { success: false, error: "All backup table queries failed. Backup aborted." },
        { status: 503, headers: { "Cache-Control": "no-store" } }
      );
    }

    const exportedAt = new Date().toISOString();
    const payloadToHash = JSON.stringify(backupData);

    const hashBuffer = await crypto.subtle.digest(
      "SHA-256",
      new TextEncoder().encode(payloadToHash)
    );
    const hashArray = Array.from(new Uint8Array(hashBuffer));
    const checksum = hashArray.map((b) => b.toString(16).padStart(2, "0")).join("");

    const fullSnapshot = {
      format: "SAM_CODES_COMMAND_CENTER_BACKUP_v2",
      exportedAt,
      exportedBy: session.user?.email || "admin",
      secretsRedacted: true,
      checksumSha256: checksum,
      tableCounts,
      tables: backupData,
    };

    await logAuditAction(
      "DATABASE_BACKUP_EXPORTED",
      "SYSTEM",
      "all_tables",
      session.user?.email || "admin",
      {
        checksum,
        tableCounts,
        totalRows: Object.values(tableCounts).reduce((a, b) => a + b, 0),
      }
    );

    const filename = `sam-codes-backup-${exportedAt.replace(/[:.]/g, "-")}.json`;

    return new NextResponse(JSON.stringify(fullSnapshot, null, 2), {
      status: 200,
      headers: {
        "Content-Type": "application/json",
        "Content-Disposition": `attachment; filename="${filename}"`,
        "X-Backup-Checksum": checksum,
        "Cache-Control": "no-store",
      },
    });
  } catch (err) {
    console.error("[Backup Export] Failure:", err);
    return NextResponse.json(
      { success: false, error: "Failed to generate database backup" },
      { status: 500, headers: { "Cache-Control": "no-store" } }
    );
  }
}
