"use client";

import React, { useState } from "react";
import Link from "next/link";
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
} from "lucide-react";

const EMAIL_ADDRESS = "samarthknimangre@gmail.com";
const TELEGRAM_HANDLE = "@Samarth1306";
const TELEGRAM_URL = "https://t.me/Samarth1306";
const GITHUB_URL = "https://github.com/Sam-CodesAI";
const FREELANCER_URL = "https://www.freelancer.com/u/samcodesai";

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
    <div className="bg-[var(--canvas)] text-[var(--text-primary)] py-10 sm:py-16 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto space-y-8">
        {/* Top Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Link
            href="/"
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-md border border-[var(--border)] bg-[var(--surface)] hover:border-[var(--border-strong)] text-xs font-mono text-[var(--text-primary)] swiss-transition"
          >
            <ArrowLeft size={14} className="text-[var(--accent)]" />
            <span>Back to Portfolio</span>
          </Link>

          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-[var(--border)] bg-[var(--surface)] text-[11px] font-mono text-[var(--text-muted)]">
            <span className="w-1.5 h-1.5 rounded-full bg-[var(--status-dot)]" />
            <span>Sam-CodesAI // Direct Intake</span>
          </span>
        </div>

        {/* Header */}
        <div className="space-y-3 pb-6 border-b border-[var(--border)]">
          <div className="text-xs font-mono uppercase tracking-widest text-[var(--accent)] font-semibold">
            PROJECT BRIEF // START A BUILD
          </div>
          <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-[var(--text-primary)]">
            Start a Conversation
          </h1>
          <p className="text-sm sm:text-base text-[var(--text-muted)] max-w-2xl leading-relaxed">
            Direct engineering collaboration with Samarth Nimangre under SAM CODES &amp; Sam-CodesAI. Submit a specification below or reach out on Telegram, Gmail, GitHub, or Freelancer.
          </p>
        </div>

        {/* 2-Column Swiss Blueprint Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left Column: Direct Channels */}
          <div className="lg:col-span-5 space-y-4">
            <a
              href={TELEGRAM_URL}
              target="_blank"
              rel="noreferrer"
              className="block rounded-lg border border-[var(--border)] hover:border-[var(--border-strong)] bg-[var(--surface)] p-5 swiss-transition group"
            >
              <div className="flex items-center justify-between">
                <div className="space-y-1">
                  <div className="flex items-center gap-2 text-[11px] font-mono text-[var(--accent)] font-bold uppercase">
                    <Send size={13} />
                    <span>Direct Telegram</span>
                  </div>
                  <div className="text-base font-bold font-mono text-[var(--text-primary)]">
                    {TELEGRAM_HANDLE}
                  </div>
                  <p className="text-xs text-[var(--text-muted)]">
                    Fastest channel for technical scoping &amp; quick questions.
                  </p>
                </div>
                <ArrowUpRight size={16} className="text-[var(--text-muted)] group-hover:text-[var(--accent)] swiss-transition" />
              </div>
            </a>

            <div className="rounded-lg border border-[var(--border)] bg-[var(--surface)] p-5 space-y-3">
              <div className="flex items-center gap-2 text-[11px] font-mono text-[var(--accent)] font-bold uppercase">
                <Mail size={13} />
                <span>Direct Gmail</span>
              </div>
              <div className="text-sm sm:text-base font-bold font-mono text-[var(--text-primary)] break-all">
                {EMAIL_ADDRESS}
              </div>
              <div className="flex flex-wrap items-center gap-2 pt-1">
                <a
                  href={`mailto:${EMAIL_ADDRESS}?subject=${encodeURIComponent("Project Brief — Sam-CodesAI")}`}
                  className="px-3 py-1.5 rounded-md bg-[var(--canvas)] border border-[var(--border)] hover:border-[var(--border-strong)] text-xs font-mono text-[var(--text-primary)] inline-flex items-center gap-1.5 swiss-transition"
                >
                  <span>Open Mail</span>
                  <ArrowUpRight size={12} />
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="px-3 py-1.5 rounded-md bg-[var(--canvas)] border border-[var(--border)] hover:border-[var(--border-strong)] text-xs font-mono text-[var(--text-muted)] hover:text-[var(--text-primary)] inline-flex items-center gap-1.5 swiss-transition cursor-pointer"
                >
                  {copiedEmail ? (
                    <>
                      <Check size={12} className="text-[var(--status-dot)]" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy size={12} />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4">
              <a
                href={GITHUB_URL}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-between rounded-lg border border-[var(--border)] hover:border-[var(--border-strong)] bg-[var(--surface)] p-5 swiss-transition group"
              >
                <div>
                  <div className="text-[11px] font-mono text-[var(--text-muted)] uppercase">
                    GitHub Organization
                  </div>
                  <div className="text-sm font-bold font-mono text-[var(--text-primary)] mt-0.5">
                    Sam-CodesAI
                  </div>
                </div>
                <ArrowUpRight size={16} className="text-[var(--text-muted)] group-hover:text-[var(--accent)] swiss-transition" />
              </a>

              <a
                href={FREELANCER_URL}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-between rounded-lg border border-[var(--border)] hover:border-[var(--border-strong)] bg-[var(--surface)] p-5 swiss-transition group"
              >
                <div>
                  <div className="text-[11px] font-mono text-[var(--text-muted)] uppercase">
                    Freelancer Profile
                  </div>
                  <div className="text-sm font-bold font-mono text-[var(--text-primary)] mt-0.5">
                    freelancer.com/u/samcodesai
                  </div>
                </div>
                <ArrowUpRight size={16} className="text-[var(--text-muted)] group-hover:text-[var(--accent)] swiss-transition" />
              </a>
            </div>
          </div>

          {/* Right Column: Brief Submission Form */}
          <div className="lg:col-span-7 rounded-lg border border-[var(--border)] bg-[var(--surface)] p-6 sm:p-8 space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-[var(--border)]">
              <h2 className="text-lg font-bold text-[var(--text-primary)]">
                Submit Project Brief
              </h2>
              <span className="text-[11px] font-mono text-[var(--text-muted)]">
                LOGGED TO COMMAND CENTER
              </span>
            </div>

            {isSubmitted ? (
              <div className="p-6 sm:p-8 rounded-md border border-[var(--border)] bg-[var(--canvas)] text-center space-y-4">
                <div className="w-11 h-11 rounded-full bg-[var(--surface)] border border-[var(--border)] text-[var(--status-dot)] flex items-center justify-center mx-auto">
                  <CheckCircle2 size={22} />
                </div>
                <h3 className="text-xl font-bold text-[var(--text-primary)]">
                  Brief Received
                </h3>
                <p className="text-xs sm:text-sm text-[var(--text-muted)] max-w-md mx-auto leading-relaxed">
                  Thank you, <strong className="text-[var(--text-primary)]">{formState.name}</strong>. Your specification has been saved and routed to Samarth. Expect a reply at{" "}
                  <span className="font-mono text-[var(--accent)]">{formState.email}</span>.
                </p>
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
                  className="px-5 py-2.5 rounded-md border border-[var(--border-strong)] bg-[var(--surface)] text-xs font-mono font-semibold text-[var(--text-primary)] hover:border-[var(--text-primary)] swiss-transition cursor-pointer"
                >
                  Send Another Brief
                </button>
              </div>
            ) : (
              <form onSubmit={handleFormSubmit} className="space-y-5">
                {submissionError && (
                  <div className="p-3.5 rounded-md bg-rose-500/10 border border-rose-500/30 text-rose-600 dark:text-rose-300 text-xs font-mono flex items-center gap-2.5">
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
                    <label htmlFor="name" className="block text-[11px] font-mono uppercase text-[var(--text-muted)] mb-1.5">
                      Name or Company
                    </label>
                    <input
                      id="name"
                      type="text"
                      required
                      placeholder="e.g. Alex Vance"
                      value={formState.name}
                      onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                      className="w-full h-11 px-3.5 rounded-md bg-[var(--canvas)] border border-[var(--border)] text-[var(--text-primary)] placeholder:text-[var(--text-muted)] text-xs sm:text-sm focus:outline-none focus:border-[var(--accent)] swiss-transition"
                    />
                  </div>

                  <div>
                    <label htmlFor="email" className="block text-[11px] font-mono uppercase text-[var(--text-muted)] mb-1.5">
                      Email Address
                    </label>
                    <input
                      id="email"
                      type="email"
                      required
                      placeholder="alex@company.com"
                      value={formState.email}
                      onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                      className="w-full h-11 px-3.5 rounded-md bg-[var(--canvas)] border border-[var(--border)] text-[var(--text-primary)] placeholder:text-[var(--text-muted)] text-xs sm:text-sm focus:outline-none focus:border-[var(--accent)] swiss-transition"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="service" className="block text-[11px] font-mono uppercase text-[var(--text-muted)] mb-1.5">
                    Engineering Track
                  </label>
                  <div className="relative">
                    <select
                      id="service"
                      value={formState.service}
                      onChange={(e) => setFormState({ ...formState, service: e.target.value })}
                      className="w-full h-11 appearance-none pl-3.5 pr-10 rounded-md bg-[var(--canvas)] border border-[var(--border)] text-[var(--text-primary)] text-xs sm:text-sm focus:outline-none focus:border-[var(--accent)] swiss-transition cursor-pointer"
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
                      className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-[var(--text-muted)]"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="message" className="block text-[11px] font-mono uppercase text-[var(--text-muted)] mb-1.5">
                    Specification &amp; Timeline
                  </label>
                  <textarea
                    id="message"
                    required
                    rows={4}
                    placeholder="Describe the system requirements, target outcome, timeline, and existing stack..."
                    value={formState.message}
                    onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                    className="w-full p-3.5 rounded-md bg-[var(--canvas)] border border-[var(--border)] text-[var(--text-primary)] placeholder:text-[var(--text-muted)] text-xs sm:text-sm focus:outline-none focus:border-[var(--accent)] swiss-transition resize-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full h-11 px-6 rounded-md bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-white font-mono font-semibold text-xs sm:text-sm flex items-center justify-center gap-2 swiss-transition cursor-pointer disabled:opacity-60"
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
