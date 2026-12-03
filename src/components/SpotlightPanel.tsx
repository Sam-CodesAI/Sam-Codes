"use client";

import React, { useRef } from "react";

interface SpotlightPanelProps {
  children: React.ReactNode;
  className?: string;
}

export default function SpotlightPanel({
  children,
  className = "",
}: SpotlightPanelProps) {
  const cardRef = useRef<HTMLDivElement | null>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${e.clientX - rect.left}px`);
    el.style.setProperty("--my", `${e.clientY - rect.top}px`);
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      className={`group relative glass-panel rounded-xl transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-0.5 hover:border-[#6EE7B7]/35 ${className}`}
    >
      {/* Subtle mouse-tracking radial ice-mint & glacier-cyan spotlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        style={{
          background:
            "radial-gradient(420px circle at var(--mx, 50%) var(--my, 50%), rgba(110, 231, 183, 0.10), rgba(56, 189, 248, 0.05) 42%, transparent 72%)",
        }}
      />

      <div className="relative z-10 h-full flex flex-col">{children}</div>
    </div>
  );
}
