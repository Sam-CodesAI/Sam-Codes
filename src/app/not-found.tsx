import Link from "next/link";
import { Terminal, Home, ArrowRight } from "lucide-react";

export default function GlobalNotFound() {
  return (
    <div className="min-h-screen bg-[#05070B] text-[#F8FAFC] flex items-center justify-center p-4 font-mono">
      <div className="max-w-md w-full p-8 hud-panel rounded-lg text-center space-y-5">
        <div className="w-11 h-11 rounded border border-[#38BDF8]/25 bg-[#05070B] text-[#00E5FF] flex items-center justify-center mx-auto">
          <Terminal size={20} />
        </div>

        <div className="text-[11px] font-mono uppercase tracking-widest text-[#00E5FF] font-semibold">
          ERROR 404 // ROUTE NOT FOUND
        </div>

        <h1 className="text-2xl font-bold tracking-tight">Page Not Located</h1>

        <p className="text-xs text-[#94A3B8] font-sans leading-relaxed">
          The requested path could not be resolved on SAM CODES. Return to the portfolio or start a project brief.
        </p>

        <div className="flex flex-col sm:flex-row items-center gap-3 pt-2">
          <Link
            href="/"
            className="w-full sm:flex-1 h-10 px-4 clip-chamfer bg-[#00E5FF] hover:bg-[#38BDF8] text-[#05070B] font-bold text-xs flex items-center justify-center gap-2 transition-colors"
          >
            <Home size={14} />
            <span>Return Home</span>
          </Link>

          <Link
            href="/contact"
            className="w-full sm:flex-1 h-10 px-4 rounded border border-[#38BDF8]/25 bg-[#05070B] text-[#F8FAFC] font-semibold text-xs flex items-center justify-center gap-2 transition-colors"
          >
            <span>Start a Brief</span>
            <ArrowRight size={14} className="text-[#00E5FF]" />
          </Link>
        </div>
      </div>
    </div>
  );
}
