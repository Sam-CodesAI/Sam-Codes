"use client";

import React, { useRef } from "react";

interface SpotlightPanelProps {
  children: React.ReactNode;
  className?: string;
  showBrackets?: boolean;
}

export default function SpotlightPanel({
  children,
  className = "",
  showBrackets = false,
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
      className={`group relative hud-panel rounded-lg transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1 hover:border-[#00E5FF]/40 ${className}`}
    >
      {/* Mouse-tracking radial cyan/violet spotlight layer */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        style={{
          background:
            "radial-gradient(420px circle at var(--mx, 50%) var(--my, 50%), rgba(0, 229, 255, 0.11), rgba(124, 58, 237, 0.05) 42%, transparent 72%)",
        }}
      />

      {showBrackets && (
        <>
          <span aria-hidden="true" className="pointer-events-none absolute -top-px -left-px w-2.5 h-2.5 border-t border-l border-[#00E5FF]/60" />
          <span aria-hidden="true" className="pointer-events-none absolute -top-px -right-px w-2.5 h-2.5 border-t border-r border-[#00E5FF]/60" />
          <span aria-hidden="true" className="pointer-events-none absolute -bottom-px -left-px w-2.5 h-2.5 border-b border-l border-[#00E5FF]/60" />
          <span aria-hidden="true" className="pointer-events-none absolute -bottom-px -right-px w-2.5 h-2.5 border-b border-r border-[#00E5FF]/60" />
        </>
      )}

      <div className="relative z-10 h-full flex flex-col">{children}</div>
    </div>
  );
}
