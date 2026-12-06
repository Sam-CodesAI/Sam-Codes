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
      className="fixed inset-0 z-50 flex items-start justify-center p-4 sm:pt-24 bg-black/80 backdrop-blur-md animate-fade-in"
    >
      <div
        className="w-full max-w-xl rounded-2xl bg-[#090d16] border border-white/[0.12] shadow-2xl overflow-hidden flex flex-col max-h-[80vh]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 px-4 py-3.5 border-b border-white/[0.08] bg-white/[0.02]">
          <Search size={18} className="text-sky-400 shrink-0" />
          <input
            type="text"
            placeholder="Jump to route or action..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            autoFocus
            className="w-full bg-transparent text-sm text-white placeholder:text-slate-500 focus:outline-none font-mono"
          />
          <button
            type="button"
            onClick={handleClose}
            aria-label="Close command palette"
            className="p-1 rounded-full hover:bg-white/10 text-slate-400 hover:text-white transition-colors cursor-pointer"
          >
            <X size={16} />
          </button>
        </div>

        <div className="overflow-y-auto p-2 space-y-1">
          {filtered.length > 0 ? (
            filtered.map((item, idx) => {
              const Icon = item.icon;
              const isHighlighted = idx === selectedIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  onMouseEnter={() => setSelectedIndex(idx)}
                  onClick={() => handleSelect(item)}
                  className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl transition-all text-left text-xs font-mono group cursor-pointer ${
                    isHighlighted
                      ? "bg-sky-500/15 text-white border border-sky-500/30"
                      : "text-slate-300 hover:bg-white/[0.06] hover:text-white border border-transparent"
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <div
                      className={`p-1.5 rounded-lg border transition-colors ${
                        isHighlighted
                          ? "bg-sky-500/15 border-sky-500/40 text-sky-400"
                          : "bg-white/[0.03] border-white/[0.06] text-slate-400 group-hover:border-sky-500/40 group-hover:text-sky-400"
                      }`}
                    >
                      <Icon size={15} />
                    </div>
                    <span>{item.title}</span>
                  </div>
                  <span className="text-[10px] uppercase text-slate-400 px-2 py-0.5 rounded bg-white/[0.03]">
                    {item.category}
                  </span>
                </button>
              );
            })
          ) : (
            <div className="p-8 text-center text-xs text-slate-400 font-mono">
              No matching commands or routes found.
            </div>
          )}
        </div>

        <div className="px-4 py-2.5 border-t border-white/[0.06] bg-white/[0.01] flex items-center justify-between text-[10px] font-mono text-slate-400">
          <span>Navigate: ↑↓ / Enter / Click</span>
          <span>ESC to close</span>
        </div>
      </div>
    </div>
  );
}
