"use client";

import React, { useState } from "react";
import Link from "next/link";
import SpotlightPanel from "@/components/SpotlightPanel";
import {
  Mail,
  Send,
  ArrowLeft,
  ArrowUpRight,
  Copy,
  Check,
  CheckCircle2,
  AlertCircle,
  Loader2,
  ChevronDown,
  Calendar,
} from "lucide-react";

const EMAIL_ADDRESS = "samarthknimangre@gmail.com";
const TELEGRAM_HANDLE = "@Samarth1306";
const TELEGRAM_URL = "https://t.me/Samarth1306";
const GITHUB_URL = "https://github.com/Sam-CodesAI";
const FREELANCER_URL = "https://www.freelancer.com/u/samcodesai";
const CAL_URL = "https://cal.com/sam-codesai/15min";

export default function ContactPortalPage() {
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    service: "AI Agents & Intake Automation",
    message: "",
  });
  const [honeypot, setHoneypot] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [submissionError, setSubmissionError] = useState<string | null>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(EMAIL_ADDRESS);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2500);
  };

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (honeypot) return;

    setIsSubmitting(true);
    setSubmissionError(null);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formState.name,
          email: formState.email,
          serviceRequested: formState.service,
          message: formState.message,
          contactMethod: `Email (${formState.email})`,
        }),
      });

      const data = await res.json().catch(() => ({}));

      if (res.ok && data.success) {
        setIsSubmitted(true);
      } else {
        setSubmissionError(
          data.error || "Unable to submit brief. Please reach out directly via Telegram or email."
        );
      }
    } catch {
      const subject = encodeURIComponent(`Project Brief: ${formState.service} (${formState.name})`);
      const body = encodeURIComponent(
        `Hi Samarth,\n\nName: ${formState.name}\nEmail: ${formState.email}\nTrack: ${formState.service}\n\nProject Details:\n${formState.message}\n\nSent from SAM CODES.`
      );
      window.location.href = `mailto:${EMAIL_ADDRESS}?subject=${subject}&body=${body}`;
      setIsSubmitted(true);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="py-10 sm:py-16 px-4 sm:px-6 text-[#F8FAFC]">
      <div className="max-w-6xl mx-auto space-y-8">
        {/* Top Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Link
            href="/"
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded border border-[#38BDF8]/25 bg-[#0B101B] hover:border-[#00E5FF] text-xs font-mono text-[#F8FAFC] transition-colors"
          >
            <ArrowLeft size={14} className="text-[#00E5FF]" />
            <span>Back to Portfolio</span>
          </Link>

          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-[#38BDF8]/25 bg-[#0B101B] text-[11px] font-mono text-[#94A3B8]">
            <span className="w-1.5 h-1.5 rounded-full bg-[#10B981]" />
            <span>Sam-CodesAI // Direct Intake</span>
          </span>
        </div>

        {/* Header */}
        <div className="space-y-3 pb-6 border-b border-[#38BDF8]/16">
          <div className="text-xs font-mono uppercase tracking-widest text-[#00E5FF] font-semibold">
            04 // コンタクト — START A BRIEF
          </div>
          <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-[#F8FAFC]">
            Start a Conversation
          </h1>
          <p className="text-sm sm:text-base text-[#94A3B8] max-w-2xl leading-relaxed">
            Direct engineering collaboration with Samarth Nimangre under SAM CODES &amp; Sam-CodesAI. Submit a specification below, book a 15-minute call, or connect on Telegram, Gmail, GitHub, or Freelancer.
          </p>
        </div>

        {/* 2-Column Neo-Tokyo HUD Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left Column: Direct Channels + Book 15-Min Call */}
          <div className="lg:col-span-5 space-y-4">
            <a
              href={CAL_URL}
              target="_blank"
              rel="noreferrer"
              className="block group"
            >
              <SpotlightPanel showBrackets className="p-5">
                <div className="flex items-center justify-between gap-3">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2 text-[11px] font-mono text-[#00E5FF] font-bold uppercase">
                      <Calendar size={13} />
                      <span>Book 15-Min Call</span>
                    </div>
                    <div className="text-base font-bold font-mono text-[#F8FAFC]">
                      cal.com/sam-codesai/15min
                    </div>
                    <p className="text-xs text-[#94A3B8]">
                      Schedule a focused architecture &amp; scoping session.
                    </p>
                  </div>
                  <span className="px-3 py-1.5 clip-chamfer bg-[#00E5FF] group-hover:bg-[#38BDF8] text-[#05070B] text-[11px] font-mono font-bold shrink-0 transition-colors">
                    Book ↗
                  </span>
                </div>
              </SpotlightPanel>
            </a>

            <a
              href={TELEGRAM_URL}
              target="_blank"
              rel="noreferrer"
              className="block group"
            >
              <SpotlightPanel className="p-5">
                <div className="flex items-center justify-between">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2 text-[11px] font-mono text-[#00E5FF] font-bold uppercase">
                      <Send size={13} />
                      <span>Direct Telegram</span>
                    </div>
                    <div className="text-base font-bold font-mono text-[#F8FAFC]">
                      {TELEGRAM_HANDLE}
                    </div>
                    <p className="text-xs text-[#94A3B8]">
                      Fastest line for technical scoping &amp; quick questions.
                    </p>
                  </div>
                  <ArrowUpRight size={16} className="text-[#94A3B8] group-hover:text-[#00E5FF] transition-colors" />
                </div>
              </SpotlightPanel>
            </a>

            <SpotlightPanel className="p-5 space-y-3">
              <div className="flex items-center gap-2 text-[11px] font-mono text-[#00E5FF] font-bold uppercase">
                <Mail size={13} />
                <span>Direct Gmail</span>
              </div>
              <div className="text-sm sm:text-base font-bold font-mono text-[#F8FAFC] break-all">
                {EMAIL_ADDRESS}
              </div>
              <div className="flex flex-wrap items-center gap-2 pt-1">
                <a
                  href={`mailto:${EMAIL_ADDRESS}?subject=${encodeURIComponent("Project Brief — Sam-CodesAI")}`}
                  className="px-3 py-1.5 rounded bg-[#05070B] border border-[#38BDF8]/25 hover:border-[#00E5FF] text-xs font-mono text-[#F8FAFC] inline-flex items-center gap-1.5 transition-colors"
                >
                  <span>Open Mail</span>
                  <ArrowUpRight size={12} className="text-[#00E5FF]" />
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="px-3 py-1.5 rounded bg-[#05070B] border border-[#38BDF8]/25 hover:border-[#00E5FF] text-xs font-mono text-[#94A3B8] hover:text-[#F8FAFC] inline-flex items-center gap-1.5 transition-colors cursor-pointer"
                >
                  {copiedEmail ? (
                    <>
                      <Check size={12} className="text-[#10B981]" />
                      <span className="text-[#10B981]">Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy size={12} />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>
            </SpotlightPanel>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4">
              <a href={GITHUB_URL} target="_blank" rel="noreferrer" className="block group">
                <SpotlightPanel className="p-5">
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="text-[11px] font-mono text-[#94A3B8] uppercase">
                        GitHub Organization
                      </div>
                      <div className="text-sm font-bold font-mono text-[#F8FAFC] mt-0.5">
                        Sam-CodesAI
                      </div>
                    </div>
                    <ArrowUpRight size={16} className="text-[#94A3B8] group-hover:text-[#00E5FF] transition-colors" />
                  </div>
                </SpotlightPanel>
              </a>

              <a href={FREELANCER_URL} target="_blank" rel="noreferrer" className="block group">
                <SpotlightPanel className="p-5">
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="text-[11px] font-mono text-[#94A3B8] uppercase">
                        Freelancer Profile
                      </div>
                      <div className="text-sm font-bold font-mono text-[#F8FAFC] mt-0.5">
                        freelancer.com/u/samcodesai
                      </div>
                    </div>
                    <ArrowUpRight size={16} className="text-[#94A3B8] group-hover:text-[#00E5FF] transition-colors" />
                  </div>
                </SpotlightPanel>
              </a>
            </div>
          </div>

          {/* Right Column: Brief Submission Form */}
          <div className="lg:col-span-7 relative hud-panel rounded-lg p-6 sm:p-8 space-y-6">
            <span aria-hidden="true" className="pointer-events-none absolute -top-px -left-px w-3 h-3 border-t-2 border-l-2 border-[#00E5FF]" />
            <span aria-hidden="true" className="pointer-events-none absolute -top-px -right-px w-3 h-3 border-t-2 border-r-2 border-[#00E5FF]" />
            <span aria-hidden="true" className="pointer-events-none absolute -bottom-px -left-px w-3 h-3 border-b-2 border-l-2 border-[#00E5FF]" />
            <span aria-hidden="true" className="pointer-events-none absolute -bottom-px -right-px w-3 h-3 border-b-2 border-r-2 border-[#00E5FF]" />

            <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-[#38BDF8]/16">
              <h2 className="text-lg font-bold text-[#F8FAFC]">
                Submit Project Brief
              </h2>
              <span className="text-[11px] font-mono text-[#00E5FF]">
                LOGGED TO COMMAND CENTER
              </span>
            </div>

            {isSubmitted ? (
              <div className="p-6 sm:p-8 rounded border border-[#10B981]/30 bg-[#05070B]/90 text-center space-y-4">
                <div className="w-11 h-11 rounded-full bg-[#10B981]/10 border border-[#10B981]/30 text-[#10B981] flex items-center justify-center mx-auto">
                  <CheckCircle2 size={22} />
                </div>
                <h3 className="text-xl font-bold text-[#F8FAFC]">
                  Brief Received
                </h3>
                <p className="text-xs sm:text-sm text-[#94A3B8] max-w-md mx-auto leading-relaxed">
                  Thank you, <strong className="text-[#F8FAFC]">{formState.name}</strong>. Your specification has been saved and routed to Samarth. Expect a reply at{" "}
                  <span className="font-mono text-[#00E5FF]">{formState.email}</span>.
                </p>
                <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                  <a
                    href={CAL_URL}
                    target="_blank"
                    rel="noreferrer"
                    className="h-10 px-5 clip-chamfer bg-[#00E5FF] hover:bg-[#38BDF8] text-[#05070B] text-xs font-mono font-bold inline-flex items-center gap-2 transition-colors"
                  >
                    <Calendar size={14} />
                    <span>Book 15-Min Call</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      setIsSubmitted(false);
                      setFormState({
                        name: "",
                        email: "",
                        service: "AI Agents & Intake Automation",
                        message: "",
                      });
                    }}
                    className="h-10 px-5 rounded border border-[#38BDF8]/25 bg-[#0B101B] text-xs font-mono font-semibold text-[#F8FAFC] hover:border-[#00E5FF] transition-colors cursor-pointer"
                  >
                    Send Another Brief
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleFormSubmit} className="space-y-5">
                {submissionError && (
                  <div className="p-3.5 rounded bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs font-mono flex items-center gap-2.5">
                    <AlertCircle size={15} className="shrink-0" />
                    <span>{submissionError}</span>
                  </div>
                )}

                <input
                  type="text"
                  name="user_anti_spam_field"
                  value={honeypot}
                  onChange={(e) => setHoneypot(e.target.value)}
                  style={{ display: "none" }}
                  tabIndex={-1}
                  autoComplete="off"
                  aria-hidden="true"
                />

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="name" className="block text-[11px] font-mono uppercase text-[#94A3B8] mb-1.5">
                      Name or Company
                    </label>
                    <input
                      id="name"
                      type="text"
                      required
                      placeholder="e.g. Alex Vance"
                      value={formState.name}
                      onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                      className="w-full h-11 px-3.5 rounded bg-[#05070B] border border-[#38BDF8]/20 text-[#F8FAFC] placeholder:text-[#94A3B8]/60 text-xs sm:text-sm focus:outline-none focus:border-[#00E5FF] transition-colors"
                    />
                  </div>

                  <div>
                    <label htmlFor="email" className="block text-[11px] font-mono uppercase text-[#94A3B8] mb-1.5">
                      Email Address
                    </label>
                    <input
                      id="email"
                      type="email"
                      required
                      placeholder="alex@company.com"
                      value={formState.email}
                      onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                      className="w-full h-11 px-3.5 rounded bg-[#05070B] border border-[#38BDF8]/20 text-[#F8FAFC] placeholder:text-[#94A3B8]/60 text-xs sm:text-sm focus:outline-none focus:border-[#00E5FF] transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="service" className="block text-[11px] font-mono uppercase text-[#94A3B8] mb-1.5">
                    Engineering Track
                  </label>
                  <div className="relative">
                    <select
                      id="service"
                      value={formState.service}
                      onChange={(e) => setFormState({ ...formState, service: e.target.value })}
                      className="w-full h-11 appearance-none pl-3.5 pr-10 rounded bg-[#05070B] border border-[#38BDF8]/20 text-[#F8FAFC] text-xs sm:text-sm focus:outline-none focus:border-[#00E5FF] transition-colors cursor-pointer"
                    >
                      <option value="AI Agents & Intake Automation">
                        01 // AI Agents &amp; Intake Automation (24–48h)
                      </option>
                      <option value="Production Web Apps & Rapid MVPs">
                        02 // Production Web Apps &amp; Rapid MVPs (3–7 days)
                      </option>
                      <option value="Custom Search, RAG & Backend Systems">
                        03 // Custom Search, RAG &amp; Backend Systems (Custom scope)
                      </option>
                      <option value="General Technical Scoping">
                        04 // General Technical Scoping
                      </option>
                    </select>
                    <ChevronDown
                      size={16}
                      aria-hidden="true"
                      className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-[#00E5FF]"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="message" className="block text-[11px] font-mono uppercase text-[#94A3B8] mb-1.5">
                    Specification &amp; Timeline
                  </label>
                  <textarea
                    id="message"
                    required
                    rows={4}
                    placeholder="Describe the system requirements, target outcome, timeline, and existing stack..."
                    value={formState.message}
                    onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                    className="w-full p-3.5 rounded bg-[#05070B] border border-[#38BDF8]/20 text-[#F8FAFC] placeholder:text-[#94A3B8]/60 text-xs sm:text-sm focus:outline-none focus:border-[#00E5FF] transition-colors resize-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full h-11 px-6 clip-chamfer bg-[#00E5FF] hover:bg-[#38BDF8] text-[#05070B] font-mono font-bold text-xs sm:text-sm flex items-center justify-center gap-2 transition-colors cursor-pointer disabled:opacity-60"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 size={15} className="animate-spin" />
                      <span>Submitting Brief...</span>
                    </>
                  ) : (
                    <>
                      <Send size={15} />
                      <span>Submit Project Brief</span>
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
