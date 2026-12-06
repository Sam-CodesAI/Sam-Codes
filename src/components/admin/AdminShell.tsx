"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  LayoutDashboard,
  Inbox,
  BarChart3,
  MessageSquare,
  Settings,
  Activity,
  ExternalLink,
  Search,
  LogOut,
  Terminal,
  Menu,
  X,
} from "lucide-react";
import { useToast } from "@/components/admin/ToastProvider";
import CommandPalette from "@/components/admin/CommandPalette";

interface NavItem {
  name: string;
  shortName: string;
  href: string;
  icon: React.ComponentType<{ size: number; className?: string }>;
}

const PRIMARY_NAV: NavItem[] = [
  { name: "Overview", shortName: "Overview", href: "/admin", icon: LayoutDashboard },
  { name: "Inquiries", shortName: "Inquiries", href: "/admin/inquiries", icon: Inbox },
  { name: "Analytics", shortName: "Analytics", href: "/admin/analytics", icon: BarChart3 },
  { name: "Ask Sam KB", shortName: "Ask Sam", href: "/admin/assistant", icon: MessageSquare },
];

const SECONDARY_NAV: NavItem[] = [
  { name: "Integrations", shortName: "Integrations", href: "/admin/settings", icon: Settings },
  { name: "System", shortName: "System", href: "/admin/system", icon: Activity },
];

const ALL_NAV: NavItem[] = [...PRIMARY_NAV, ...SECONDARY_NAV];

