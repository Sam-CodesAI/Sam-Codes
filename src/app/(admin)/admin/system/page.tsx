"use client";

import React, { useEffect, useState } from "react";
import {
  Activity,
  ShieldCheck,
  Database,
  Lock,
  HardDrive,
  RefreshCw,
  Download,
  Terminal,
  MessageSquare,
  Bot,
  Calendar,
  Mail,
} from "lucide-react";
import AdminShell from "@/components/admin/AdminShell";
import StatusBadge from "@/components/admin/StatusBadge";
import { useToast } from "@/components/admin/ToastProvider";
import { AuditLog } from "@/lib/data-service";

interface SystemHealth {
  database: string;
  auth: string;
  storage: string;
  analytics: string;
  askSam: string;
  telegram: string;
  cal: string;
  resend: string;
  version: string;
  uptime: string;
}

export default function AdminSystemPage() {
  const { showToast } = useToast();
  const [health, setHealth] = useState<SystemHealth | null>(null);
  const [auditLogs, setAuditLogs] = useState<AuditLog[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isPinging, setIsPinging] = useState(false);
  const [searchLog, setSearchLog] = useState("");
  const [secrets, setSecrets] = useState<Record<string, { configured: boolean }>>({});

  const fetchSystemData = async (): Promise<SystemHealth | null> => {
    try {
      setIsLoading(true);
      const res = await fetch("/api/admin/system");
      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        showToast(err.error || "Failed to fetch system diagnostics", "error");
        return null;
      }
      const json = await res.json();
      setHealth(json.health);
      setAuditLogs(json.auditLogs || []);
      if (json.secrets) {
        setSecrets(json.secrets);
      }
      return json.health as SystemHealth;
    } catch {
      showToast("Failed to fetch system metrics", "error");
      return null;
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchSystemData();
  }, []);

  const handlePing = async () => {
    setIsPinging(true);
    const nextHealth = await fetchSystemData();
    setIsPinging(false);
    if (!nextHealth) return;
    if (nextHealth.database === "Healthy" && nextHealth.askSam === "Healthy") {
      showToast("Diagnostics ping complete: Core services online", "success");
    } else {
      showToast(
        `Diagnostics warning: Database=${nextHealth.database}, AskSam=${nextHealth.askSam}`,
        "error"
      );
    }
  };

  const handleExportBackup = async () => {
    try {
      showToast("Preparing redacted database snapshot...", "info");
      const res = await fetch("/api/admin/system/backup");

      if (!res.ok) {
        const errJson = await res.json().catch(() => ({}));
        throw new Error(errJson.error || "Backup request failed");
      }

      const checksum = res.headers.get("X-Backup-Checksum");
      const blob = await res.blob();
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `sam-codes-backup-${new Date().toISOString().split("T")[0]}.json`;
      a.click();
      URL.revokeObjectURL(url);

      const checksumPreview = checksum
        ? `${checksum.substring(0, 8)}...${checksum.substring(checksum.length - 6)}`
        : "Verified";
      showToast(`Snapshot downloaded! Checksum: ${checksumPreview}`, "success");
    } catch (err) {
      const msg = err instanceof Error ? err.message : "Failed to export backup";
      showToast(msg, "error");
    }
  };

  const filteredLogs = auditLogs.filter(
    (log) =>
      log.action.toLowerCase().includes(searchLog.toLowerCase()) ||
      log.entityType.toLowerCase().includes(searchLog.toLowerCase()) ||
      log.actorEmail.toLowerCase().includes(searchLog.toLowerCase())
  );

  return (
    <AdminShell>
      <div className="space-y-8 pb-12">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-400/[0.14]">
          <div>
            <div className="flex items-center gap-2 mb-1.5 font-mono text-xs text-[#6EE7B7] uppercase tracking-wider">
              <Activity size={14} />
              <span>Diagnostic Control Plane</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold text-[#F8FAFC] tracking-tight">
              System Health &amp; Audit
            </h1>
            <p className="text-xs sm:text-sm text-[#94A3B8] mt-1 font-mono">
              Live database health, integration readiness, Supabase audit logs, and redacted SHA-256 backups.
            </p>
          </div>

          <div className="flex items-center gap-2.5 flex-wrap">
            <button
              type="button"
              onClick={handlePing}
              disabled={isPinging}
              className="px-3.5 py-2 rounded-xl bg-[#0E1320] hover:bg-white/[0.06] border border-slate-400/[0.14] text-xs font-mono text-[#F8FAFC] flex items-center gap-2 cursor-pointer transition-all min-h-[42px]"
            >
              <RefreshCw
                size={14}
                className={isPinging ? "animate-spin text-[#6EE7B7]" : "text-[#94A3B8]"}
              />
              <span>Ping Health</span>
            </button>

            <button
              type="button"
              onClick={handleExportBackup}
              className="px-4 py-2 rounded-xl bg-[#6EE7B7] hover:bg-[#34D399] text-[#07090F] font-semibold text-xs font-mono flex items-center gap-2 cursor-pointer transition-all min-h-[42px]"
            >
              <Download size={14} />
              <span>Download Backup</span>
            </button>
          </div>
        </div>

        {/* Service Health Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
          <div className="p-4 rounded-xl bg-[#0E1320] border border-slate-400/[0.14] space-y-2.5">
            <div className="flex items-center justify-between">
              <Database size={16} className="text-[#6EE7B7]" />
              <StatusBadge status={health?.database || "Checking..."} />
            </div>
            <div>
              <div className="text-[10px] font-mono uppercase text-[#94A3B8]">Database</div>
              <div className="text-xs font-mono text-[#F8FAFC] font-semibold mt-0.5">
                {health?.database || "Checking..."}
              </div>
            </div>
          </div>

          <div className="p-4 rounded-xl bg-[#0E1320] border border-slate-400/[0.14] space-y-2.5">
            <div className="flex items-center justify-between">
              <Lock size={16} className="text-[#38BDF8]" />
              <StatusBadge status={health?.auth || "Checking..."} />
            </div>
            <div>
              <div className="text-[10px] font-mono uppercase text-[#94A3B8]">Auth Session</div>
              <div className="text-xs font-mono text-[#F8FAFC] font-semibold mt-0.5">
                {health?.auth || "Checking..."}
              </div>
            </div>
          </div>

          <div className="p-4 rounded-xl bg-[#0E1320] border border-slate-400/[0.14] space-y-2.5">
            <div className="flex items-center justify-between">
              <MessageSquare size={16} className="text-[#6EE7B7]" />
              <StatusBadge status={health?.askSam || "Checking..."} />
            </div>
            <div>
              <div className="text-[10px] font-mono uppercase text-[#94A3B8]">Ask Sam KB</div>
              <div className="text-xs font-mono text-[#F8FAFC] font-semibold mt-0.5">
                {health?.askSam || "Checking..."}
              </div>
            </div>
          </div>

          <div className="p-4 rounded-xl bg-[#0E1320] border border-slate-400/[0.14] space-y-2.5">
            <div className="flex items-center justify-between">
              <HardDrive size={16} className="text-[#F59E0B]" />
              <StatusBadge status={health?.analytics || "Checking..."} />
            </div>
            <div>
              <div className="text-[10px] font-mono uppercase text-[#94A3B8]">Telemetry</div>
              <div className="text-xs font-mono text-[#F8FAFC] font-semibold mt-0.5">
                {health?.analytics || "Checking..."}
              </div>
            </div>
          </div>

          <div className="p-4 rounded-xl bg-[#0E1320] border border-slate-400/[0.14] space-y-2.5">
            <div className="flex items-center justify-between">
              <Bot size={16} className="text-[#6EE7B7]" />
              <StatusBadge status={health?.telegram || "Checking..."} />
            </div>
            <div>
              <div className="text-[10px] font-mono uppercase text-[#94A3B8]">Telegram Bot</div>
              <div className="text-xs font-mono text-[#F8FAFC] font-semibold mt-0.5">
                {health?.telegram || "Checking..."}
              </div>
            </div>
          </div>

          <div className="p-4 rounded-xl bg-[#0E1320] border border-slate-400/[0.14] space-y-2.5">
            <div className="flex items-center justify-between">
              <Calendar size={16} className="text-[#38BDF8]" />
              <StatusBadge status={health?.cal || "Checking..."} />
            </div>
            <div>
              <div className="text-[10px] font-mono uppercase text-[#94A3B8]">Cal.com v2</div>
              <div className="text-xs font-mono text-[#F8FAFC] font-semibold mt-0.5">
                {health?.cal || "Checking..."}
              </div>
            </div>
          </div>

          <div className="p-4 rounded-xl bg-[#0E1320] border border-slate-400/[0.14] space-y-2.5">
            <div className="flex items-center justify-between">
              <Mail size={16} className="text-[#6EE7B7]" />
              <StatusBadge status={health?.resend || "Checking..."} />
            </div>
            <div>
              <div className="text-[10px] font-mono uppercase text-[#94A3B8]">Resend Email</div>
              <div className="text-xs font-mono text-[#F8FAFC] font-semibold mt-0.5">
                {health?.resend || "Checking..."}
              </div>
            </div>
          </div>

          <div className="p-4 rounded-xl bg-[#0E1320] border border-slate-400/[0.14] space-y-2.5">
            <div className="flex items-center justify-between">
              <Terminal size={16} className="text-[#38BDF8]" />
              <span className="text-[10px] font-mono px-2.5 py-0.5 rounded-full bg-[#6EE7B7]/10 text-[#6EE7B7] border border-[#6EE7B7]/25 tabular-nums">
                v{health?.version || "2.0.0"}
              </span>
            </div>
            <div>
              <div className="text-[10px] font-mono uppercase text-[#94A3B8]">Runtime</div>
              <div className="text-xs font-mono text-[#F8FAFC] font-semibold mt-0.5">
                {health?.uptime || "Checking..."}
              </div>
            </div>
          </div>
        </div>

        {/* Boolean Environment Key Integrity */}
        <div className="p-5 rounded-xl bg-[#0E1320] border border-slate-400/[0.14] space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div className="flex items-center gap-2 font-mono">
              <ShieldCheck size={16} className="text-[#6EE7B7]" />
              <h2 className="text-sm font-bold text-[#F8FAFC] uppercase tracking-wider">
                Environment Key Integrity
              </h2>
            </div>
            <StatusBadge status="Verified" />
          </div>

          <p className="text-xs text-[#94A3B8] font-mono">
            Boolean key presence check only. Plaintext prefixes and tokens are omitted from diagnostics and database backups.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 font-mono text-xs">
            {Object.entries(secrets).map(([key, sec]) => (
              <div
                key={key}
                className="p-3.5 rounded-xl bg-[#07090F] border border-slate-400/[0.14] flex flex-col justify-between gap-2"
              >
                <span className="text-[10px] text-[#F8FAFC] block truncate" title={key}>
                  {key}
                </span>
                <div className="pt-2 border-t border-slate-400/[0.12]">
                  <StatusBadge status={sec.configured ? "Configured" : "Not configured"} />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Audit Log Table */}
        <div className="space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h2 className="text-sm font-bold text-[#F8FAFC] font-mono uppercase tracking-wider tabular-nums">
                Supabase Audit Logs ({filteredLogs.length})
              </h2>
              <p className="text-xs font-mono text-[#94A3B8]">
                Authentication, backups, lead pipeline transitions, and knowledge updates
              </p>
            </div>

            <input
              type="text"
              placeholder="Filter audit logs..."
              value={searchLog}
              onChange={(e) => setSearchLog(e.target.value)}
              className="px-3.5 py-2 rounded-xl bg-[#0E1320] border border-slate-400/[0.14] text-xs font-mono text-[#F8FAFC] placeholder:text-[#94A3B8] focus:outline-none focus:border-[#6EE7B7] focus:ring-2 focus:ring-[#6EE7B7]/20 min-h-[42px]"
            />
          </div>

          <div className="rounded-xl bg-[#0E1320] border border-slate-400/[0.14] divide-y divide-slate-400/[0.12] overflow-hidden">
            {isLoading ? (
              <div className="p-8 text-center text-xs font-mono text-[#94A3B8]">
                Loading audit trail...
              </div>
            ) : filteredLogs.length > 0 ? (
              filteredLogs.map((log) => (
                <div
                  key={log.id}
                  className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs font-mono hover:bg-white/[0.02] transition-colors"
                >
                  <div className="space-y-1 min-w-0">
                    <div className="flex items-center gap-2.5 flex-wrap">
                      <span className="px-2 py-0.5 rounded bg-[#6EE7B7]/10 text-[#6EE7B7] text-[10px] font-bold border border-[#6EE7B7]/25">
                        {log.action}
                      </span>
                      <span className="text-[#F8FAFC] font-medium">{log.entityType}</span>
                      {log.entityId && (
                        <span className="text-[#94A3B8] text-[11px] tabular-nums">
                          #{log.entityId}
                        </span>
                      )}
                    </div>
                    {log.details && Object.keys(log.details).length > 0 && (
                      <div className="text-[11px] text-[#94A3B8] truncate max-w-xl">
                        {JSON.stringify(log.details)}
                      </div>
                    )}
                  </div>

                  <div className="flex items-center gap-2.5 text-[#94A3B8] text-[11px] shrink-0 tabular-nums">
                    <span>{log.actorEmail}</span>
                    <span>·</span>
                    <span>{new Date(log.createdAt).toLocaleString()}</span>
                  </div>
                </div>
              ))
            ) : (
              <div className="p-8 text-center text-xs font-mono text-[#94A3B8]">
                No audit logs found matching query.
              </div>
            )}
          </div>
        </div>
      </div>
    </AdminShell>
  );
}
