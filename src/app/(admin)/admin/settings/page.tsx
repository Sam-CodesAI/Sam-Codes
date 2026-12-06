"use client";

import React, { useEffect, useState } from "react";
import {
  Settings,
  Sliders,
  Inbox,
  BarChart3,
  Bot,
  Send,
  RotateCcw,
  CheckCircle2,
  ExternalLink,
  ShieldCheck,
  Key,
  Zap,
  Trash2,
  AlertCircle,
  Sparkles,
  Calendar,
  Mail,
  Link2,
} from "lucide-react";
import AdminShell from "@/components/admin/AdminShell";
import SaveBar from "@/components/admin/SaveBar";
import ConfirmDialog from "@/components/admin/ConfirmDialog";
import StatusBadge from "@/components/admin/StatusBadge";
import { useToast } from "@/components/admin/ToastProvider";
import { SiteSettings } from "@/lib/data-service";

export default function AdminSettingsPage() {
  const { showToast } = useToast();
  const [settings, setSettings] = useState<SiteSettings | null>(null);
  const [initialSettings, setInitialSettings] = useState<SiteSettings | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [lastSavedAt, setLastSavedAt] = useState<string | null>(null);

  const [integrationsHealth, setIntegrationsHealth] = useState<{
    telegram: string;
    cal: string;
    resend: string;
  } | null>(null);

  // Telegram Integration State
  const [telegramStatus, setTelegramStatus] = useState<{
    configured: boolean;
    hasSecret: boolean;
    botInfo: { id: number; username?: string; first_name?: string } | null;
    webhookInfo: { url?: string } | null;
    activeSessions: number;
    webhookEndpoint: string;
    geminiConfigured?: boolean;
  } | null>(null);
  const [webhookUrlInput, setWebhookUrlInput] = useState(
    "https://sam-codes.vercel.app/api/telegram/webhook"
  );
  const [isSettingWebhook, setIsSettingWebhook] = useState(false);

  const [simMessage, setSimMessage] = useState("");
  const [simChatId] = useState(`admin-sim-${Date.now().toString(36)}`);
  const [simLogs, setSimLogs] = useState<
    Array<{ sender: "user" | "agent"; text: string; time: string; meta?: string }>
  >([]);
  const [isSimulating, setIsSimulating] = useState(false);
  const [simInquiryCreatedId, setSimInquiryCreatedId] = useState<string | null>(null);

  // Gemini Intelligence State
  const [geminiStatus, setGeminiStatus] = useState<{
    configured: boolean;
    model: string;
    fallbackModel: string;
    maskedKey: string | null;
    source: "env" | "database" | "none";
  } | null>(null);
  const [geminiKeyInput, setGeminiKeyInput] = useState("");
  const [isTestingGemini, setIsTestingGemini] = useState(false);
  const [isSavingGemini, setIsSavingGemini] = useState(false);
  const [isRemovingGemini, setIsRemovingGemini] = useState(false);
  const [confirmRemoveGeminiOpen, setConfirmRemoveGeminiOpen] = useState(false);
  const [geminiFeedback, setGeminiFeedback] = useState<{
    success: boolean;
    message: string;
  } | null>(null);

  const fetchSettings = async () => {
    try {
      setIsLoading(true);
      const res = await fetch("/api/admin/settings");
      if (!res.ok) {
        showToast("Failed to load settings", "error");
        return;
      }
      const json = await res.json();
      setSettings(json.settings);
      setInitialSettings(json.settings);
    } catch {
      showToast("Failed to load settings", "error");
    } finally {
      setIsLoading(false);
    }
  };

  const fetchTelegramStatus = async () => {
    try {
      const res = await fetch("/api/admin/telegram");
      if (res.ok) {
        const data = await res.json();
        setTelegramStatus(data);
        if (data.webhookInfo?.url) {
          setWebhookUrlInput(data.webhookInfo.url);
        }
      }
    } catch {
      // Non-blocking status check
    }
  };

  const fetchGeminiStatus = async () => {
    try {
      const res = await fetch("/api/admin/telegram/gemini");
      if (res.ok) {
        const data = await res.json();
        setGeminiStatus(data);
      }
    } catch {
      // Non-blocking status check
    }
  };

  const fetchSystemHealth = async () => {
    try {
      const res = await fetch("/api/admin/system");
      if (res.ok) {
        const data = await res.json();
        if (data.health) {
          setIntegrationsHealth({
            telegram: data.health.telegram || "Not configured",
            cal: data.health.cal || "Not configured",
            resend: data.health.resend || "Not configured",
          });
        }
      }
    } catch {
      // Non-blocking status check
    }
  };

  useEffect(() => {
    fetchSettings();
    fetchTelegramStatus();
    fetchGeminiStatus();
    fetchSystemHealth();
  }, []);

  const handleSetWebhook = async () => {
    const targetUrl = webhookUrlInput.trim();
    if (!targetUrl.startsWith("https://")) {
      showToast("Webhook URL must start with https://", "error");
      return;
    }
    setIsSettingWebhook(true);
    try {
      const res = await fetch("/api/admin/telegram", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "set_webhook",
          webhookUrl: targetUrl,
        }),
      });
      const data = await res.json();
      if (res.ok && data.ok) {
        showToast("Telegram webhook registered!", "success");
        await fetchTelegramStatus();
      } else {
        showToast(data.error || data.description || "Failed to set webhook", "error");
      }
    } catch {
      showToast("Network error registering webhook", "error");
    } finally {
      setIsSettingWebhook(false);
    }
  };

  const handleTestGemini = async () => {
    setIsTestingGemini(true);
    setGeminiFeedback(null);
    try {
      const res = await fetch("/api/admin/telegram/gemini", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "test",
          apiKey: geminiKeyInput.trim() || undefined,
        }),
      });
      const data = await res.json();
      if (res.ok && data.success) {
        setGeminiFeedback({
          success: true,
          message: `Connected! Latency: ${data.latencyMs}ms (${data.model})`,
        });
        showToast("Gemini API connection verified!", "success");
      } else {
        setGeminiFeedback({
          success: false,
          message: data.error || "Connection test failed",
        });
        showToast(data.error || "Gemini connection failed", "error");
      }
    } catch {
      setGeminiFeedback({
        success: false,
        message: "Failed to communicate with test endpoint",
      });
      showToast("Network error testing Gemini API", "error");
    } finally {
      setIsTestingGemini(false);
    }
  };

  const handleSaveGeminiKey = async () => {
    if (!geminiKeyInput.trim()) {
      showToast("Please enter a valid Gemini API key", "error");
      return;
    }
    setIsSavingGemini(true);
    setGeminiFeedback(null);
    try {
      const res = await fetch("/api/admin/telegram/gemini", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "save",
          apiKey: geminiKeyInput.trim(),
        }),
      });
      const data = await res.json();
      if (res.ok && data.success) {
        showToast("Gemini API key saved & verified!", "success");
        setGeminiKeyInput("");
        setGeminiFeedback({
          success: true,
          message: `Key saved! Verified latency: ${data.latencyMs}ms (${data.model})`,
        });
        await fetchGeminiStatus();
        await fetchTelegramStatus();
      } else {
        showToast(data.error || "Failed to save Gemini API key", "error");
        setGeminiFeedback({
          success: false,
          message: data.error || "Save failed",
        });
      }
    } catch {
      showToast("Network error saving Gemini API key", "error");
    } finally {
      setIsSavingGemini(false);
    }
  };

  const handleRemoveGeminiKeyConfirm = async () => {
    setIsRemovingGemini(true);
    try {
      const res = await fetch("/api/admin/telegram/gemini", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "remove" }),
      });
      if (res.ok) {
        showToast("Gemini API key removed. Bot reverted to deterministic FSM.", "info");
        setGeminiFeedback(null);
        setConfirmRemoveGeminiOpen(false);
        await fetchGeminiStatus();
        await fetchTelegramStatus();
      } else {
        const err = await res.json().catch(() => ({}));
        showToast(err.error || "Failed to remove Gemini API key", "error");
      }
    } catch {
      showToast("Failed to remove Gemini API key", "error");
    } finally {
      setIsRemovingGemini(false);
    }
  };

  const handleSimulateMessage = async (textToSend?: string) => {
    const text = textToSend || simMessage;
    if (!text.trim() || isSimulating) return;

    setIsSimulating(true);
    const userLog = {
      sender: "user" as const,
      text: text.trim(),
      time: new Date().toLocaleTimeString(),
    };
    setSimLogs((prev) => [...prev, userLog]);
    setSimMessage("");

    try {
      const res = await fetch("/api/admin/telegram", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "simulate",
          message: text.trim(),
          chatId: simChatId,
          username: "sam_admin_tester",
          firstName: "Samarth",
        }),
      });

      if (res.ok) {
        const json = await res.json();
        const r = json.result;
        const metaDesc = `Phase: ${r.phase} • Latency: ${r.latencyMs}ms${
          r.leadQualified ? " • [QUALIFIED]" : ""
        }`;
        setSimLogs((prev) => [
          ...prev,
          {
            sender: "agent",
            text: r.replyText,
            time: new Date().toLocaleTimeString(),
            meta: metaDesc,
          },
        ]);
        if (r.inquiryCreated?.id) {
          setSimInquiryCreatedId(r.inquiryCreated.id);
          showToast(
            `Inquiry #${r.inquiryCreated.id.slice(-6)} created in Supabase!`,
            "success"
          );
        }
      } else {
        const err = await res.json().catch(() => ({}));
        showToast(err.error || "Simulation request failed", "error");
      }
    } catch {
      showToast("Network error during simulation", "error");
    } finally {
      setIsSimulating(false);
    }
  };

  const handleResetSimulation = async () => {
    try {
      const res = await fetch("/api/admin/telegram", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "reset_session", chatId: simChatId }),
      });
      if (!res.ok) {
        showToast("Failed to reset simulation session", "error");
        return;
      }
      setSimLogs([]);
      setSimInquiryCreatedId(null);
      showToast("Simulation session reset", "info");
    } catch {
      showToast("Failed to reset session", "error");
    }
  };

  const isDirty =
    settings && initialSettings
      ? JSON.stringify(settings) !== JSON.stringify(initialSettings)
      : false;

  const handleUpdate = <K extends keyof SiteSettings>(
    field: K,
    val: SiteSettings[K]
  ) => {
    setSettings((prev) => (prev ? { ...prev, [field]: val } : null));
  };

  const handleSave = async () => {
    if (!settings) return;
    setIsSaving(true);
    try {
      const res = await fetch("/api/admin/settings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(settings),
      });

      if (res.ok) {
        const json = await res.json();
        setSettings(json.settings);
        setInitialSettings(json.settings);
        setLastSavedAt(new Date().toLocaleTimeString());
        showToast("Ops settings updated", "success");
      } else {
        const err = await res.json().catch(() => ({}));
        showToast(err.error || "Failed to save settings", "error");
      }
    } catch {
      showToast("Network error saving settings", "error");
    } finally {
      setIsSaving(false);
    }
  };

  const handleDiscard = () => {
    setSettings(initialSettings);
    showToast("Changes reverted", "info");
  };

  if (isLoading || !settings) {
    return (
      <AdminShell>
        <div className="p-16 text-center text-xs font-mono text-slate-500">
          Loading integrations configuration...
        </div>
      </AdminShell>
    );
  }

  return (
    <AdminShell>
      <div className="space-y-6 pb-20 animate-in fade-in duration-300">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-white/[0.08]">
          <div>
            <div className="flex items-center gap-2 mb-1.5 font-mono text-xs text-sky-400 uppercase tracking-widest">
              <Settings size={14} />
              <span>Integrations &amp; Ops Controls</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
              Telegram, Cal.com, Resend &amp; Gemini
            </h1>
            <p className="text-xs sm:text-sm text-slate-400 mt-1 font-mono">
              Live automation pipelines, contact intake flags, webhook controls, and agent simulation.
            </p>
          </div>
        </div>

        {/* Active Integrations Overview */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          <div className="p-4 rounded-2xl bg-white/[0.02] border border-white/[0.06] flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-sky-500/10 text-sky-400">
                <Bot size={16} />
              </div>
              <div>
                <div className="text-xs font-bold text-white font-mono">Telegram Qualifier</div>
                <div className="text-[11px] text-slate-400 font-mono">
                  {telegramStatus?.botInfo?.username
                    ? `@${telegramStatus.botInfo.username}`
                    : "Webhook + Agent FSM"}
                </div>
              </div>
            </div>
            <StatusBadge
              status={
                telegramStatus?.configured
                  ? "Configured"
                  : integrationsHealth?.telegram || "Not configured"
              }
            />
          </div>

          <div className="p-4 rounded-2xl bg-white/[0.02] border border-white/[0.06] flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-purple-500/10 text-purple-400">
                <Calendar size={16} />
              </div>
              <div>
                <div className="text-xs font-bold text-white font-mono">Cal.com API v2</div>
                <div className="text-[11px] text-slate-400 font-mono">
                  cal.com/sam-codesai/15min
                </div>
              </div>
            </div>
            <StatusBadge status={integrationsHealth?.cal || "Not configured"} />
          </div>

          <div className="p-4 rounded-2xl bg-white/[0.02] border border-white/[0.06] flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-emerald-500/10 text-emerald-400">
                <Mail size={16} />
              </div>
              <div>
                <div className="text-xs font-bold text-white font-mono">Resend Alerts</div>
                <div className="text-[11px] text-slate-400 font-mono">
                  Contact form email dispatch
                </div>
              </div>
            </div>
            <StatusBadge status={integrationsHealth?.resend || "Not configured"} />
          </div>
        </div>

        {/* Ops Runtime Toggles */}
        <div className="p-5 sm:p-6 rounded-2xl bg-white/[0.02] border border-white/[0.06] space-y-4">
          <div className="flex items-center gap-2">
            <Sliders size={16} className="text-purple-400" />
            <h2 className="text-sm font-bold text-white font-mono uppercase tracking-wider">
              Runtime Ops Toggles
            </h2>
          </div>

          <div className="space-y-3">
            <div className="p-4 rounded-xl bg-white/[0.02] border border-white/[0.04] flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-sky-500/10 text-sky-400">
                  <Inbox size={16} />
                </div>
                <div>
                  <div className="text-xs font-bold text-white font-mono">
                    Client Contact Form (`/api/contact`)
                  </div>
                  <div className="text-[11px] text-slate-400 font-mono">
                    Accept inbound briefs via POST /api/contact with Telegram &amp; Resend alerts
                  </div>
                </div>
              </div>
              <input
                type="checkbox"
                checked={settings.allowContactForm}
                onChange={(e) => handleUpdate("allowContactForm", e.target.checked)}
                className="w-5 h-5 rounded bg-white/[0.05] border-white/[0.2] text-sky-500 focus:ring-0 cursor-pointer"
              />
            </div>

            <div className="p-4 rounded-xl bg-white/[0.02] border border-white/[0.04] flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-purple-500/10 text-purple-400">
                  <BarChart3 size={16} />
                </div>
                <div>
                  <div className="text-xs font-bold text-white font-mono">
                    Privacy Telemetry Ingestion
                  </div>
                  <div className="text-[11px] text-slate-400 font-mono">
                    Record anonymous page views, referral channels, and device distribution
                  </div>
                </div>
              </div>
              <input
                type="checkbox"
                checked={settings.analyticsEnabled}
                onChange={(e) => handleUpdate("analyticsEnabled", e.target.checked)}
                className="w-5 h-5 rounded bg-white/[0.05] border-white/[0.2] text-sky-500 focus:ring-0 cursor-pointer"
              />
            </div>
          </div>
        </div>

        {/* TELEGRAM AI QUALIFIER & LIVE SIMULATOR */}
        <div className="p-6 rounded-2xl bg-white/[0.02] border border-white/[0.08] space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/[0.06] pb-4">
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-xl bg-sky-500/10 text-sky-400 border border-sky-500/20">
                <Bot size={20} />
              </div>
              <div>
                <h3 className="text-sm font-bold text-white font-mono flex items-center gap-2">
                  Telegram AI Qualifier &amp; Webhook Bridge
                  <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 font-mono">
                    SUPABASE SESSIONS
                  </span>
                </h3>
                <p className="text-xs text-slate-400 font-mono">
                  Durable `telegram_sessions` qualification with Cal.com slot injection and CRM lead logging
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <span
                className={`w-2.5 h-2.5 rounded-full ${
                  telegramStatus?.configured ? "bg-emerald-400 animate-pulse" : "bg-amber-400"
                }`}
              />
              <span className="text-xs font-mono text-slate-300">
                {telegramStatus?.configured
                  ? `@${telegramStatus.botInfo?.username || "Telegram Bot"} Connected`
                  : "Simulation Mode"}
              </span>
            </div>
          </div>

          {/* Architecture Details Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-4 gap-3 text-xs font-mono">
            <div className="p-3 rounded-xl bg-white/[0.01] border border-white/[0.04]">
              <div className="text-slate-500 text-[10px] uppercase">Webhook Endpoint</div>
              <div className="text-slate-300 truncate mt-1">/api/telegram/webhook</div>
            </div>
            <div className="p-3 rounded-xl bg-white/[0.01] border border-white/[0.04]">
              <div className="text-slate-500 text-[10px] uppercase">Active Gemini Model</div>
              <div
                className={`font-bold mt-1 truncate ${
                  geminiStatus?.configured ? "text-emerald-400" : "text-amber-400"
                }`}
              >
                {geminiStatus?.configured
                  ? geminiStatus.model || "gemini-3.1-flash-lite-preview"
                  : "Deterministic FSM"}
              </div>
            </div>
            <div className="p-3 rounded-xl bg-white/[0.01] border border-white/[0.04]">
              <div className="text-slate-500 text-[10px] uppercase">Active 2h Sessions</div>
              <div className="text-emerald-400 font-bold mt-1">
                {telegramStatus?.activeSessions ?? 0} active
              </div>
            </div>
            <div className="p-3 rounded-xl bg-white/[0.01] border border-white/[0.04]">
              <div className="text-slate-500 text-[10px] uppercase">Security Guardrail</div>
              <div className="text-sky-400 flex items-center gap-1 mt-1">
                <ShieldCheck size={13} />
                40 req/min Rate Limit
              </div>
            </div>
          </div>

          {/* Set Telegram Webhook Control */}
          <div className="p-4 rounded-xl bg-white/[0.02] border border-white/[0.06] space-y-3">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-xs font-mono text-white font-bold">
                <Link2 size={14} className="text-sky-400" />
                <span>Webhook Registration</span>
              </div>
              {telegramStatus?.webhookInfo?.url && (
                <span className="text-[11px] font-mono text-emerald-400 truncate max-w-xs">
                  Bound: {telegramStatus.webhookInfo.url}
                </span>
              )}
            </div>
            <div className="flex flex-col sm:flex-row gap-2">
              <input
                type="url"
                value={webhookUrlInput}
                onChange={(e) => setWebhookUrlInput(e.target.value)}
                placeholder="https://sam-codes.vercel.app/api/telegram/webhook"
                className="flex-1 px-3 py-2 rounded-xl bg-black/40 border border-white/[0.1] text-xs font-mono text-white placeholder:text-slate-500 focus:outline-none focus:border-sky-500 min-h-[44px]"
              />
              <button
                type="button"
                onClick={handleSetWebhook}
                disabled={isSettingWebhook || !webhookUrlInput.trim()}
                className="px-4 py-2 rounded-xl bg-sky-500 hover:bg-sky-400 disabled:opacity-50 text-slate-950 font-mono font-bold text-xs flex items-center gap-2 transition-colors min-h-[44px] cursor-pointer"
              >
                <Zap size={14} />
                <span>{isSettingWebhook ? "Registering..." : "Set Webhook"}</span>
              </button>
            </div>
          </div>

          {/* GOOGLE GEMINI INTELLIGENCE ENGINE */}
          <div className="p-4 rounded-xl bg-gradient-to-r from-sky-500/[0.04] to-purple-500/[0.04] border border-sky-500/20 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/[0.06] pb-3">
              <div className="flex items-center gap-2.5">
                <div className="p-2 rounded-lg bg-sky-500/10 text-sky-400 border border-sky-500/20">
                  <Sparkles size={16} />
                </div>
                <div>
                  <div className="text-xs font-bold text-white font-mono flex items-center gap-2">
                    Google Gemini Intelligence
                    {geminiStatus?.configured ? (
                      <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                        ACTIVE ({geminiStatus.source === "env" ? "ENV" : "DATABASE"})
                      </span>
                    ) : (
                      <span className="text-[10px] px-2 py-0.5 rounded-full bg-amber-500/10 text-amber-400 border border-amber-500/20">
                        FALLBACK (DETERMINISTIC)
                      </span>
                    )}
                  </div>
                  <div className="text-[11px] text-slate-400 font-mono">
                    Powers Telegram qualification, Ask Sam RAG synthesis, and lead extraction
                  </div>
                </div>
              </div>

              {geminiStatus?.maskedKey && (
                <div className="text-[11px] font-mono text-slate-400 flex items-center gap-2">
                  <span className="text-slate-500">Key:</span>
                  <code className="px-2 py-0.5 rounded bg-white/[0.05] border border-white/[0.1] text-sky-300 break-all truncate">
                    {geminiStatus.maskedKey}
                  </code>
                  {geminiStatus.source === "database" && (
                    <button
                      type="button"
                      onClick={() => setConfirmRemoveGeminiOpen(true)}
                      className="text-slate-500 hover:text-rose-400 transition-colors p-1 cursor-pointer"
                      title="Remove key from database"
                    >
                      <Trash2 size={13} />
                    </button>
                  )}
                </div>
              )}
            </div>

            <div className="space-y-3">
              <div className="flex flex-col sm:flex-row gap-2">
                <div className="relative flex-1">
                  <input
                    type="password"
                    value={geminiKeyInput}
                    onChange={(e) => setGeminiKeyInput(e.target.value)}
                    placeholder={
                      geminiStatus?.configured
                        ? "Enter new Gemini API key to update..."
                        : "Paste Gemini API Key (e.g. AIza...)"
                    }
                    className="w-full px-3 py-2 rounded-xl bg-black/40 border border-white/[0.1] text-xs font-mono text-white placeholder:text-slate-500 focus:outline-none focus:border-sky-500 min-h-[44px]"
                  />
                </div>
                <div className="flex gap-2">
                  <button
                    type="button"
                    disabled={isSavingGemini || !geminiKeyInput.trim()}
                    onClick={handleSaveGeminiKey}
                    className="px-4 py-2 rounded-xl bg-sky-500 hover:bg-sky-400 disabled:opacity-50 text-slate-950 font-mono font-bold text-xs flex items-center gap-2 transition-colors min-h-[44px] cursor-pointer"
                  >
                    <Key size={14} />
                    {isSavingGemini ? "Verifying..." : "Save Key"}
                  </button>
                  <button
                    type="button"
                    disabled={isTestingGemini || (!geminiStatus?.configured && !geminiKeyInput.trim())}
                    onClick={handleTestGemini}
                    className="px-4 py-2 rounded-xl bg-white/[0.05] hover:bg-white/[0.1] disabled:opacity-50 text-slate-200 font-mono text-xs flex items-center gap-2 border border-white/[0.1] transition-colors min-h-[44px] cursor-pointer"
                  >
                    <Zap
                      size={14}
                      className={isTestingGemini ? "animate-spin text-amber-400" : "text-sky-400"}
                    />
                    {isTestingGemini ? "Pinging..." : "Test Connection"}
                  </button>
                </div>
              </div>

              {geminiFeedback && (
                <div
                  className={`p-2.5 rounded-lg text-xs font-mono flex items-center gap-2 ${
                    geminiFeedback.success
                      ? "bg-emerald-500/10 border border-emerald-500/20 text-emerald-300"
                      : "bg-rose-500/10 border border-rose-500/20 text-rose-300"
                  }`}
                >
                  {geminiFeedback.success ? (
                    <CheckCircle2 size={14} className="text-emerald-400 shrink-0" />
                  ) : (
                    <AlertCircle size={14} className="text-rose-400 shrink-0" />
                  )}
                  <span>{geminiFeedback.message}</span>
                </div>
              )}
            </div>
          </div>

          {/* Interactive Simulation Playground */}
          <div className="p-4 rounded-xl bg-black/40 border border-white/[0.06] space-y-4">
            <div className="flex items-center justify-between">
              <div className="text-xs font-mono text-slate-400 flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-sky-400" />
                Live Agent Conversation Simulator
              </div>
              {simLogs.length > 0 && (
                <button
                  type="button"
                  onClick={handleResetSimulation}
                  className="text-[11px] font-mono text-slate-400 hover:text-rose-400 flex items-center gap-1 transition-colors min-h-[32px] px-2 cursor-pointer"
                >
                  <RotateCcw size={12} />
                  Reset Session
                </button>
              )}
            </div>

            <div className="min-h-[160px] max-h-[300px] overflow-y-auto space-y-3 p-3 rounded-lg bg-white/[0.01] border border-white/[0.03]">
              {simLogs.length === 0 ? (
                <div className="text-center py-8 text-xs font-mono text-slate-500">
                  No simulated messages yet. Send a test message below or click a quick prompt to test Telegram qualification.
                </div>
              ) : (
                simLogs.map((log, idx) => (
                  <div
                    key={idx}
                    className={`flex flex-col ${
                      log.sender === "user" ? "items-end" : "items-start"
                    }`}
                  >
                    <div className="text-[9px] font-mono text-slate-500 mb-1 flex items-center gap-2">
                      <span>{log.sender === "user" ? "You (Client)" : "Samarth's AI Qualifier"}</span>
                      <span>{log.time}</span>
                      {log.meta && (
                        <span className="text-sky-400 bg-sky-500/10 px-1.5 py-0.5 rounded">
                          {log.meta}
                        </span>
                      )}
                    </div>
                    <div
                      className={`max-w-[85%] p-3 rounded-xl text-xs font-mono whitespace-pre-wrap leading-relaxed ${
                        log.sender === "user"
                          ? "bg-sky-600/20 text-sky-200 border border-sky-500/30"
                          : "bg-white/[0.04] text-slate-200 border border-white/[0.08]"
                      }`}
                    >
                      {log.text}
                    </div>
                  </div>
                ))
              )}
            </div>

            {simInquiryCreatedId && (
              <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-between text-xs font-mono text-emerald-300">
                <div className="flex items-center gap-2">
                  <CheckCircle2 size={16} className="text-emerald-400" />
                  <span>Lead qualified &amp; recorded in Supabase `inquiries` table!</span>
                </div>
                <a
                  href={`/admin/inquiries?id=${simInquiryCreatedId}`}
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-emerald-500/20 hover:bg-emerald-500/30 text-white font-bold transition-colors"
                >
                  View in Inquiries
                  <ExternalLink size={12} />
                </a>
              </div>
            )}

            <div className="flex flex-wrap gap-2 pt-1">
              <button
                type="button"
                disabled={isSimulating}
                onClick={() =>
                  handleSimulateMessage(
                    "Hi! I need a Telegram lead qualification bot with Cal.com scheduling synced to Supabase."
                  )
                }
                className="px-3 py-1.5 rounded-lg bg-white/[0.03] hover:bg-white/[0.08] text-[11px] font-mono text-slate-300 border border-white/[0.06] transition-colors min-h-[36px] cursor-pointer"
              >
                1. Inquire Telegram + Cal Bot
              </button>
              <button
                type="button"
                disabled={isSimulating}
                onClick={() =>
                  handleSimulateMessage(
                    "Our target launch is 2 weeks, and my email is test.lead@example.com."
                  )
                }
                className="px-3 py-1.5 rounded-lg bg-white/[0.03] hover:bg-white/[0.08] text-[11px] font-mono text-slate-300 border border-white/[0.06] transition-colors min-h-[36px] cursor-pointer"
              >
                2. Provide Timeline &amp; Email
              </button>
              <button
                type="button"
                disabled={isSimulating}
                onClick={() =>
                  handleSimulateMessage("Tell me about SutraDB v5.6.1 benchmarks.")
                }
                className="px-3 py-1.5 rounded-lg bg-white/[0.03] hover:bg-white/[0.08] text-[11px] font-mono text-slate-300 border border-white/[0.06] transition-colors min-h-[36px] cursor-pointer"
              >
                3. Query SutraDB FAQ
              </button>
            </div>

            <div className="flex gap-2">
              <input
                type="text"
                value={simMessage}
                onChange={(e) => setSimMessage(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && !e.shiftKey) {
                    e.preventDefault();
                    handleSimulateMessage();
                  }
                }}
                placeholder="Type a simulated client message..."
                className="flex-1 px-3 py-2 rounded-xl bg-white/[0.04] border border-white/[0.1] text-xs font-mono text-white placeholder:text-slate-500 focus:outline-none focus:border-sky-500 min-h-[44px]"
              />
              <button
                type="button"
                onClick={() => handleSimulateMessage()}
                disabled={isSimulating || !simMessage.trim()}
                className="px-4 py-2 rounded-xl bg-sky-500 hover:bg-sky-400 disabled:opacity-50 text-slate-950 font-mono font-bold text-xs flex items-center gap-2 transition-colors min-h-[44px] cursor-pointer"
              >
                <Send size={14} />
                {isSimulating ? "Thinking..." : "Send"}
              </button>
            </div>
          </div>
        </div>

        <SaveBar
          isDirty={isDirty}
          isSaving={isSaving}
          lastSavedAt={lastSavedAt}
          onSaveDraft={handleSave}
          onPublish={handleSave}
          onDiscard={handleDiscard}
          publishLabel="Apply Settings"
        />

        <ConfirmDialog
          isOpen={confirmRemoveGeminiOpen}
          title="Remove Database Gemini Key?"
          message="This deletes the stored Gemini API key from Supabase site_settings. If GEMINI_API_KEY is not set in environment variables, Telegram turns will fall back to deterministic rules."
          confirmLabel="Remove Key"
          confirmVariant="danger"
          isLoading={isRemovingGemini}
          onConfirm={handleRemoveGeminiKeyConfirm}
          onCancel={() => setConfirmRemoveGeminiOpen(false)}
        />
      </div>
    </AdminShell>
  );
}