function ShellInner({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const { showToast } = useToast();
  const [commandPaletteOpen, setCommandPaletteOpen] = useState(false);
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);
  const [isLoggingOut, setIsLoggingOut] = useState(false);

  const activeNav =
    ALL_NAV.find((item) =>
      item.href === "/admin" ? pathname === "/admin" : pathname.startsWith(item.href)
    ) || PRIMARY_NAV[0];

  useEffect(() => {
    setMobileDrawerOpen(false);
  }, [pathname]);

  useEffect(() => {
    const handleGlobalKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setCommandPaletteOpen((open) => !open);
      }
    };
    window.addEventListener("keydown", handleGlobalKeyDown);
    return () => window.removeEventListener("keydown", handleGlobalKeyDown);
  }, []);

  const handleLogout = async () => {
    setIsLoggingOut(true);
    try {
      const res = await fetch("/api/admin/logout", { method: "POST" });
      if (!res.ok) {
        showToast("Failed to sign out", "error");
        return;
      }
      showToast("Signed out successfully", "info");
      router.push("/admin/login");
      router.refresh();
    } catch {
      showToast("Failed to sign out", "error");
    } finally {
      setIsLoggingOut(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#07090F] text-[#F8FAFC] flex flex-col lg:flex-row overflow-x-clip">
      {/* DESKTOP DARK-GLASS SIDEBAR */}
      <aside className="hidden lg:flex flex-col w-64 border-r border-slate-400/[0.14] bg-[#0E1320]/85 backdrop-blur-xl shrink-0 sticky top-0 h-screen z-30 justify-between p-4">
        <div>
          <div className="flex items-center justify-between pb-4 mb-5 border-b border-slate-400/[0.14]">
            <Link href="/admin" className="flex items-center gap-2.5 group">
              <div className="w-8 h-8 rounded-xl bg-[#6EE7B7]/10 border border-[#6EE7B7]/30 text-[#6EE7B7] flex items-center justify-center group-hover:scale-105 transition-transform">
                <Terminal size={16} />
              </div>
              <div>
                <span className="font-mono text-xs font-bold tracking-wider text-[#F8FAFC] block">
                  SAM CODES
                </span>
                <span className="inline-flex items-center gap-1.5 font-mono text-[10px] text-[#6EE7B7] tracking-wider uppercase mt-0.5">
                  OPS v2.0.0
                </span>
              </div>
            </Link>

            <span
              className="w-2 h-2 rounded-full bg-[#6EE7B7] shadow-[0_0_8px_rgba(110,231,183,0.7)]"
              title="Ops Console Live"
            />
          </div>

          <div className="space-y-1 mb-6">
            <div className="text-[10px] font-mono text-[#94A3B8] uppercase tracking-widest px-3 mb-2">
              Ops &amp; CRM
            </div>
            {PRIMARY_NAV.map((item) => {
              const Icon = item.icon;
              const isActive =
                item.href === "/admin"
                  ? pathname === "/admin"
                  : pathname.startsWith(item.href);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-medium transition-all group border ${
                    isActive
                      ? "bg-[#6EE7B7]/10 text-[#6EE7B7] border-[#6EE7B7]/35 font-semibold"
                      : "border-transparent text-[#94A3B8] hover:text-[#F8FAFC] hover:bg-white/[0.03]"
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <Icon
                      size={16}
                      className={
                        isActive
                          ? "text-[#6EE7B7]"
                          : "text-[#94A3B8] group-hover:text-[#F8FAFC]"
                      }
                    />
                    <span>{item.name}</span>
                  </div>
                  {isActive && <span className="w-1.5 h-1.5 rounded-full bg-[#6EE7B7]" />}
                </Link>
              );
            })}
          </div>

          <div className="space-y-1">
            <div className="text-[10px] font-mono text-[#94A3B8] uppercase tracking-widest px-3 mb-2">
              Infrastructure
            </div>
            {SECONDARY_NAV.map((item) => {
              const Icon = item.icon;
              const isActive = pathname.startsWith(item.href);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-medium transition-all group border ${
                    isActive
                      ? "bg-[#6EE7B7]/10 text-[#6EE7B7] border-[#6EE7B7]/35 font-semibold"
                      : "border-transparent text-[#94A3B8] hover:text-[#F8FAFC] hover:bg-white/[0.03]"
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <Icon
                      size={15}
                      className={
                        isActive
                          ? "text-[#6EE7B7]"
                          : "text-[#94A3B8] group-hover:text-[#F8FAFC]"
                      }
                    />
                    <span>{item.name}</span>
                  </div>
                  {isActive && <span className="w-1.5 h-1.5 rounded-full bg-[#6EE7B7]" />}
                </Link>
              );
            })}
          </div>
        </div>

        {/* Desktop Footer */}
        <div className="pt-4 border-t border-slate-400/[0.14] space-y-2.5">
          <a
            href="/"
            target="_blank"
            rel="noreferrer"
            className="w-full flex items-center justify-between px-3 py-2.5 rounded-xl bg-[#07090F]/70 hover:bg-white/[0.05] text-xs font-mono text-[#F8FAFC] transition-all border border-slate-400/[0.14] hover:border-[#6EE7B7]/30"
          >
            <div className="flex items-center gap-2">
              <ExternalLink size={13} className="text-[#6EE7B7]" />
              <span>Public Portfolio</span>
            </div>
            <span className="text-[10px] text-[#94A3B8]">Live ↗</span>
          </a>

          <div className="flex items-center justify-between px-3 py-2 rounded-xl bg-[#07090F]/50 border border-slate-400/[0.1]">
            <div>
              <div className="text-xs font-semibold text-[#F8FAFC]">Samarth N.</div>
              <div className="text-[10px] font-mono text-[#6EE7B7]">SUPER_ADMIN</div>
            </div>
            <button
              type="button"
              onClick={handleLogout}
              disabled={isLoggingOut}
              className="p-2 rounded-lg hover:bg-[#F43F5E]/15 text-[#94A3B8] hover:text-[#F43F5E] transition-colors cursor-pointer disabled:opacity-50"
              title="Sign Out"
              aria-label="Sign Out"
            >
              <LogOut size={15} />
            </button>
          </div>
        </div>
      </aside>

      {/* MOBILE SLIDE-OVER DRAWER */}
      {mobileDrawerOpen && (
        <div
          className="lg:hidden fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex"
          onClick={() => setMobileDrawerOpen(false)}
        >
          <div
            className="w-72 max-w-[85vw] bg-[#0E1320] border-r border-slate-400/[0.14] h-full p-4 flex flex-col justify-between shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div>
              <div className="flex items-center justify-between pb-4 mb-4 border-b border-slate-400/[0.14]">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-xl bg-[#6EE7B7]/10 border border-[#6EE7B7]/30 text-[#6EE7B7] flex items-center justify-center">
                    <Terminal size={16} />
                  </div>
                  <div>
                    <div className="font-mono text-xs font-bold text-[#F8FAFC]">SAM CODES</div>
                    <div className="font-mono text-[10px] text-[#6EE7B7]">OPS v2.0.0</div>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setMobileDrawerOpen(false)}
                  aria-label="Close navigation menu"
                  className="p-2 rounded-lg text-[#94A3B8] hover:text-[#F8FAFC] hover:bg-white/[0.06] cursor-pointer min-h-[44px] min-w-[44px] flex items-center justify-center"
                >
                  <X size={18} />
                </button>
              </div>

              <div className="space-y-1">
                {ALL_NAV.map((item) => {
                  const Icon = item.icon;
                  const isActive =
                    item.href === "/admin"
                      ? pathname === "/admin"
                      : pathname.startsWith(item.href);

                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      className={`flex items-center justify-between px-3 py-3 rounded-xl text-xs font-medium border transition-all min-h-[44px] ${
                        isActive
                          ? "bg-[#6EE7B7]/10 text-[#6EE7B7] border-[#6EE7B7]/35 font-semibold"
                          : "border-transparent text-[#94A3B8] hover:text-[#F8FAFC] hover:bg-white/[0.04]"
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <Icon size={16} />
                        <span>{item.name}</span>
                      </div>
                      {isActive && <span className="w-1.5 h-1.5 rounded-full bg-[#6EE7B7]" />}
                    </Link>
                  );
                })}
              </div>
            </div>

            <div className="pt-4 border-t border-slate-400/[0.14] space-y-2">
              <a
                href="/"
                target="_blank"
                rel="noreferrer"
                className="w-full flex items-center justify-between px-3 py-2.5 rounded-xl bg-[#07090F] text-xs font-mono text-[#F8FAFC] border border-slate-400/[0.14] min-h-[44px]"
              >
                <span className="flex items-center gap-2">
                  <ExternalLink size={14} className="text-[#6EE7B7]" />
                  Public Portfolio
                </span>
                <span className="text-[#94A3B8]">Live ↗</span>
              </a>

              <button
                type="button"
                onClick={handleLogout}
                disabled={isLoggingOut}
                className="w-full flex items-center justify-center gap-2 px-3 py-2.5 rounded-xl bg-[#F43F5E]/10 hover:bg-[#F43F5E]/20 text-[#F43F5E] border border-[#F43F5E]/25 text-xs font-mono font-semibold cursor-pointer min-h-[44px] disabled:opacity-50"
              >
                <LogOut size={14} />
                <span>{isLoggingOut ? "Signing out..." : "Sign Out"}</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* RIGHT WORKSPACE COLUMN */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* TOP HEADER BAR (Desktop + Mobile) */}
        <header className="sticky top-0 z-20 h-14 px-4 sm:px-6 lg:px-8 bg-[#07090F]/85 backdrop-blur-xl border-b border-slate-400/[0.14] flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setMobileDrawerOpen(true)}
              aria-label="Open navigation menu"
              className="lg:hidden p-2 -ml-1 rounded-xl bg-[#0E1320] border border-slate-400/[0.14] text-[#F8FAFC] hover:border-[#6EE7B7]/40 cursor-pointer min-h-[40px] min-w-[40px] flex items-center justify-center"
            >
              <Menu size={17} />
            </button>

            <div className="flex items-center gap-2 min-w-0">
              <span className="lg:hidden font-mono text-xs font-bold text-[#F8FAFC] shrink-0">
                SAM CODES
              </span>
              <span className="lg:hidden text-[#94A3B8] text-xs">·</span>
              <span className="text-xs font-mono text-[#94A3B8] truncate">
                {activeNav.name}
              </span>
              <span className="hidden sm:inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-[10px] font-mono bg-[#6EE7B7]/10 text-[#6EE7B7] border border-[#6EE7B7]/25 tabular-nums">
                OPS v2.0.0
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setCommandPaletteOpen(true)}
              aria-label="Open Command Palette"
              className="flex items-center gap-2.5 px-3 py-1.5 rounded-xl bg-[#0E1320] hover:bg-[#131A2B] border border-slate-400/[0.14] hover:border-[#6EE7B7]/35 text-xs font-mono text-[#94A3B8] hover:text-[#F8FAFC] transition-all cursor-pointer min-h-[38px]"
            >
              <Search size={14} className="text-[#6EE7B7]" />
              <span className="hidden sm:inline">Search commands...</span>
              <kbd className="px-1.5 py-0.5 rounded bg-[#07090F] text-[10px] text-[#94A3B8] border border-slate-400/[0.14]">
                ⌘K
              </kbd>
            </button>

            <a
              href="/"
              target="_blank"
              rel="noreferrer"
              aria-label="View Public Portfolio"
              className="lg:hidden p-2 rounded-xl bg-[#0E1320] border border-slate-400/[0.14] text-[#6EE7B7] min-h-[38px] min-w-[38px] flex items-center justify-center"
            >
              <ExternalLink size={15} />
            </a>
          </div>
        </header>

        {/* MAIN ADMIN CONTENT */}
        <main className="flex-1 w-full max-w-6xl mx-auto p-4 sm:p-6 lg:p-8 pb-24 lg:pb-10 min-w-0">
          {children}
        </main>
      </div>

      {/* MOBILE BOTTOM NAVIGATION */}
      <nav className="lg:hidden fixed bottom-0 left-0 right-0 z-30 bg-[#0E1320]/95 border-t border-slate-400/[0.14] backdrop-blur-xl px-1 py-1 flex items-center justify-around">
        {[...PRIMARY_NAV, SECONDARY_NAV[0]].map((item) => {
          const Icon = item.icon;
          const isActive =
            item.href === "/admin"
              ? pathname === "/admin"
              : pathname.startsWith(item.href);

          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex flex-col items-center justify-center py-1.5 px-2 rounded-xl min-h-[48px] min-w-[54px] transition-all ${
                isActive ? "text-[#6EE7B7] font-semibold" : "text-[#94A3B8]"
              }`}
            >
              <Icon size={17} />
              <span className="text-[10px] font-mono mt-1 tracking-tight">{item.shortName}</span>
            </Link>
          );
        })}
      </nav>

      <CommandPalette
        isOpen={commandPaletteOpen}
        onClose={() => setCommandPaletteOpen(false)}
      />
    </div>
  );
}

export default function AdminShell({ children }: { children: React.ReactNode }) {
  return <ShellInner>{children}</ShellInner>;
}
