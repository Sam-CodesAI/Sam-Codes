"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Sun, Moon, Search, Menu, X, ArrowUpRight } from "lucide-react";
import { useAskSam } from "@/components/AskSamContext";
import { useTheme } from "@/components/ThemeProvider";

const NAV_LINKS = [
  { label: "Systems", href: "/#systems" },
  { label: "About", href: "/#about" },
  { label: "Services", href: "/#services" },
];

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { openAssistant } = useAskSam();
  const { theme, toggleTheme } = useTheme();

  return (
    <header className="sticky top-0 z-40 w-full border-b border-[var(--border)] bg-[var(--canvas)]/85 backdrop-blur-md swiss-transition">
      <nav
        aria-label="Main Navigation"
        className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4"
      >
        {/* Left: Brand Wordmark */}
        <Link
          href="/"
          className="flex items-center gap-2.5 group focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] rounded-sm"
        >
          <span
            aria-hidden="true"
            className="w-2 h-2 rounded-full bg-[var(--accent)] shrink-0"
          />
          <span className="font-mono font-bold tracking-tight text-sm sm:text-base text-[var(--text-primary)]">
            SAM CODES
          </span>
          <span className="hidden sm:inline-block text-[11px] font-mono text-[var(--text-muted)] border-l border-[var(--border)] pl-2.5">
            Sam-CodesAI
          </span>
        </Link>

        {/* Center: 3 Core Navigation Links */}
        <div className="hidden md:flex items-center gap-7">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-xs font-mono uppercase tracking-wider text-[var(--text-muted)] hover:text-[var(--text-primary)] swiss-transition py-1 focus:outline-none focus-visible:text-[var(--accent)]"
            >
              {link.label}
            </Link>
          ))}
        </div>

        {/* Right: Theme Toggle, Ask Sam Cmd+K, Primary CTA */}
        <div className="flex items-center gap-2 sm:gap-2.5">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === "light" ? "Switch to dark mode" : "Switch to light mode"}
            title={theme === "light" ? "Switch to dark mode" : "Switch to light mode"}
            className="h-9 w-9 rounded-md border border-[var(--border)] bg-[var(--surface)] hover:border-[var(--border-strong)] text-[var(--text-muted)] hover:text-[var(--text-primary)] flex items-center justify-center swiss-transition cursor-pointer"
          >
            {theme === "light" ? <Moon size={15} /> : <Sun size={15} />}
          </button>

          <button
            type="button"
            onClick={openAssistant}
            aria-label="Open Ask Sam command palette"
            className="h-9 px-3 rounded-md border border-[var(--border)] bg-[var(--surface)] hover:border-[var(--border-strong)] text-xs font-mono text-[var(--text-primary)] flex items-center gap-2 swiss-transition cursor-pointer"
          >
            <Search size={13} className="text-[var(--accent)]" />
            <span>Ask Sam</span>
            <kbd className="hidden sm:inline-block px-1.5 py-0.5 text-[10px] rounded bg-[var(--surface-subtle)] border border-[var(--border)] text-[var(--text-muted)]">
              ⌘K
            </kbd>
          </button>

          <Link
            href="/contact"
            className="hidden sm:inline-flex items-center gap-1.5 h-9 px-4 rounded-md bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-white text-xs font-mono font-semibold swiss-transition cursor-pointer"
          >
            <span>Start a Brief</span>
            <ArrowUpRight size={13} />
          </Link>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            aria-expanded={mobileMenuOpen}
            className="md:hidden h-9 w-9 rounded-md border border-[var(--border)] bg-[var(--surface)] text-[var(--text-primary)] flex items-center justify-center cursor-pointer"
          >
            {mobileMenuOpen ? <X size={16} /> : <Menu size={16} />}
          </button>
        </div>
      </nav>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-[var(--border)] bg-[var(--canvas)] px-4 py-4 space-y-3 animate-fade-in">
          <div className="flex flex-col divide-y divide-[var(--border)]">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="py-3 text-xs font-mono uppercase tracking-wider text-[var(--text-primary)] hover:text-[var(--accent)] swiss-transition"
              >
                {link.label}
              </Link>
            ))}
          </div>

          <Link
            href="/contact"
            onClick={() => setMobileMenuOpen(false)}
            className="w-full h-10 rounded-md bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-white text-xs font-mono font-semibold flex items-center justify-center gap-1.5 swiss-transition"
          >
            <span>Start a Brief</span>
            <ArrowUpRight size={14} />
          </Link>
        </div>
      )}
    </header>
  );
}
