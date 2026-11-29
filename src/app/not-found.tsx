import Link from "next/link";
import { Terminal, Home, ArrowRight } from "lucide-react";

export default function GlobalNotFound() {
  return (
    <div className="min-h-screen bg-[var(--canvas)] text-[var(--text-primary)] flex items-center justify-center p-4 font-mono">
      <div className="max-w-md w-full p-8 rounded-lg bg-[var(--surface)] border border-[var(--border)] text-center space-y-5">
        <div className="w-11 h-11 rounded-md border border-[var(--border)] bg-[var(--canvas)] text-[var(--accent)] flex items-center justify-center mx-auto">
          <Terminal size={20} />
        </div>

        <div className="text-[11px] font-mono uppercase tracking-widest text-[var(--accent)] font-semibold">
          ERROR 404 // ROUTE NOT FOUND
        </div>

        <h1 className="text-2xl font-bold tracking-tight">Page Not Located</h1>

        <p className="text-xs text-[var(--text-muted)] font-sans leading-relaxed">
          The requested path could not be resolved on SAM CODES. Return to the portfolio or start a project brief.
        </p>

        <div className="flex flex-col sm:flex-row items-center gap-3 pt-2">
          <Link
            href="/"
            className="w-full sm:flex-1 h-10 px-4 rounded-md bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-white font-semibold text-xs flex items-center justify-center gap-2 swiss-transition"
          >
            <Home size={14} />
            <span>Return Home</span>
          </Link>

          <Link
            href="/contact"
            className="w-full sm:flex-1 h-10 px-4 rounded-md border border-[var(--border-strong)] bg-[var(--canvas)] text-[var(--text-primary)] font-semibold text-xs flex items-center justify-center gap-2 swiss-transition"
          >
            <span>Start a Brief</span>
            <ArrowRight size={14} />
          </Link>
        </div>
      </div>
    </div>
  );
}
