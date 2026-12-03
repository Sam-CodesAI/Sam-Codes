"use client";

import React from "react";

interface StackItem {
  name: string;
  accent: string;
  icon: React.ReactNode;
}

const STACK_TOOLS: StackItem[] = [
  {
    name: "Rust",
    accent: "#F59E0B",
    icon: (
      <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="1.8">
        <circle cx="12" cy="12" r="7" />
        <path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M19.1 4.9L17 7M7 17l-2.1 2.1" />
        <circle cx="12" cy="12" r="2.2" fill="currentColor" />
      </svg>
    ),
  },
  {
    name: "Python",
    accent: "#38BDF8",
    icon: (
      <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M12 3c-3 0-4 1.3-4 3.5V9h5v1.5H6.5C4.5 10.5 3 12 3 14.5S4.5 18 6.5 18H8v-2.2c0-1.5 1.2-2.8 2.8-2.8h4.7c1.4 0 2.5-1.1 2.5-2.5V6.5C18 4.3 16 3 12 3Z" />
        <path d="M16 9.5h1.5C19.5 9.5 21 11 21 13.5S19.5 17.5 17.5 17.5H16v1c0 1.4-1.3 2.5-4 2.5s-4-1.1-4-3v-2h5" />
      </svg>
    ),
  },
  {
    name: "TypeScript",
    accent: "#38BDF8",
    icon: (
      <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="1.8">
        <rect x="3" y="3" width="18" height="18" rx="3" />
        <path d="M7.5 11h5M10 11v6.5M14.5 16.5c.6.6 1.4.9 2.3.8 1-.1 1.7-.7 1.7-1.6 0-.8-.6-1.3-1.8-1.6-1.2-.3-1.9-.8-1.9-1.6 0-.9.8-1.5 1.8-1.5.8 0 1.5.2 2 .7" />
      </svg>
    ),
  },
  {
    name: "Node.js",
    accent: "#6EE7B7",
    icon: (
      <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="1.8">
        <polygon points="12 2.5 20 7 20 17 12 21.5 4 17 4 7 12 2.5" />
        <path d="M9.5 14.5V9.5l5 5V9.5" />
      </svg>
    ),
  },
  {
    name: "Next.js",
    accent: "#F8FAFC",
    icon: (
      <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="1.8">
        <circle cx="12" cy="12" r="9" />
        <path d="M9 15.5V8.5l8 10M15 8.5v4" />
      </svg>
    ),
  },
  {
    name: "FastAPI",
    accent: "#6EE7B7",
    icon: (
      <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="1.8">
        <circle cx="12" cy="12" r="9" />
        <path d="M13 6.5 8.5 13h3.5l-1 4.5 4.5-6.5H12l1-4.5Z" fill="currentColor" />
      </svg>
    ),
  },
  {
    name: "Tailwind CSS",
    accent: "#38BDF8",
    icon: (
      <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M4 10c1.3-3 3.2-4.5 5.6-4.5 3.6 0 4.1 2.7 5.9 3.2 1.2.3 2.3-.1 3.5-1.2-1.3 3-3.2 4.5-5.6 4.5-3.6 0-4.1-2.7-5.9-3.2-1.2-.3-2.3.1-3.5 1.2Z" />
        <path d="M4 17c1.3-3 3.2-4.5 5.6-4.5 3.6 0 4.1 2.7 5.9 3.2 1.2.3 2.3-.1 3.5-1.2-1.3 3-3.2 4.5-5.6 4.5-3.6 0-4.1-2.7-5.9-3.2-1.2-.3-2.3.1-3.5 1.2Z" />
      </svg>
    ),
  },
  {
    name: "PyO3",
    accent: "#F59E0B",
    icon: (
      <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M7 7h6v6H7z" />
        <path d="M11 11h6v6h-6z" />
      </svg>
    ),
  },
  {
    name: "napi-rs",
    accent: "#6EE7B7",
    icon: (
      <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M5 12h14M12 5v14" />
        <circle cx="5" cy="12" r="2" fill="currentColor" />
        <circle cx="19" cy="12" r="2" fill="currentColor" />
        <circle cx="12" cy="5" r="2" fill="currentColor" />
        <circle cx="12" cy="19" r="2" fill="currentColor" />
      </svg>
    ),
  },
  {
    name: "Supabase",
    accent: "#6EE7B7",
    icon: (
      <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M13 3L5.5 13.5H12L11 21l7.5-10.5H12L13 3Z" />
      </svg>
    ),
  },
  {
    name: "Vercel",
    accent: "#F8FAFC",
    icon: (
      <svg viewBox="0 0 24 24" className="w-4 h-4" fill="currentColor">
        <polygon points="12 4 21 19.5 3 19.5" />
      </svg>
    ),
  },
  {
    name: "Docker",
    accent: "#38BDF8",
    icon: (
      <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M4 13h15c-.5 3.8-3.3 6-7.5 6S4.5 16.8 4 13Z" />
        <rect x="6" y="9" width="3" height="3" />
        <rect x="10" y="9" width="3" height="3" />
        <rect x="14" y="9" width="3" height="3" />
        <rect x="10" y="5.5" width="3" height="3" />
      </svg>
    ),
  },
  {
    name: "GitHub Actions",
    accent: "#38BDF8",
    icon: (
      <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="1.8">
        <circle cx="6.5" cy="6.5" r="2.5" />
        <circle cx="17.5" cy="6.5" r="2.5" />
        <circle cx="12" cy="17.5" r="2.5" />
        <path d="M8.8 7.6l6.4 0M7.5 8.8l3.4 6.4M16.5 8.8l-3.4 6.4" />
      </svg>
    ),
  },
  {
    name: "gRPC",
    accent: "#6EE7B7",
    icon: (
      <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="1.8">
        <rect x="3" y="6" width="6" height="12" rx="1.5" />
        <rect x="15" y="6" width="6" height="12" rx="1.5" />
        <path d="M9 10h6M9 14h6" />
      </svg>
    ),
  },
];

// Gentle sine-wave vertical offsets in px
const WAVE_OFFSETS = [-10, -4, 6, 10, 5, -5, -10, -3, 7, 10, 4, -6, -9, 2];

export default function TechWave() {
  const repeated = [...STACK_TOOLS, ...STACK_TOOLS];

  return (
    <section
      aria-label="Core Engineering Stack"
      className="relative py-8 sm:py-10 border-b border-slate-400/15 overflow-hidden"
    >
      {/* Edge Fade Masks */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 w-16 sm:w-28 z-10 bg-gradient-to-r from-[#07090F] to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 w-16 sm:w-28 z-10 bg-gradient-to-l from-[#07090F] to-transparent"
      />

      <div className="tech-marquee-wrap py-3">
        <div className="tech-marquee-track items-center gap-3.5 px-2">
          {repeated.map((tool, index) => {
            const offset = WAVE_OFFSETS[index % WAVE_OFFSETS.length];
            return (
              <div
                key={`${tool.name}-${index}`}
                style={{ transform: `translateY(${offset}px)` }}
                className="shrink-0 inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-[#0E1320]/90 border border-slate-400/15 hover:border-[#6EE7B7]/60 hover:shadow-[0_0_20px_rgba(110,231,183,0.18)] backdrop-blur-md transition-all duration-300 cursor-default"
              >
                <span style={{ color: tool.accent }} className="shrink-0">
                  {tool.icon}
                </span>
                <span className="text-xs font-mono font-medium text-[#F8FAFC] whitespace-nowrap">
                  {tool.name}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
