export interface EnvironmentConfig {
  supabaseUrl: string;
  supabaseAnonKey: string;
  supabaseServiceRoleKey: string;
  adminSecretKey: string;
  adminEmails: string[];
  isProduction: boolean;
}

/**
 * Retrieve and validate current environment settings
 */
export function getValidatedEnv(): EnvironmentConfig {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || "";
  const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || "";
  const supabaseServiceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY || "";
  const adminSecretKey = process.env.ADMIN_SECRET_KEY || "";
  const adminEmailsRaw = process.env.ADMIN_EMAILS || "samarthknimangre@gmail.com,admin@samcodes.dev";
  const isProduction = process.env.NODE_ENV === "production";

  const adminEmails = adminEmailsRaw
    .split(",")
    .map((e) => e.trim().toLowerCase())
    .filter(Boolean);

  return {
    supabaseUrl,
    supabaseAnonKey,
    supabaseServiceRoleKey,
    adminSecretKey,
    adminEmails,
    isProduction,
  };
}

/**
 * Diagnostic configuration check for administrative system health.
 * Exposes boolean configuration state only (zero plaintext prefixes or key previews).
 */
export function getSecretDiagnostics(): Record<string, { configured: boolean }> {
  const env = getValidatedEnv();

  return {
    NEXT_PUBLIC_SUPABASE_URL: {
      configured: Boolean(env.supabaseUrl.trim()),
    },
    NEXT_PUBLIC_SUPABASE_ANON_KEY: {
      configured: Boolean(env.supabaseAnonKey.trim()),
    },
    SUPABASE_SERVICE_ROLE_KEY: {
      configured: Boolean(env.supabaseServiceRoleKey.trim()),
    },
    ADMIN_SECRET_KEY: {
      configured: Boolean(env.adminSecretKey.trim()),
    },
    GEMINI_API_KEY: {
      configured: Boolean((process.env.GEMINI_API_KEY || process.env.GOOGLE_AI_API_KEY || "").trim()),
    },
    TELEGRAM_BOT_TOKEN: {
      configured: Boolean((process.env.TELEGRAM_BOT_TOKEN || "").trim()),
    },
    CAL_API_KEY: {
      configured: Boolean((process.env.CAL_API_KEY || "").trim()),
    },
    RESEND_API_KEY: {
      configured: Boolean((process.env.RESEND_API_KEY || "").trim()),
    },
  };
}
