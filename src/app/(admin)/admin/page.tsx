"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  Inbox,
  Eye,
  Activity,
  ArrowUpRight,
  RefreshCw,
  MessageSquare,
  Clock,
  ShieldCheck,
  ChevronRight,
  Layers,
  BarChart3,
  CheckCircle2,
  Settings,
} from "lucide-react";
import AdminShell from "@/components/admin/AdminShell";
import MetricCard from "@/components/admin/MetricCard";
import StatusBadge from "@/components/admin/StatusBadge";
import { useToast } from "@/components/admin/ToastProvider";
import { Inquiry, AuditLog } from "@/lib/data-service";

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

interface DashboardData {
  knowledgeCount: number;
  inquiries: Inquiry[];
  analyticsSummary: {
    totalVisitors: number;
    totalPageViews: number;
    totalSessions: number;
    totalInquiries: number;
  };
  auditLogs: AuditLog[];
  systemHealth: SystemHealth;
}

export default function AdminOverviewPage() {
  const { showToast } = useToast();
  const [data, setData] = useState<DashboardData | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const fetchDashboardData = async () => {
    try {
      setRefreshing(true);
      const [inqRes, anaRes, sysRes, astRes] = await Promise.all([
        fetch("/api/admin/inquiries"),
        fetch("/api/admin/analytics?range=7"),
        fetch("/api/admin/system"),
        fetch("/api/admin/assistant"),
      ]);

      if (!inqRes.ok || !anaRes.ok || !sysRes.ok || !astRes.ok) {
        showToast("Some telemetry endpoints failed to respond", "error");
      }

      const [inqData, anaData, sysData, astData] = await Promise.all([
        inqRes.ok ? inqRes.json() : { inquiries: [] },
        anaRes.ok
          ? anaRes.json()
          : { summary: { totalVisitors: 0, totalPageViews: 0, totalSessions: 0, totalInquiries: 0 } },
        sysRes.ok
          ? sysRes.json()
          : {
              health: {
                database: "Degraded",
                auth: "Degraded",
                storage: "Not configured",
                analytics: "Disabled",
                askSam: "Offline",
                telegram: "Not configured",
                cal: "Not configured",
                resend: "Not configured",
                version: "2.0.0",
                uptime: "Unknown",
              },
              auditLogs: [],
            },
        astRes.ok ? astRes.json() : { knowledge: [] },
      ]);

      setData({
        knowledgeCount: Array.isArray(astData.knowledge) ? astData.knowledge.length : 0,
        inquiries: inqData.inquiries || [],
        analyticsSummary: anaData.summary || {
          totalVisitors: 0,
          totalPageViews: 0,
          totalSessions: 0,
          totalInquiries: 0,
        },
        auditLogs: sysData.auditLogs || [],
        systemHealth: sysData.health,
      });
    } catch (err) {
      console.error("Failed to load dashboard data:", err);
      showToast("Failed to load dashboard telemetry", "error");
    } finally {
      setIsLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const newInquiries = data?.inquiries.filter((i) => i.status === "NEW") || [];
  const dbStatus = data?.systemHealth.database || "Checking...";
  const askSamStatus = data?.systemHealth.askSam || "Checking...";
  const isHealthyOverview = dbStatus === "Healthy" && askSamStatus === "Healthy";
  const healthLabel = isLoading
    ? "..."
    : isHealthyOverview
    ? "Healthy"
    : dbStatus === "Degraded"
    ? "Degraded"
    : dbStatus;

  return (
    <AdminShell>
      <div className="space-y-8">
        {/* Top Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-slate-400/[0.14]">
          <div>
            <div className="flex items-center gap-2 mb-1.5">
              <span
                className={`w-2 h-2 rounded-full ${
                  isHealthyOverview ? "bg-[#6EE7B7]" : "bg-[#F59E0B]"
                }`}
              />
              <span className="font-mono text-xs text-[#6EE7B7] tracking-wider uppercase tabular-nums">
                Ops Console · v{data?.systemHealth.version || "2.0.0"}
              </span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold text-[#F8FAFC] tracking-tight">
              Ops &amp; CRM Console
            </h1>
            <p className="text-xs sm:text-sm text-[#94A3B8] mt-1 font-mono">
              Inquiries pipeline, traffic telemetry, Ask Sam KB, and Telegram · Cal.com · Resend ops.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={fetchDashboardData}
              disabled={refreshing}
              className="px-3.5 py-2 rounded-xl bg-[#0E1320] hover:bg-white/[0.06] border border-slate-400/[0.14] text-xs font-mono text-[#F8FAFC] flex items-center gap-2 cursor-pointer transition-all min-h-[42px]"
            >
              <RefreshCw
                size={14}
                className={refreshing ? "animate-spin text-[#6EE7B7]" : "text-[#94A3B8]"}
              />
              <span>Refresh</span>
            </button>

            <Link
              href="/admin/inquiries"
              className="px-4 py-2 rounded-xl bg-[#6EE7B7] hover:bg-[#34D399] text-[#07090F] font-semibold text-xs font-mono flex items-center gap-1.5 transition-all min-h-[42px]"
            >
              <Inbox size={15} />
              <span>Triage Leads</span>
            </Link>

            <a
              href="/"
              target="_blank"
              rel="noreferrer"
              className="px-3.5 py-2 rounded-xl bg-[#0E1320] hover:bg-white/[0.06] border border-slate-400/[0.14] text-xs font-mono text-[#F8FAFC] flex items-center gap-1.5 transition-all min-h-[42px]"
            >
              <Eye size={14} className="text-[#38BDF8]" />
              <span>View Site</span>
              <ArrowUpRight size={13} className="text-[#94A3B8]" />
            </a>
          </div>
        </div>

        {/* 4-Column KPI Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <MetricCard
            label="7-Day Visitors"
            value={isLoading ? "..." : (data?.analyticsSummary.totalVisitors ?? 0)}
            subtext={`${data?.analyticsSummary.totalPageViews ?? 0} page views`}
            icon={BarChart3}
            accentColor="cyan"
          />
          <MetricCard
            label="Inquiries"
            value={isLoading ? "..." : (data?.inquiries.length ?? 0)}
            badge={newInquiries.length > 0 ? `${newInquiries.length} NEW` : undefined}
            subtext="Inbound client pipeline"
            icon={Inbox}
            accentColor="gold"
          />
          <MetricCard
            label="Ask Sam KB"
            value={isLoading ? "..." : (data?.knowledgeCount ?? 0)}
            subtext={`Assistant: ${askSamStatus}`}
            icon={MessageSquare}
            accentColor="cyan"
          />
          <MetricCard
            label="System Health"
            value={healthLabel}
            subtext={`DB: ${dbStatus} · TG: ${data?.systemHealth.telegram || "..."}`}
            icon={Activity}
            accentColor={isHealthyOverview ? "mint" : "gold"}
          />
        </div>

        {/* Main Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Urgent Inquiries */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Inbox size={16} className="text-[#F59E0B]" />
                <h2 className="text-sm font-bold text-[#F8FAFC] font-mono uppercase tracking-wider">
                  Client Inquiries
                </h2>
                {newInquiries.length > 0 && (
                  <span className="px-2 py-0.5 rounded-full text-[10px] font-mono bg-[#F59E0B]/10 text-[#F59E0B] border border-[#F59E0B]/30 font-semibold tabular-nums">
                    {newInquiries.length} Action Required
                  </span>
                )}
              </div>
              <Link
                href="/admin/inquiries"
                className="text-xs font-mono text-[#6EE7B7] hover:underline flex items-center gap-1 min-h-[40px]"
              >
                <span>View all</span>
                <ChevronRight size={14} />
              </Link>
            </div>

            <div className="space-y-3">
              {isLoading ? (
                <div className="p-8 text-center rounded-xl bg-[#0E1320] border border-slate-400/[0.14] text-xs font-mono text-[#94A3B8]">
                  Loading inquiries...
                </div>
              ) : data && data.inquiries.length > 0 ? (
                data.inquiries.slice(0, 4).map((inq) => (
                  <Link
                    key={inq.id}
                    href={`/admin/inquiries?id=${inq.id}`}
                    className="p-4 rounded-xl bg-[#0E1320] hover:bg-[#131A2B] border border-slate-400/[0.14] hover:border-[#6EE7B7]/35 transition-all block group"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-2">
                      <div className="flex items-center gap-2.5 flex-wrap">
                        <StatusBadge status={inq.status} />
                        <span className="font-semibold text-sm text-[#F8FAFC] group-hover:text-[#6EE7B7] transition-colors">
                          {inq.name}
                        </span>
                        {inq.email && (
                          <span className="text-xs text-[#94A3B8] font-mono hidden sm:inline">
                            ({inq.email})
                          </span>
                        )}
                      </div>
                      <div className="text-[11px] font-mono text-[#94A3B8] flex items-center gap-1 tabular-nums">
                        <Clock size={12} />
                        <span>{new Date(inq.createdAt).toLocaleDateString()}</span>
                      </div>
                    </div>

                    <div className="text-xs font-mono text-[#38BDF8] mb-1">
                      {inq.serviceRequested}
                    </div>

                    <p className="text-xs text-[#94A3B8] line-clamp-2 leading-relaxed">
                      {inq.message}
                    </p>

                    {inq.privateNotes && (
                      <div className="mt-2.5 pt-2.5 border-t border-slate-400/[0.14] text-[11px] font-mono text-[#94A3B8]">
                        <span className="text-[#F59E0B] font-medium">Note:</span> {inq.privateNotes}
                      </div>
                    )}
                  </Link>
                ))
              ) : (
                <div className="p-8 text-center rounded-xl bg-[#0E1320] border border-slate-400/[0.14]">
                  <CheckCircle2 size={24} className="text-[#6EE7B7] mx-auto mb-2" />
                  <p className="text-xs font-mono text-[#94A3B8]">
                    No inquiries yet. Contact form and Telegram leads appear here automatically.
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* Quick Actions & System Diagnostics */}
          <div className="space-y-6">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <Layers size={16} className="text-[#6EE7B7]" />
                <h2 className="text-sm font-bold text-[#F8FAFC] font-mono uppercase tracking-wider">
                  Quick Actions
                </h2>
              </div>

              <div className="grid grid-cols-1 gap-2.5">
                <Link
                  href="/admin/inquiries"
                  className="p-3.5 rounded-xl bg-[#0E1320] hover:bg-[#131A2B] border border-slate-400/[0.14] hover:border-[#6EE7B7]/35 transition-all flex items-center justify-between group"
                >
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-lg bg-[#6EE7B7]/10 text-[#6EE7B7]">
                      <Inbox size={16} />
                    </div>
                    <div>
                      <div className="text-xs font-bold font-mono text-[#F8FAFC] group-hover:text-[#6EE7B7] transition-colors">
                        Inquiries CRM
                      </div>
                      <div className="text-[11px] text-[#94A3B8] font-mono">
                        Triage leads &amp; deal notes
                      </div>
                    </div>
                  </div>
                  <ChevronRight size={15} className="text-[#94A3B8] group-hover:text-[#6EE7B7]" />
                </Link>

                <Link
                  href="/admin/assistant"
                  className="p-3.5 rounded-xl bg-[#0E1320] hover:bg-[#131A2B] border border-slate-400/[0.14] hover:border-[#38BDF8]/35 transition-all flex items-center justify-between group"
                >
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-lg bg-[#38BDF8]/10 text-[#38BDF8]">
                      <MessageSquare size={16} />
                    </div>
                    <div>
                      <div className="text-xs font-bold font-mono text-[#F8FAFC] group-hover:text-[#38BDF8] transition-colors">
                        Ask Sam KB
                      </div>
                      <div className="text-[11px] text-[#94A3B8] font-mono">
                        Edit verified Q&amp;A grounding
                      </div>
                    </div>
                  </div>
                  <ChevronRight size={15} className="text-[#94A3B8] group-hover:text-[#38BDF8]" />
                </Link>

                <Link
                  href="/admin/settings"
                  className="p-3.5 rounded-xl bg-[#0E1320] hover:bg-[#131A2B] border border-slate-400/[0.14] hover:border-[#6EE7B7]/35 transition-all flex items-center justify-between group"
                >
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-lg bg-[#6EE7B7]/10 text-[#6EE7B7]">
                      <Settings size={16} />
                    </div>
                    <div>
                      <div className="text-xs font-bold font-mono text-[#F8FAFC] group-hover:text-[#6EE7B7] transition-colors">
                        Integrations &amp; Bot
                      </div>
                      <div className="text-[11px] text-[#94A3B8] font-mono">
                        Telegram, Cal.com, Resend, Gemini
                      </div>
                    </div>
                  </div>
                  <ChevronRight size={15} className="text-[#94A3B8] group-hover:text-[#6EE7B7]" />
                </Link>

                <Link
                  href="/admin/system"
                  className="p-3.5 rounded-xl bg-[#0E1320] hover:bg-[#131A2B] border border-slate-400/[0.14] hover:border-[#38BDF8]/35 transition-all flex items-center justify-between group"
                >
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-lg bg-[#38BDF8]/10 text-[#38BDF8]">
                      <Activity size={16} />
                    </div>
                    <div>
                      <div className="text-xs font-bold font-mono text-[#F8FAFC] group-hover:text-[#38BDF8] transition-colors">
                        System Health &amp; Backup
                      </div>
                      <div className="text-[11px] text-[#94A3B8] font-mono">
                        Audit stream &amp; SHA-256 export
                      </div>
                    </div>
                  </div>
                  <ChevronRight size={15} className="text-[#94A3B8] group-hover:text-[#38BDF8]" />
                </Link>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-[#0E1320] border border-slate-400/[0.14] space-y-3 font-mono">
              <div className="flex items-center justify-between pb-2.5 border-b border-slate-400/[0.14]">
                <div className="flex items-center gap-2">
                  <ShieldCheck
                    size={14}
                    className={isHealthyOverview ? "text-[#6EE7B7]" : "text-[#F59E0B]"}
                  />
                  <span className="text-xs font-bold text-[#F8FAFC]">System Diagnostics</span>
                </div>
                <StatusBadge status={isLoading ? "Checking" : dbStatus} />
              </div>

              <div className="space-y-2 text-[11px] tabular-nums">
                <div className="flex items-center justify-between text-[#94A3B8]">
                  <span>Database Layer</span>
                  <span className="text-[#F8FAFC]">{dbStatus}</span>
                </div>
                <div className="flex items-center justify-between text-[#94A3B8]">
                  <span>Telegram · Cal · Resend</span>
                  <span className="text-[#F8FAFC]">
                    {data?.systemHealth.telegram === "Configured" ? "TG" : "—"} ·{" "}
                    {data?.systemHealth.cal === "Configured" ? "Cal" : "—"} ·{" "}
                    {data?.systemHealth.resend === "Configured" ? "Resend" : "—"}
                  </span>
                </div>
                <div className="flex items-center justify-between text-[#94A3B8]">
                  <span>Console Version</span>
                  <span className="text-[#6EE7B7]">v{data?.systemHealth.version || "2.0.0"}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Supabase Audit Log Preview */}
        <div className="pt-2">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2 font-mono">
              <Activity size={16} className="text-[#6EE7B7]" />
              <h2 className="text-sm font-bold text-[#F8FAFC] uppercase tracking-wider">
                Live Audit Activity
              </h2>
            </div>
            <Link
              href="/admin/system"
              className="text-xs font-mono text-[#6EE7B7] hover:underline flex items-center gap-1"
            >
              <span>Audit details</span>
              <ChevronRight size={14} />
            </Link>
          </div>

          <div className="rounded-xl bg-[#0E1320] border border-slate-400/[0.14] divide-y divide-slate-400/[0.12] overflow-hidden">
            {isLoading ? (
              <div className="p-6 text-center text-xs font-mono text-[#94A3B8]">
                Loading activity logs...
              </div>
            ) : data && data.auditLogs.length > 0 ? (
              data.auditLogs.slice(0, 5).map((log) => (
                <div
                  key={log.id}
                  className="p-3.5 sm:p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2 font-mono text-xs hover:bg-white/[0.02] transition-colors"
                >
                  <div className="flex items-center gap-3 flex-wrap">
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

                  <div className="flex items-center gap-2.5 text-[#94A3B8] text-[11px] tabular-nums">
                    <span className="truncate">{log.actorEmail}</span>
                    <span>·</span>
                    <span>{new Date(log.createdAt).toLocaleTimeString()}</span>
                  </div>
                </div>
              ))
            ) : (
              <div className="p-6 text-center text-xs font-mono text-[#94A3B8]">
                No activity logs recorded yet.
              </div>
            )}
          </div>
        </div>
      </div>
    </AdminShell>
  );
}
