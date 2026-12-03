"use client";

import React, { useState, useEffect, useMemo } from "react";
import {
  Mail,
  Send,
  ArrowUpRight,
  Copy,
  Check,
  CheckCircle2,
  AlertCircle,
  Loader2,
  ChevronDown,
  Calendar,
  Briefcase,
  FileEdit,
} from "lucide-react";
import {
  GitHubIcon,
  InstagramIcon,
  LinkedInIcon,
  XIcon,
} from "@/components/BrandIcons";
import { CONTACT_CONFIG } from "@/data/socials";
import SpotlightPanel from "@/components/SpotlightPanel";
import TechReveal from "@/components/TechReveal";

const INTENT_CHIPS = [
  { label: "AI Agent", value: "AI Agents & Autonomous Workflows" },
  { label: "Full-Stack MVP", value: "Full-Stack Web Platforms" },
  { label: "Search / SutraDB", value: "Search & Core Backend Systems" },
  { label: "General", value: "General Technical Scoping" },
];

const SOCIAL_TILES = [
  {
    name: "GitHub",
    handle: CONTACT_CONFIG.GITHUB_HANDLE,
    href: CONTACT_CONFIG.GITHUB_URL,
    icon: GitHubIcon,
  },
  {
    name: "Telegram",
    handle: CONTACT_CONFIG.TELEGRAM_PERSONAL_HANDLE,
    href: CONTACT_CONFIG.TELEGRAM_PERSONAL_URL,
    icon: Send,
  },
  {
    name: "X",
    handle: CONTACT_CONFIG.X_HANDLE,
    href: CONTACT_CONFIG.X_URL,
    icon: XIcon,
  },
  {
    name: "Instagram",
    handle: CONTACT_CONFIG.INSTAGRAM_HANDLE,
    href: CONTACT_CONFIG.INSTAGRAM_URL,
    icon: InstagramIcon,
  },
  {
    name: "Freelancer",
    handle: CONTACT_CONFIG.FREELANCER_HANDLE,
    href: CONTACT_CONFIG.FREELANCER_URL,
    icon: Briefcase,
  },
  {
    name: "LinkedIn",
    handle: CONTACT_CONFIG.LINKEDIN_HANDLE,
    href: CONTACT_CONFIG.LINKEDIN_URL,
    icon: LinkedInIcon,
  },
];

