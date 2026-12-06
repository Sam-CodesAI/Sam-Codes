-- Tighten telegram_sessions RLS policy so only service_role has access
ALTER TABLE telegram_sessions ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Service role full access to telegram_sessions" ON telegram_sessions;
DROP POLICY IF EXISTS service_role_all_telegram_sessions ON telegram_sessions;

CREATE POLICY service_role_all_telegram_sessions
  ON telegram_sessions
  FOR ALL
  TO service_role
  USING (true)
  WITH CHECK (true);
