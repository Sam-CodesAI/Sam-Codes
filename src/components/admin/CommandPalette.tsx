"use client";

import React, { useState, useEffect, useMemo, useCallback, useRef } from "react";
import { useRouter } from "next/navigation";
import {
  Search,
  LayoutDashboard,
  Inbox,
  BarChart3,
  MessageSquare,
  Settings,
  Activity,
  ExternalLink,
  X,
} from "lucide-react";

interface CommandItem {
  id: string;
  title: string;
  category: string;
  icon: React.ComponentType<{ size: number; className?: string }>;
  href?: string;
  action?: () => void;
}

const COMMAND_ITEMS: CommandItem[] = [
  { id: "overview", title: "Overview", category: "Ops & CRM", icon: LayoutDashboard, href: "/admin" },
  { id: "inquiries", title: "Inquiries Pipeline", category: "Ops & CRM", icon: Inbox, href: "/admin/inquiries" },
  { id: "analytics", title: "Analytics & Conversions", category: "Ops & CRM", icon: BarChart3, href: "/admin/analytics" },
  { id: "assistant", title: "Ask Sam KB", category: "Ops & CRM", icon: MessageSquare, href: "/admin/assistant" },
  { id: "integrations", title: "Integrations (Telegram · Cal · Resend · Gemini)", category: "Infrastructure", icon: Settings, href: "/admin/settings" },
  { id: "system", title: "System Health & Audit Backup", category: "Infrastructure", icon: Activity, href: "/admin/system" },
  {
    id: "view-live",
    title: "View Public Portfolio",
    category: "External",
    icon: ExternalLink,
    action: () => window.open("/", "_blank"),
  },
];

export default function CommandPalette({
  isOpen,
  onClose,
}: {
  isOpen: boolean;
  onClose: () => void;
}) {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [selectedIndex, setSelectedIndex] = useState(0);
  const selectedIndexRef = useRef(0);

  const filtered = useMemo(
    () =>
      COMMAND_ITEMS.filter(
        (item) =>
          item.title.toLowerCase().includes(query.toLowerCase()) ||
          item.category.toLowerCase().includes(query.toLowerCase())
      ),
    [query]
  );

  const handleClose = useCallback(() => {
    setQuery("");
    selectedIndexRef.current = 0;
    setSelectedIndex(0);
    onClose();
  }, [onClose]);

  const handleSelect = useCallback(
    (item: CommandItem) => {
      if (item.href) router.push(item.href);
      if (item.action) item.action();
      handleClose();
    },
    [router, handleClose]
  );

  useEffect(() => {
    selectedIndexRef.current = 0;
    setSelectedIndex(0);
  }, [query, isOpen]);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        handleClose();
        return;
      }

      if (filtered.length === 0) return;

      if (e.key === "ArrowDown") {
        e.preventDefault();
        const next = (selectedIndexRef.current + 1) % filtered.length;
        selectedIndexRef.current = next;
        setSelectedIndex(next);
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        const next = (selectedIndexRef.current - 1 + filtered.length) % filtered.length;
        selectedIndexRef.current = next;
        setSelectedIndex(next);
      } else if (e.key === "Enter") {
        e.preventDefault();
        const chosen = filtered[selectedIndexRef.current] || filtered[0];
        if (chosen) handleSelect(chosen);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, filtered, handleSelect, handleClose]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Command Palette"
      onClick={handleClose}
      className="fixed inset-0 z-50 flex items-start justify-center p-4 sm:pt-24 bg-[#07090F]/85 backdrop-blur-sm"
    >
      <div
        className="w-full max-w-xl rounded-xl bg-[#0B0F1A] border border-slate-400/[0.18] shadow-2xl overflow-hidden flex flex-col max-h-[80vh]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 px-4 py-3.5 border-b border-slate-400/[0.14] bg-[#0E1320]">
          <Search size={17} className="text-[#6EE7B7] shrink-0" />
          <input
            type="text"
            placeholder="Jump to route or action..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            autoFocus
            className="w-full bg-transparent text-sm text-[#F8FAFC] placeholder:text-[#94A3B8] focus:outline-none font-mono"
          />
          <button
            type="button"
            onClick={handleClose}
            aria-label="Close command palette"
            className="p-1.5 rounded-lg hover:bg-white/10 text-[#94A3B8] hover:text-[#F8FAFC] transition-colors cursor-pointer"
          >
            <X size={16} />
          </button>
        </div>

        <div className="overflow-y-auto p-2 space-y-1 bg-[#0B0F1A]">
          {filtered.length > 0 ? (
            filtered.map((item, idx) => {
              const Icon = item.icon;
              const isHighlighted = idx === selectedIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  onMouseEnter={() => {
                    selectedIndexRef.current = idx;
                    setSelectedIndex(idx);
                  }}
                  onClick={() => handleSelect(item)}
                  className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl transition-all text-left text-xs font-mono group cursor-pointer border ${
                    isHighlighted
                      ? "bg-[#6EE7B7]/12 text-[#6EE7B7] border-[#6EE7B7]/35"
                      : "text-[#F8FAFC] hover:bg-white/[0.04] border-transparent"
                  }`}
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <div
                      className={`p-1.5 rounded-lg border transition-colors shrink-0 ${
                        isHighlighted
                          ? "bg-[#6EE7B7]/15 border-[#6EE7B7]/40 text-[#6EE7B7]"
                          : "bg-[#0E1320] border-slate-400/[0.14] text-[#94A3B8]"
                      }`}
                    >
                      <Icon size={15} />
                    </div>
                    <span className="truncate">{item.title}</span>
                  </div>
                  <span className="text-[10px] uppercase text-[#94A3B8] px-2 py-0.5 rounded bg-[#0E1320] border border-slate-400/[0.12] shrink-0 ml-2">
                    {item.category}
                  </span>
                </button>
              );
            })
          ) : (
            <div className="p-8 text-center text-xs text-[#94A3B8] font-mono">
              No matching commands or routes found.
            </div>
          )}
        </div>

        <div className="px-4 py-2.5 border-t border-slate-400/[0.14] bg-[#0E1320] flex items-center justify-between text-[10px] font-mono text-[#94A3B8]">
          <span>ArrowUp/Down · Enter · Click</span>
          <span>Escape to close</span>
        </div>
      </div>
    </div>
  );
}
