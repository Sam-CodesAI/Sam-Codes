"use client";

import React, { useEffect, useState } from "react";
import {
  BarChart3,
  Users,
  Eye,
  Smartphone,
  Laptop,
  Compass,
  Clock,
  ShieldCheck,
  TrendingUp,
} from "lucide-react";
import AdminShell from "@/components/admin/AdminShell";
import MetricCard from "@/components/admin/MetricCard";
import { useToast } from "@/components/admin/ToastProvider";

interface AnalyticsData {
  totalVisitors: number;
  totalPageViews: number;
  totalSessions: number;
  totalInquiries: number;
  topSources: { source: string; count: number }[];
  devices: { device: string; count: number }[];
  timeline: { date: string; views: number; visitors: number }[];
}

export default function AdminAnalyticsPage() {
  const { showToast } = useToast();
  const [data, setData] = useState<AnalyticsData | null>(null);
  const [rangeDays, setRangeDays] = useState<number>(7);
  const [isLoading, setIsLoading] = useState(true);

  const fetchAnalytics = async (days: number) => {
    try {
      setIsLoading(true);
      const res = await fetch(`/api/admin/analytics?range=${days}`);
      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        showToast(err.error || "Failed to load analytics telemetry", "error");
        return;
      }
      const json = await res.json();
      setData(json.summary);
    } catch {
      showToast("Failed to load analytics telemetry", "error");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchAnalytics(rangeDays);
  }, [rangeDays]);

  const maxViews = Math.max(...(data?.timeline.map((t) => t.views) || [1]), 1);

  return (
    <AdminShell>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-400/[0.14]">
          <div>
            <div className="flex items-center gap-2 mb-1.5 font-mono text-xs text-[#6EE7B7] uppercase tracking-wider">
              <BarChart3 size={14} />
              <span>Real-Time Telemetry</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold text-[#F8FAFC] tracking-tight">
              Traffic &amp; Conversions
            </h1>
            <p className="text-xs sm:text-sm text-[#94A3B8] mt-1 font-mono">
              Privacy-first analytics stored cleanly in Supabase with zero third-party cookies.
            </p>
          </div>

          {/* Segmented Control */}
          <div className="inline-flex items-center gap-1 bg-[#0E1320] p-1 rounded-xl border border-slate-400/[0.14] self-start sm:self-auto">
            {[
              { label: "1D", days: 1 },
              { label: "7D", days: 7 },
              { label: "30D", days: 30 },
              { label: "90D", days: 90 },
            ].map((option) => (
              <button
                key={option.days}
                type="button"
                onClick={() => setRangeDays(option.days)}
                className={`px-3 py-1.5 rounded-lg text-xs font-mono transition-all cursor-pointer min-h-[38px] tabular-nums ${
                  rangeDays === option.days
                    ? "bg-[#6EE7B7] text-[#07090F] font-semibold"
                    : "text-[#94A3B8] hover:text-[#F8FAFC]"
                }`}
              >
                {option.label}
              </button>
            ))}
          </div>
        </div>

        {/* KPI Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <MetricCard
            label="Page Views"
            value={isLoading ? "..." : (data?.totalPageViews ?? 0)}
            subtext="Total authenticated loads"
            icon={Eye}
            accentColor="mint"
          />
          <MetricCard
            label="Unique Visitors"
            value={isLoading ? "..." : (data?.totalVisitors ?? 0)}
            subtext="Distinct client fingerprints"
            icon={Users}
            accentColor="cyan"
          />
          <MetricCard
            label="Client Sessions"
            value={isLoading ? "..." : (data?.totalSessions ?? 0)}
            subtext="Active browsing sessions"
            icon={Clock}
            accentColor="mint"
          />
          <MetricCard
            label="Inquiry Forms"
            value={isLoading ? "..." : (data?.totalInquiries ?? 0)}
            subtext="Qualified submissions"
            icon={TrendingUp}
            accentColor="gold"
          />
        </div>

        {/* Chart */}
        <div className="p-5 sm:p-6 rounded-xl bg-[#0E1320] border border-slate-400/[0.14] space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <h2 className="text-sm font-bold text-[#F8FAFC] font-mono uppercase tracking-wider tabular-nums">
                Activity Timeline ({rangeDays} Days)
              </h2>
              <p className="text-xs font-mono text-[#94A3B8]">
                Daily page views and distinct visitors
              </p>
            </div>

            <div className="flex items-center gap-4 text-xs font-mono">
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-sm bg-[#6EE7B7]" />
                <span className="text-[#94A3B8]">Views</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-sm bg-[#38BDF8]" />
                <span className="text-[#94A3B8]">Visitors</span>
              </div>
            </div>
          </div>

          <div className="pt-4 pb-2">
            {isLoading ? (
              <div className="h-44 flex items-center justify-center text-xs font-mono text-[#94A3B8]">
                Loading timeline...
              </div>
            ) : data && data.timeline.length > 0 ? (
              <div className="h-44 flex items-end gap-2 sm:gap-4 overflow-x-auto pb-2">
                {data.timeline.map((item, idx) => {
                  const viewHeight =
                    item.views === 0 ? 0 : Math.max(Math.round((item.views / maxViews) * 120), 4);
                  const visitorHeight =
                    item.visitors === 0
                      ? 0
                      : Math.max(Math.round((item.visitors / maxViews) * 120), 4);

                  return (
                    <div
                      key={idx}
                      className="flex-1 min-w-[28px] sm:min-w-[40px] flex flex-col items-center gap-1.5 group"
                    >
                      <div className="w-full flex items-end justify-center gap-1 h-32">
                        <div
                          style={{ height: `${viewHeight}px` }}
                          className={`w-2 sm:w-3.5 rounded-t transition-all ${
                            viewHeight === 0
                              ? "bg-slate-400/10"
                              : "bg-[#6EE7B7]/85 group-hover:bg-[#6EE7B7]"
                          }`}
                          title={`${item.views} Views`}
                        />
                        <div
                          style={{ height: `${visitorHeight}px` }}
                          className={`w-2 sm:w-3.5 rounded-t transition-all ${
                            visitorHeight === 0
                              ? "bg-slate-400/10"
                              : "bg-[#38BDF8]/85 group-hover:bg-[#38BDF8]"
                          }`}
                          title={`${item.visitors} Visitors`}
                        />
                      </div>
                      <span className="text-[10px] font-mono text-[#94A3B8] tabular-nums">
                        {item.date.split("-").slice(1).join("/")}
                      </span>
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="h-44 flex flex-col items-center justify-center text-xs font-mono text-[#94A3B8] space-y-2">
                <BarChart3 size={28} className="opacity-50" />
                <p>No activity recorded in this time range yet.</p>
              </div>
            )}
          </div>
        </div>

        {/* Breakdown Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-5 rounded-xl bg-[#0E1320] border border-slate-400/[0.14] space-y-4">
            <div className="flex items-center gap-2">
              <Compass size={16} className="text-[#6EE7B7]" />
              <h3 className="text-xs font-bold text-[#F8FAFC] font-mono uppercase tracking-wider">
                Traffic Acquisition Channels
              </h3>
            </div>

            <div className="space-y-2.5">
              {data && data.topSources.length > 0 ? (
                data.topSources.map((src, i) => (
                  <div
                    key={i}
                    className="p-3 rounded-xl bg-[#07090F] border border-slate-400/[0.14] flex items-center justify-between text-xs font-mono"
                  >
                    <span className="text-[#F8FAFC] capitalize">{src.source}</span>
                    <span className="px-2.5 py-0.5 rounded-full bg-[#6EE7B7]/10 text-[#6EE7B7] border border-[#6EE7B7]/25 font-semibold tabular-nums">
                      {src.count} visits
                    </span>
                  </div>
                ))
              ) : (
                <div className="p-6 text-center text-xs font-mono text-[#94A3B8]">
                  No referral sources recorded.
                </div>
              )}
            </div>
          </div>

          <div className="p-5 rounded-xl bg-[#0E1320] border border-slate-400/[0.14] space-y-4">
            <div className="flex items-center gap-2">
              <Smartphone size={16} className="text-[#38BDF8]" />
              <h3 className="text-xs font-bold text-[#F8FAFC] font-mono uppercase tracking-wider">
                Device Distribution
              </h3>
            </div>

            <div className="space-y-2.5">
              {data && data.devices.length > 0 ? (
                data.devices.map((dev, i) => (
                  <div
                    key={i}
                    className="p-3 rounded-xl bg-[#07090F] border border-slate-400/[0.14] flex items-center justify-between text-xs font-mono"
                  >
                    <div className="flex items-center gap-2">
                      {dev.device === "mobile" ? (
                        <Smartphone size={14} className="text-[#6EE7B7]" />
                      ) : (
                        <Laptop size={14} className="text-[#38BDF8]" />
                      )}
                      <span className="text-[#F8FAFC] capitalize">{dev.device}</span>
                    </div>
                    <span className="px-2.5 py-0.5 rounded-full bg-[#38BDF8]/10 text-[#38BDF8] border border-[#38BDF8]/25 font-semibold tabular-nums">
                      {dev.count} sessions
                    </span>
                  </div>
                ))
              ) : (
                <div className="p-6 text-center text-xs font-mono text-[#94A3B8]">
                  No device data recorded.
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Privacy Invariant */}
        <div className="p-4 rounded-xl bg-[#0E1320] border border-slate-400/[0.14] flex items-center gap-3 text-xs font-mono text-[#94A3B8]">
          <ShieldCheck size={16} className="text-[#6EE7B7] shrink-0" />
          <span>
            Privacy-first analytics: zero third-party cookies and zero client PII stored in telemetry events.
          </span>
        </div>
      </div>
    </AdminShell>
  );
}
