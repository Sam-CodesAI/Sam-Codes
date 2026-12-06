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
      // Non-blocking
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
      // Non-blocking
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
      // Non-blocking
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
        const metaDesc = `Phase: ${r.phase} · Latency: ${r.latencyMs}ms${
          r.leadQualified ? " · QUALIFIED" : ""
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
        <div className="p-16 text-center text-xs font-mono text-[#94A3B8]">
          Loading integrations configuration...
        </div>
      </AdminShell>
    );
  }

  return (
    <AdminShell>
      <div className="space-y-6 pb-20">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-400/[0.14]">
          <div>
            <div className="flex items-center gap-2 mb-1.5 font-mono text-xs text-[#6EE7B7] uppercase tracking-wider">
              <Settings size={14} />
              <span>Integrations &amp; Ops Controls</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold text-[#F8FAFC] tracking-tight">
              Telegram, Cal.com, Resend &amp; Gemini
            </h1>
            <p className="text-xs sm:text-sm text-[#94A3B8] mt-1 font-mono">
              Live automation pipelines, contact intake toggles, webhook controls, and bot simulator.
            </p>
          </div>
        </div>

        {/* Active Integrations Overview */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="p-4 rounded-xl bg-[#0E1320] border border-slate-400/[0.14] flex items-center justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <div className="p-2 rounded-xl bg-[#6EE7B7]/10 text-[#6EE7B7] border border-[#6EE7B7]/25 shrink-0">
                <Bot size={16} />
              </div>
              <div className="min-w-0">
                <div className="text-xs font-bold text-[#F8FAFC] font-mono">Telegram Bot</div>
                <div className="text-[11px] text-[#94A3B8] font-mono truncate">
                  {telegramStatus?.botInfo?.username
                    ? `@${telegramStatus.botInfo.username}`
                    : "Webhook & FSM"}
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

          <div className="p-4 rounded-xl bg-[#0E1320] border border-slate-400/[0.14] flex items-center justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <div className="p-2 rounded-xl bg-[#38BDF8]/10 text-[#38BDF8] border border-[#38BDF8]/25 shrink-0">
                <Calendar size={16} />
              </div>
              <div className="min-w-0">
                <div className="text-xs font-bold text-[#F8FAFC] font-mono">Cal.com v2</div>
                <div className="text-[11px] text-[#94A3B8] font-mono truncate">
                  cal.com/sam-codesai/15min
                </div>
              </div>
            </div>
            <StatusBadge status={integrationsHealth?.cal || "Not configured"} />
          </div>

          <div className="p-4 rounded-xl bg-[#0E1320] border border-slate-400/[0.14] flex items-center justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <div className="p-2 rounded-xl bg-[#6EE7B7]/10 text-[#6EE7B7] border border-[#6EE7B7]/25 shrink-0">
                <Mail size={16} />
              </div>
              <div className="min-w-0">
                <div className="text-xs font-bold text-[#F8FAFC] font-mono">Resend Email</div>
                <div className="text-[11px] text-[#94A3B8] font-mono truncate">
                  Contact form alerts
                </div>
              </div>
            </div>
            <StatusBadge status={integrationsHealth?.resend || "Not configured"} />
          </div>
        </div>

        {/* Ops Runtime Toggles */}
        <div className="p-5 sm:p-6 rounded-xl bg-[#0E1320] border border-slate-400/[0.14] space-y-4">
          <div className="flex items-center gap-2">
            <Sliders size={16} className="text-[#38BDF8]" />
            <h2 className="text-sm font-bold text-[#F8FAFC] font-mono uppercase tracking-wider">
              Runtime Ops Toggles
            </h2>
          </div>

          <div className="space-y-3">
            <label className="p-4 rounded-xl bg-[#07090F] border border-slate-400/[0.14] flex items-center justify-between gap-4 cursor-pointer">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-[#6EE7B7]/10 text-[#6EE7B7]">
                  <Inbox size={16} />
                </div>
                <div>
                  <div className="text-xs font-semibold text-[#F8FAFC] font-mono">
                    Client Contact Form (/api/contact)
                  </div>
                  <div className="text-[11px] text-[#94A3B8] font-mono">
                    Accept inbound briefs with instant Telegram and Resend alerts
                  </div>
                </div>
              </div>
              <input
                type="checkbox"
                checked={settings.allowContactForm}
                onChange={(e) => handleUpdate("allowContactForm", e.target.checked)}
                className="w-5 h-5 rounded accent-[#6EE7B7] cursor-pointer shrink-0"
              />
            </label>

            <label className="p-4 rounded-xl bg-[#07090F] border border-slate-400/[0.14] flex items-center justify-between gap-4 cursor-pointer">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-[#38BDF8]/10 text-[#38BDF8]">
                  <BarChart3 size={16} />
                </div>
                <div>
                  <div className="text-xs font-semibold text-[#F8FAFC] font-mono">
                    Privacy Telemetry Ingestion
                  </div>
                  <div className="text-[11px] text-[#94A3B8] font-mono">
                    Record anonymous page views, referral channels, and device types
                  </div>
                </div>
              </div>
              <input
                type="checkbox"
                checked={settings.analyticsEnabled}
                onChange={(e) => handleUpdate("analyticsEnabled", e.target.checked)}
                className="w-5 h-5 rounded accent-[#6EE7B7] cursor-pointer shrink-0"
              />
            </label>
          </div>
        </div>

        {/* Telegram + Gemini + Simulator */}
        <div className="p-5 sm:p-6 rounded-xl bg-[#0E1320] border border-slate-400/[0.14] space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-400/[0.14] pb-4">
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-xl bg-[#6EE7B7]/10 text-[#6EE7B7] border border-[#6EE7B7]/25">
                <Bot size={20} />
              </div>
              <div>
                <div className="flex items-center gap-2 flex-wrap">
                  <h3 className="text-sm font-bold text-[#F8FAFC] font-mono">
                    Telegram AI Qualifier &amp; Webhook Bridge
                  </h3>
                  <StatusBadge status="Active" />
                </div>
                <p className="text-xs text-[#94A3B8] font-mono mt-0.5">
                  Durable telegram_sessions qualification with Cal.com slot links and CRM logging
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2 text-xs font-mono text-[#F8FAFC]">
              <span
                className={`w-2 h-2 rounded-full ${
                  telegramStatus?.configured ? "bg-[#6EE7B7]" : "bg-[#F59E0B]"
                }`}
              />
              <span>
                {telegramStatus?.configured
                  ? `@${telegramStatus.botInfo?.username || "Telegram Bot"} Connected`
                  : "Simulation Mode"}
              </span>
            </div>
          </div>

          {/* Telemetry Tiles */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs font-mono tabular-nums">
            <div className="p-3 rounded-xl bg-[#07090F] border border-slate-400/[0.14]">
              <div className="text-[#94A3B8] text-[10px] uppercase">Webhook Route</div>
              <div className="text-[#F8FAFC] truncate mt-1">/api/telegram/webhook</div>
            </div>
            <div className="p-3 rounded-xl bg-[#07090F] border border-slate-400/[0.14]">
              <div className="text-[#94A3B8] text-[10px] uppercase">Active Gemini Model</div>
              <div
                className={`font-semibold mt-1 truncate ${
                  geminiStatus?.configured ? "text-[#6EE7B7]" : "text-[#F59E0B]"
                }`}
              >
                {geminiStatus?.configured
                  ? geminiStatus.model || "gemini-3.1-flash-lite-preview"
                  : "Deterministic FSM"}
              </div>
            </div>
            <div className="p-3 rounded-xl bg-[#07090F] border border-slate-400/[0.14]">
              <div className="text-[#94A3B8] text-[10px] uppercase">Active 2h Sessions</div>
              <div className="text-[#6EE7B7] font-semibold mt-1">
                {telegramStatus?.activeSessions ?? 0} active
              </div>
            </div>
            <div className="p-3 rounded-xl bg-[#07090F] border border-slate-400/[0.14]">
              <div className="text-[#94A3B8] text-[10px] uppercase">Rate Limit</div>
              <div className="text-[#38BDF8] flex items-center gap-1.5 mt-1">
                <ShieldCheck size={13} />
                40 req/min
              </div>
            </div>
          </div>

          {/* Webhook Control */}
          <div className="p-4 rounded-xl bg-[#07090F] border border-slate-400/[0.14] space-y-3">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-xs font-mono text-[#F8FAFC] font-semibold">
                <Link2 size={14} className="text-[#6EE7B7]" />
                <span>Webhook Registration</span>
              </div>
              {telegramStatus?.webhookInfo?.url && (
                <span className="text-[11px] font-mono text-[#6EE7B7] truncate">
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
                className="flex-1 px-3 py-2 rounded-xl bg-[#0E1320] border border-slate-400/[0.14] text-xs font-mono text-[#F8FAFC] placeholder:text-slate-600 focus:outline-none focus:border-[#6EE7B7] focus:ring-2 focus:ring-[#6EE7B7]/20 min-h-[44px]"
              />
              <button
                type="button"
                onClick={handleSetWebhook}
                disabled={isSettingWebhook || !webhookUrlInput.trim()}
                className="px-4 py-2 rounded-xl bg-[#6EE7B7] hover:bg-[#34D399] disabled:opacity-50 text-[#07090F] font-mono font-semibold text-xs flex items-center justify-center gap-2 transition-colors min-h-[44px] cursor-pointer"
              >
                <Zap size={14} />
                <span>{isSettingWebhook ? "Registering..." : "Set Webhook"}</span>
              </button>
            </div>
          </div>

          {/* Gemini Card */}
          <div className="p-4 rounded-xl bg-[#07090F] border border-[#38BDF8]/25 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-400/[0.14] pb-3">
              <div className="flex items-center gap-2.5">
                <div className="p-2 rounded-lg bg-[#38BDF8]/10 text-[#38BDF8] border border-[#38BDF8]/25">
                  <Sparkles size={16} />
                </div>
                <div>
                  <div className="text-xs font-bold text-[#F8FAFC] font-mono flex items-center gap-2 flex-wrap">
                    <span>Google Gemini Intelligence</span>
                    <StatusBadge status={geminiStatus?.configured ? "Active" : "Pending"} />
                  </div>
                  <div className="text-[11px] text-[#94A3B8] font-mono">
                    Powers Telegram qualification, Ask Sam RAG synthesis, and lead extraction
                  </div>
                </div>
              </div>

              {geminiStatus?.maskedKey && (
                <div className="text-[11px] font-mono text-[#94A3B8] flex items-center gap-2">
                  <span>Key:</span>
                  <code className="px-2 py-0.5 rounded bg-[#0E1320] border border-slate-400/[0.14] text-[#38BDF8]">
                    {geminiStatus.maskedKey}
                  </code>
                  {geminiStatus.source === "database" && (
                    <button
                      type="button"
                      onClick={() => setConfirmRemoveGeminiOpen(true)}
                      aria-label="Remove database Gemini key"
                      className="text-[#94A3B8] hover:text-[#F43F5E] transition-colors p-1 cursor-pointer"
                    >
                      <Trash2 size={13} />
                    </button>
                  )}
                </div>
              )}
            </div>

            <div className="space-y-3">
              <div className="flex flex-col sm:flex-row gap-2">
                <input
                  type="password"
                  value={geminiKeyInput}
                  onChange={(e) => setGeminiKeyInput(e.target.value)}
                  placeholder={
                    geminiStatus?.configured
                      ? "Enter new Gemini API key to update..."
                      : "Paste Gemini API Key (e.g. AIza...)"
                  }
                  className="flex-1 px-3 py-2 rounded-xl bg-[#0E1320] border border-slate-400/[0.14] text-xs font-mono text-[#F8FAFC] placeholder:text-slate-600 focus:outline-none focus:border-[#6EE7B7] focus:ring-2 focus:ring-[#6EE7B7]/20 min-h-[44px]"
                />
                <div className="flex gap-2">
                  <button
                    type="button"
                    disabled={isSavingGemini || !geminiKeyInput.trim()}
                    onClick={handleSaveGeminiKey}
                    className="px-4 py-2 rounded-xl bg-[#6EE7B7] hover:bg-[#34D399] disabled:opacity-50 text-[#07090F] font-mono font-semibold text-xs flex items-center gap-2 transition-colors min-h-[44px] cursor-pointer"
                  >
                    <Key size={14} />
                    {isSavingGemini ? "Verifying..." : "Save Key"}
                  </button>
                  <button
                    type="button"
                    disabled={isTestingGemini || (!geminiStatus?.configured && !geminiKeyInput.trim())}
                    onClick={handleTestGemini}
                    className="px-4 py-2 rounded-xl bg-[#0E1320] hover:bg-white/[0.06] disabled:opacity-50 text-[#F8FAFC] font-mono text-xs flex items-center gap-2 border border-slate-400/[0.14] transition-colors min-h-[44px] cursor-pointer"
                  >
                    <Zap
                      size={14}
                      className={isTestingGemini ? "animate-spin text-[#F59E0B]" : "text-[#38BDF8]"}
                    />
                    {isTestingGemini ? "Pinging..." : "Test"}
                  </button>
                </div>
              </div>

              {geminiFeedback && (
                <div
                  className={`p-2.5 rounded-xl text-xs font-mono flex items-center gap-2 border ${
                    geminiFeedback.success
                      ? "bg-[#6EE7B7]/10 border-[#6EE7B7]/30 text-[#6EE7B7]"
                      : "bg-[#F43F5E]/10 border-[#F43F5E]/30 text-[#F43F5E]"
                  }`}
                >
                  {geminiFeedback.success ? (
                    <CheckCircle2 size={14} className="shrink-0" />
                  ) : (
                    <AlertCircle size={14} className="shrink-0" />
                  )}
                  <span>{geminiFeedback.message}</span>
                </div>
              )}
            </div>
          </div>

          {/* Interactive Simulator */}
          <div className="p-4 rounded-xl bg-[#07090F] border border-slate-400/[0.14] space-y-4">
            <div className="flex items-center justify-between">
              <div className="text-xs font-mono text-[#F8FAFC] flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#6EE7B7]" />
                <span>Live Agent Simulator</span>
              </div>
              {simLogs.length > 0 && (
                <button
                  type="button"
                  onClick={handleResetSimulation}
                  className="text-[11px] font-mono text-[#94A3B8] hover:text-[#F43F5E] flex items-center gap-1 transition-colors px-2 py-1 cursor-pointer"
                >
                  <RotateCcw size={12} />
                  <span>Reset</span>
                </button>
              )}
            </div>

            <div className="min-h-[160px] max-h-[300px] overflow-y-auto space-y-3 p-3 rounded-xl bg-[#0E1320] border border-slate-400/[0.14]">
              {simLogs.length === 0 ? (
                <div className="text-center py-8 text-xs font-mono text-[#94A3B8]">
                  No simulated messages yet. Click a quick prompt or type a message below.
                </div>
              ) : (
                simLogs.map((log, idx) => (
                  <div
                    key={idx}
                    className={`flex flex-col ${
                      log.sender === "user" ? "items-end" : "items-start"
                    }`}
                  >
                    <div className="text-[10px] font-mono text-[#94A3B8] mb-1 flex items-center gap-2 tabular-nums">
                      <span>{log.sender === "user" ? "You" : "AI Qualifier"}</span>
                      <span>{log.time}</span>
                      {log.meta && (
                        <span className="text-[#38BDF8] bg-[#38BDF8]/10 px-1.5 py-0.5 rounded">
                          {log.meta}
                        </span>
                      )}
                    </div>
                    <div
                      className={`max-w-[85%] p-3 rounded-xl text-xs font-mono whitespace-pre-wrap leading-relaxed ${
                        log.sender === "user"
                          ? "bg-[#6EE7B7]/12 text-[#F8FAFC] border border-[#6EE7B7]/35"
                          : "bg-[#07090F] text-[#F8FAFC] border border-slate-400/[0.14]"
                      }`}
                    >
                      {log.text}
                    </div>
                  </div>
                ))
              )}
            </div>

            {simInquiryCreatedId && (
              <div className="p-3 rounded-xl bg-[#6EE7B7]/10 border border-[#6EE7B7]/30 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs font-mono text-[#6EE7B7]">
                <div className="flex items-center gap-2">
                  <CheckCircle2 size={16} />
                  <span>Lead qualified and saved to Supabase inquiries!</span>
                </div>
                <a
                  href={`/admin/inquiries?id=${simInquiryCreatedId}`}
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#6EE7B7] text-[#07090F] font-semibold"
                >
                  <span>View Inquiry</span>
                  <ExternalLink size={12} />
                </a>
              </div>
            )}

            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                disabled={isSimulating}
                onClick={() =>
                  handleSimulateMessage(
                    "Hi! I need a Telegram lead qualification bot with Cal.com scheduling synced to Supabase."
                  )
                }
                className="px-3 py-1.5 rounded-lg bg-[#0E1320] hover:bg-white/[0.06] text-[11px] font-mono text-[#94A3B8] hover:text-[#F8FAFC] border border-slate-400/[0.14] transition-colors min-h-[36px] cursor-pointer"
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
                className="px-3 py-1.5 rounded-lg bg-[#0E1320] hover:bg-white/[0.06] text-[11px] font-mono text-[#94A3B8] hover:text-[#F8FAFC] border border-slate-400/[0.14] transition-colors min-h-[36px] cursor-pointer"
              >
                2. Provide Timeline &amp; Email
              </button>
              <button
                type="button"
                disabled={isSimulating}
                onClick={() =>
                  handleSimulateMessage("Tell me about SutraDB v5.6.1 benchmarks.")
                }
                className="px-3 py-1.5 rounded-lg bg-[#0E1320] hover:bg-white/[0.06] text-[11px] font-mono text-[#94A3B8] hover:text-[#F8FAFC] border border-slate-400/[0.14] transition-colors min-h-[36px] cursor-pointer"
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
                className="flex-1 px-3 py-2 rounded-xl bg-[#0E1320] border border-slate-400/[0.14] text-xs font-mono text-[#F8FAFC] placeholder:text-slate-600 focus:outline-none focus:border-[#6EE7B7] focus:ring-2 focus:ring-[#6EE7B7]/20 min-h-[44px]"
              />
              <button
                type="button"
                onClick={() => handleSimulateMessage()}
                disabled={isSimulating || !simMessage.trim()}
                className="px-4 py-2 rounded-xl bg-[#6EE7B7] hover:bg-[#34D399] disabled:opacity-50 text-[#07090F] font-mono font-semibold text-xs flex items-center gap-2 transition-colors min-h-[44px] cursor-pointer"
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
