import React from "react";

export interface StatusBadgeProps {
  status: string;
  className?: string;
}

export default function StatusBadge({ status, className = "" }: StatusBadgeProps) {
  const normalized = (status || "").toUpperCase().trim();

  let colorClasses = "bg-slate-800/70 text-[#94A3B8] border-slate-400/20";

  switch (normalized) {
    case "PUBLISHED":
    case "SHIPPED":
    case "WON":
    case "HEALTHY":
    case "OPERATIONAL":
    case "ONLINE":
    case "QUALIFIED":
    case "CONFIGURED":
    case "ACTIVE":
    case "VERIFIED":
      colorClasses = "bg-[#6EE7B7]/10 text-[#6EE7B7] border-[#6EE7B7]/30";
      break;
    case "NEW":
    case "BUILDING":
    case "IN DEVELOPMENT":
    case "ACTIVE RESEARCH":
    case "CONTACTED":
      colorClasses = "bg-[#38BDF8]/10 text-[#38BDF8] border-[#38BDF8]/30";
      break;
    case "DRAFT":
    case "IDEA":
    case "DISCUSSING":
    case "PROPOSAL":
    case "TESTING":
    case "EXPERIMENTAL":
    case "EXPERIMENT":
    case "EXPERIMENTING":
    case "DEGRADED":
    case "PENDING":
    case "CHECKING":
    case "CHECKING...":
      colorClasses = "bg-[#F59E0B]/10 text-[#F59E0B] border-[#F59E0B]/30";
      break;
    case "ARCHIVED":
    case "NOT CONFIGURED":
    case "DISABLED":
      colorClasses = "bg-slate-800/70 text-[#94A3B8] border-slate-400/20";
      break;
    case "LOST":
    case "OFFLINE":
    case "ERROR":
      colorClasses = "bg-[#F43F5E]/10 text-[#F43F5E] border-[#F43F5E]/30";
      break;
  }

  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-mono uppercase tracking-wider border font-medium tabular-nums shrink-0 ${colorClasses} ${className}`}
    >
      <span className="w-1.5 h-1.5 rounded-full bg-current" />
      {status}
    </span>
  );
}
