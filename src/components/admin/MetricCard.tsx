import React from "react";

export interface MetricCardProps {
  label: string;
  value: string | number;
  subtext?: string;
  icon: React.ComponentType<{ size: number; className?: string }>;
  accentColor?: "mint" | "cyan" | "gold" | "rose";
  badge?: string;
}

export default function MetricCard({
  label,
  value,
  subtext,
  icon: Icon,
  accentColor = "mint",
  badge,
}: MetricCardProps) {
  const accentClasses = {
    mint: "text-[#6EE7B7] bg-[#6EE7B7]/10 border-[#6EE7B7]/25",
    cyan: "text-[#38BDF8] bg-[#38BDF8]/10 border-[#38BDF8]/25",
    gold: "text-[#F59E0B] bg-[#F59E0B]/10 border-[#F59E0B]/25",
    rose: "text-[#F43F5E] bg-[#F43F5E]/10 border-[#F43F5E]/25",
  }[accentColor];

  return (
    <div className="p-4 sm:p-5 rounded-xl bg-[#0E1320] border border-slate-400/[0.14] hover:border-[#6EE7B7]/30 transition-all flex flex-col justify-between group">
      <div className="flex items-center justify-between gap-2 mb-3">
        <span className="text-[11px] font-mono uppercase tracking-wider text-[#94A3B8]">
          {label}
        </span>
        <div
          className={`p-2 rounded-xl border ${accentClasses} transition-transform group-hover:scale-105`}
        >
          <Icon size={16} />
        </div>
      </div>

      <div>
        <div className="flex items-baseline gap-2 flex-wrap">
          <div className="text-2xl sm:text-3xl font-bold font-mono text-[#F8FAFC] tracking-tight tabular-nums">
            {value}
          </div>
          {badge && (
            <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-[#6EE7B7]/10 text-[#6EE7B7] border border-[#6EE7B7]/25 tabular-nums">
              {badge}
            </span>
          )}
        </div>
        {subtext && (
          <p className="text-xs font-mono text-[#94A3B8] mt-1.5 tabular-nums">
            {subtext}
          </p>
        )}
      </div>
    </div>
  );
}