export default function ContactSection({ standalone = false }: { standalone?: boolean }) {
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    serviceRequested: "AI Agents & Autonomous Workflows",
    message: "",
  });
  const [honeypot, setHoneypot] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [submissionError, setSubmissionError] = useState<string | null>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedDraft, setCopiedDraft] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const params = new URLSearchParams(window.location.search);
    const track = params.get("track");
    if (track) {
      setFormState((prev) => ({ ...prev, serviceRequested: track }));
    }
  }, []);

  const draftSubject = useMemo(() => {
    const sender = formState.name.trim() || "Prospective Client";
    return `Project Brief: ${formState.serviceRequested} (${sender})`;
  }, [formState.name, formState.serviceRequested]);

  const draftBody = useMemo(() => {
    const lines = [
      "Hi Samarth,",
      "",
      `Name: ${formState.name.trim() || "[Your Name]"}`,
      `Email: ${formState.email.trim() || "[Your Email]"}`,
      `Track: ${formState.serviceRequested}`,
      "",
      "Project Scope & Timeline:",
      formState.message.trim() || "[Describe your goals, stack, and target timeline]",
      "",
      "Sent via SAM CODES (Sam-CodesAI)",
    ];
    return lines.join("\n");
  }, [formState]);

  const mailtoDraftHref = useMemo(() => {
    return `mailto:${CONTACT_CONFIG.EMAIL_ADDRESS}?subject=${encodeURIComponent(
      draftSubject
    )}&body=${encodeURIComponent(draftBody)}`;
  }, [draftSubject, draftBody]);

  const copyToClipboard = async (text: string) => {
    try {
      if (navigator?.clipboard?.writeText) {
        await navigator.clipboard.writeText(text);
        return;
      }
    } catch {
      // Fallback for restricted clipboard contexts
    }
    try {
      const textarea = document.createElement("textarea");
      textarea.value = text;
      textarea.setAttribute("readonly", "");
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
    } catch {
      // Ignore if copy API is completely unavailable
    }
  };

  const handleCopyEmail = () => {
    void copyToClipboard(CONTACT_CONFIG.EMAIL_ADDRESS);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2400);
  };

  const handleCopyDraft = () => {
    const formatted = `To: ${CONTACT_CONFIG.EMAIL_ADDRESS}\nSubject: ${draftSubject}\n\n${draftBody}`;
    void copyToClipboard(formatted);
    setCopiedDraft(true);
    setTimeout(() => setCopiedDraft(false), 2400);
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
          serviceRequested: formState.serviceRequested,
          message: formState.message,
          contactMethod: `Email (${formState.email})`,
          user_anti_spam_field: honeypot,
        }),
      });

      const data = await res.json().catch(() => ({}));

      if (res.ok && data.success) {
        setIsSubmitted(true);
      } else {
        setSubmissionError(
          data.error ||
            "Unable to submit brief right now. Use Draft Email or reach out directly on Telegram."
        );
      }
    } catch {
      window.location.href = mailtoDraftHref;
      setIsSubmitted(true);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section
      id="contact"
      aria-label="Contact Samarth Nimangre"
      className={standalone ? "" : "scroll-mt-20"}
    >
      <div
        className={`max-w-6xl mx-auto px-4 sm:px-6 ${
          standalone ? "py-10 sm:py-14" : "py-16 sm:py-24"
        } space-y-10`}
      >
        {/* Header */}
        <TechReveal className="space-y-2 pb-6 border-b border-slate-400/15">
          <div className="text-[11px] font-mono uppercase tracking-[0.22em] text-[#6EE7B7] font-semibold">
            CONTACT
          </div>
          {standalone ? (
            <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-[#F8FAFC]">
              Let&apos;s Build Something Solid
            </h1>
          ) : (
            <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-[#F8FAFC]">
              Let&apos;s Build Something Solid
            </h2>
          )}
          <p className="text-sm sm:text-base text-[#94A3B8] max-w-2xl leading-relaxed">
            Direct collaboration with Samarth Nimangre across SAM CODES &amp; Sam-CodesAI. Send a brief below, generate a live email draft, or connect directly on any channel.
          </p>
        </TechReveal>

        {/* 2-Column Contact + Mail Drafter Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left Column: Direct Email, Call Booking & 6 Social Tiles */}
          <div className="lg:col-span-5 space-y-4">
            {/* Copy Email Card */}
            <TechReveal delay={0}>
              <SpotlightPanel className="p-5 space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-2 text-[11px] font-mono uppercase tracking-wider text-[#6EE7B7] font-bold">
                    <Mail size={13} />
                    <span>Direct Email</span>
                  </span>
                  <span className="text-[10px] font-mono text-[#94A3B8]">
                    VERIFIED INBOX
                  </span>
                </div>

                <div className="text-sm sm:text-base font-mono font-bold text-[#F8FAFC] break-all">
                  {CONTACT_CONFIG.EMAIL_ADDRESS}
                </div>

                <div className="flex flex-wrap items-center gap-2.5 pt-1">
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="h-9 px-3.5 rounded-lg bg-[#6EE7B7] hover:bg-[#5cd8a7] text-[#07090F] text-xs font-mono font-bold inline-flex items-center gap-1.5 transition-colors cursor-pointer"
                  >
                    {copiedEmail ? (
                      <>
                        <Check size={13} />
                        <span>Copied!</span>
                      </>
                    ) : (
                      <>
                        <Copy size={13} />
                        <span>Copy Email</span>
                      </>
                    )}
                  </button>

                  <a
                    href={`mailto:${CONTACT_CONFIG.EMAIL_ADDRESS}?subject=${encodeURIComponent(
                      "Project Brief — Sam-CodesAI"
                    )}`}
                    className="h-9 px-3.5 rounded-lg border border-slate-400/20 bg-[#07090F] hover:border-[#38BDF8]/50 text-xs font-mono text-[#F8FAFC] inline-flex items-center gap-1.5 transition-colors"
                  >
                    <span>Open Mail</span>
                    <ArrowUpRight size={12} className="text-[#38BDF8]" />
                  </a>
                </div>
              </SpotlightPanel>
            </TechReveal>

            {/* Book 15-Min Call Card */}
            <TechReveal delay={0.06}>
              <a
                href={CONTACT_CONFIG.CAL_URL}
                target="_blank"
                rel="noreferrer"
                className="block group"
              >
                <SpotlightPanel className="p-5">
                  <div className="flex items-center justify-between gap-2.5">
                    <div className="space-y-1 min-w-0">
                      <div className="flex items-center gap-2 text-[11px] font-mono uppercase tracking-wider text-[#38BDF8] font-bold">
                        <Calendar size={13} />
                        <span>Architecture Call</span>
                      </div>
                      <div className="text-xs sm:text-sm font-bold font-mono text-[#F8FAFC] whitespace-nowrap">
                        {CONTACT_CONFIG.CAL_DISPLAY}
                      </div>
                      <p className="text-xs text-[#94A3B8]">
                        Schedule a focused 15-minute technical &amp; scoping session.
                      </p>
                    </div>
                    <span className="shrink-0 h-9 px-3 rounded-lg bg-[#07090F] border border-[#6EE7B7]/35 group-hover:bg-[#6EE7B7] text-[#6EE7B7] group-hover:text-[#07090F] text-xs font-mono font-bold inline-flex items-center gap-1 whitespace-nowrap transition-colors">
                      <span>Book 15-Min Call</span>
                      <ArrowUpRight size={13} />
                    </span>
                  </div>
                </SpotlightPanel>
              </a>
            </TechReveal>

            {/* 6 Social Media Tiles */}
            <TechReveal delay={0.12} className="grid grid-cols-2 gap-3">
              {SOCIAL_TILES.map((social) => {
                const Icon = social.icon;
                return (
                  <a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noreferrer"
                    className="group p-4 rounded-xl bg-[#0E1320]/85 border border-slate-400/15 hover:border-[#6EE7B7]/45 backdrop-blur-md transition-all hover:-translate-y-0.5 flex flex-col justify-between gap-2"
                  >
                    <div className="flex items-center justify-between">
                      <Icon
                        size={15}
                        className="text-[#6EE7B7] group-hover:text-[#38BDF8] transition-colors"
                      />
                      <ArrowUpRight
                        size={13}
                        className="text-[#94A3B8] group-hover:text-[#F8FAFC] transition-colors"
                      />
                    </div>
                    <div>
                      <div className="text-xs font-semibold text-[#F8FAFC]">
                        {social.name}
                      </div>
                      <div className="text-[11px] font-mono text-[#94A3B8] truncate">
                        {social.handle}
                      </div>
                    </div>
                  </a>
                );
              })}
            </TechReveal>
          </div>

          {/* Right Column: Brief Submission Form + Live Mail Drafting */}
          <TechReveal delay={0.12} className="lg:col-span-7">
            <SpotlightPanel className="p-6 sm:p-8 space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-slate-400/15">
                <h3 className="text-lg font-bold text-[#F8FAFC]">
                  Send a Message or Draft Email
                </h3>
                <span className="text-[11px] font-mono text-[#6EE7B7]">
                  DIRECT ROUTE TO COMMAND CENTER
                </span>
              </div>

              {isSubmitted ? (
                <div className="p-6 sm:p-8 rounded-xl border border-[#6EE7B7]/35 bg-[#07090F]/90 text-center space-y-4">
                  <div className="w-11 h-11 rounded-full bg-[#6EE7B7]/10 border border-[#6EE7B7]/35 text-[#6EE7B7] flex items-center justify-center mx-auto">
                    <CheckCircle2 size={22} />
                  </div>
                  <h4 className="text-xl font-bold text-[#F8FAFC]">
                    Message Received
                  </h4>
                  <p className="text-xs sm:text-sm text-[#94A3B8] max-w-md mx-auto leading-relaxed">
                    Thank you, <strong className="text-[#F8FAFC]">{formState.name}</strong>. Your specification has been logged and dispatched to Samarth. Expect a reply at{" "}
                    <span className="font-mono text-[#6EE7B7]">{formState.email}</span>.
                  </p>
                  <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                    <a
                      href={CONTACT_CONFIG.CAL_URL}
                      target="_blank"
                      rel="noreferrer"
                      className="h-10 px-5 rounded-xl bg-[#6EE7B7] hover:bg-[#5cd8a7] text-[#07090F] text-xs font-mono font-bold inline-flex items-center gap-2 transition-colors"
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
                          serviceRequested: "AI Agents & Autonomous Workflows",
                          message: "",
                        });
                      }}
                      className="h-10 px-5 rounded-xl border border-slate-400/20 bg-[#0E1320] text-xs font-mono font-semibold text-[#F8FAFC] hover:border-[#6EE7B7]/50 transition-colors cursor-pointer"
                    >
                      Send Another Message
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleFormSubmit} className="space-y-5">
                  {submissionError && (
                    <div className="p-3.5 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs font-mono flex items-center gap-2.5">
                      <AlertCircle size={15} className="shrink-0" />
                      <span>{submissionError}</span>
                    </div>
                  )}

                  {/* Honeypot anti-spam field matching /api/contact */}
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

                  {/* Quick Intent Chips */}
                  <div className="space-y-2">
                    <div className="text-[11px] font-mono uppercase tracking-wider text-[#94A3B8]">
                      Quick Intent
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {INTENT_CHIPS.map((chip) => {
                        const active = formState.serviceRequested === chip.value;
                        return (
                          <button
                            key={chip.label}
                            type="button"
                            onClick={() =>
                              setFormState((prev) => ({
                                ...prev,
                                serviceRequested: chip.value,
                              }))
                            }
                            className={`px-3 py-1.5 rounded-full text-xs font-mono transition-colors cursor-pointer ${
                              active
                                ? "bg-[#6EE7B7] text-[#07090F] font-bold"
                                : "bg-[#07090F] border border-slate-400/20 text-[#94A3B8] hover:border-[#6EE7B7]/50 hover:text-[#F8FAFC]"
                            }`}
                          >
                            {chip.label}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-[11px] font-mono uppercase text-[#94A3B8] mb-1.5"
                      >
                        Name or Company
                      </label>
                      <input
                        id="contact-name"
                        name="name"
                        type="text"
                        required
                        placeholder="e.g. Alex Vance"
                        value={formState.name}
                        onChange={(e) =>
                          setFormState({ ...formState, name: e.target.value })
                        }
                        className="w-full h-11 px-3.5 rounded-xl bg-[#07090F] border border-slate-400/20 text-[#F8FAFC] placeholder:text-[#94A3B8]/60 text-xs sm:text-sm focus:outline-none focus:border-[#6EE7B7] transition-colors"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-[11px] font-mono uppercase text-[#94A3B8] mb-1.5"
                      >
                        Email Address
                      </label>
                      <input
                        id="contact-email"
                        name="email"
                        type="email"
                        required
                        placeholder="alex@company.com"
                        value={formState.email}
                        onChange={(e) =>
                          setFormState({ ...formState, email: e.target.value })
                        }
                        className="w-full h-11 px-3.5 rounded-xl bg-[#07090F] border border-slate-400/20 text-[#F8FAFC] placeholder:text-[#94A3B8]/60 text-xs sm:text-sm focus:outline-none focus:border-[#6EE7B7] transition-colors"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-service"
                      className="block text-[11px] font-mono uppercase text-[#94A3B8] mb-1.5"
                    >
                      Engineering Track
                    </label>
                    <div className="relative">
                      <select
                        id="contact-service"
                        name="serviceRequested"
                        value={formState.serviceRequested}
                        onChange={(e) =>
                          setFormState({
                            ...formState,
                            serviceRequested: e.target.value,
                          })
                        }
                        className="w-full h-11 appearance-none pl-3.5 pr-10 rounded-xl bg-[#07090F] border border-slate-400/20 text-[#F8FAFC] text-xs sm:text-sm focus:outline-none focus:border-[#6EE7B7] transition-colors cursor-pointer"
                      >
                        <option value="AI Agents & Autonomous Workflows">
                          AI Agents &amp; Autonomous Workflows (24–48h)
                        </option>
                        <option value="Full-Stack Web Platforms">
                          Full-Stack Web Platforms (3–7 days)
                        </option>
                        <option value="Search & Core Backend Systems">
                          Search &amp; Core Backend Systems (Custom scope)
                        </option>
                        <option value="DevOps, Containers & Automation">
                          DevOps, Containers &amp; Automation (24–72h)
                        </option>
                        <option value="General Technical Scoping">
                          General Technical Scoping
                        </option>
                      </select>
                      <ChevronDown
                        size={16}
                        aria-hidden="true"
                        className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-[#6EE7B7]"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-[11px] font-mono uppercase text-[#94A3B8] mb-1.5"
                    >
                      Specification &amp; Timeline
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      required
                      rows={4}
                      placeholder="Describe the system requirements, target outcome, timeline, and current stack..."
                      value={formState.message}
                      onChange={(e) =>
                        setFormState({ ...formState, message: e.target.value })
                      }
                      className="w-full p-3.5 rounded-xl bg-[#07090F] border border-slate-400/20 text-[#F8FAFC] placeholder:text-[#94A3B8]/60 text-xs sm:text-sm focus:outline-none focus:border-[#6EE7B7] transition-colors resize-none"
                    />
                  </div>

                  {/* Live Mail Draft Preview Bar */}
                  <div className="p-3.5 rounded-xl bg-[#07090F]/90 border border-slate-400/15 space-y-2">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono">
                      <span className="inline-flex items-center gap-1.5 text-[#38BDF8] font-semibold">
                        <FileEdit size={12} />
                        <span>Live Mail Draft</span>
                      </span>
                      <span className="text-[#94A3B8] truncate max-w-[260px]">
                        {draftSubject}
                      </span>
                    </div>

                    <div className="flex flex-wrap items-center gap-2 pt-0.5">
                      <a
                        href={mailtoDraftHref}
                        className="h-9 px-3.5 rounded-lg border border-[#38BDF8]/35 bg-[#0E1320] hover:border-[#38BDF8] text-[#F8FAFC] text-xs font-mono font-semibold inline-flex items-center gap-1.5 transition-colors"
                      >
                        <span>Draft Email</span>
                        <ArrowUpRight size={12} className="text-[#38BDF8]" />
                      </a>

                      <button
                        type="button"
                        onClick={handleCopyDraft}
                        className="h-9 px-3.5 rounded-lg border border-slate-400/20 bg-[#0E1320] hover:border-[#6EE7B7]/50 text-xs font-mono text-[#94A3B8] hover:text-[#F8FAFC] inline-flex items-center gap-1.5 transition-colors cursor-pointer"
                      >
                        {copiedDraft ? (
                          <>
                            <Check size={12} className="text-[#6EE7B7]" />
                            <span className="text-[#6EE7B7]">Copied Draft!</span>
                          </>
                        ) : (
                          <>
                            <Copy size={12} />
                            <span>Copy Draft</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full h-11 px-6 rounded-xl bg-[#6EE7B7] hover:bg-[#5cd8a7] text-[#07090F] font-mono font-bold text-xs sm:text-sm flex items-center justify-center gap-2 transition-colors cursor-pointer disabled:opacity-60"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 size={15} className="animate-spin" />
                        <span>Sending Message...</span>
                      </>
                    ) : (
                      <>
                        <Send size={15} />
                        <span>Send a Message</span>
                      </>
                    )}
                  </button>
                </form>
              )}
            </SpotlightPanel>
          </TechReveal>
        </div>
      </div>
    </section>
  );
}
