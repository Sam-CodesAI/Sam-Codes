"use client";

import React, { useState, useEffect, useRef } from "react";
import {
  queryDeterministicAssistant,
  assistantKnowledgeBase,
  KnowledgeQnA,
} from "@/data/assistantKnowledge";
import { useAskSam } from "@/components/AskSamContext";
import { Send, X, RotateCcw, Terminal, CornerDownLeft } from "lucide-react";

interface ChatMessage {
  id: string;
  sender: "user" | "assistant";
  text: string;
}

const DEFAULT_CHIPS = [
  "SutraDB v5.6.1 benchmarks",
  "How does TeleFlow work?",
  "SAM CODES Command Center",
  "Capabilities & turnarounds",
  "Hire on Freelancer",
];

export default function AskSamAssistant({
  knowledge = assistantKnowledgeBase,
}: {
  knowledge?: KnowledgeQnA[];
}) {
  const { isOpen, closeAssistant, toggleAssistant } = useAskSam();
  const [inputValue, setInputValue] = useState("");
  const [retrievalEngine, setRetrievalEngine] = useState<string>("Grounded KB");
  const [latencyMs, setLatencyMs] = useState<number | null>(null);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "welcome",
      sender: "assistant",
      text: "Ask Sam anything about SutraDB v5.6.1 benchmarks (262× faster vs. ChromaDB), TeleFlow v2.0.0, SAM CODES Command Center, capabilities, or starting a brief.",
    },
  ]);
  const [isTyping, setIsTyping] = useState(false);

  const scrollContainerRef = useRef<HTMLDivElement | null>(null);
  const msgNodeRefs = useRef<Map<string, HTMLDivElement>>(new Map());
  const prevMsgCountRef = useRef<number>(messages.length);
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    const handleGlobalKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        toggleAssistant();
      } else if (e.key === "Escape" && isOpen) {
        e.preventDefault();
        closeAssistant();
      }
    };
    window.addEventListener("keydown", handleGlobalKeyDown);
    return () => window.removeEventListener("keydown", handleGlobalKeyDown);
  }, [isOpen, toggleAssistant, closeAssistant]);

  // Focus input without scrolling viewport when opened
  useEffect(() => {
    if (!isOpen) return;
    inputRef.current?.focus({ preventScroll: true });
  }, [isOpen]);

  // Only adjust inner scroll container when a new message is appended (never on typing/keystrokes)
  useEffect(() => {
    const prevCount = prevMsgCountRef.current;
    prevMsgCountRef.current = messages.length;

    if (!isOpen || messages.length <= prevCount) return;

    const latest = messages[messages.length - 1];
    const container = scrollContainerRef.current;
    if (!latest || !container) return;

    const raf = requestAnimationFrame(() => {
      if (latest.sender === "assistant") {
        const node = msgNodeRefs.current.get(latest.id);
        if (node) {
          const targetTop = Math.max(0, node.offsetTop - container.offsetTop - 12);
          container.scrollTo({ top: targetTop, behavior: "smooth" });
          return;
        }
      }
      container.scrollTo({ top: container.scrollHeight, behavior: "smooth" });
    });

    return () => cancelAnimationFrame(raf);
  }, [messages.length, isOpen, messages]);

  const handleSend = async (textToSend?: string) => {
    const query = (textToSend ?? inputValue).trim();
    if (!query || isTyping) return;

    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      sender: "user",
      text: query,
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputValue("");
    setIsTyping(true);

    try {
      const res = await fetch("/api/assistant", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ query }),
      });

      let answerText = "";
      let engine = "Grounded KB";
      let latency: number | null = null;

      if (res.ok) {
        const data = (await res.json()) as {
          answer?: string;
          retrievalEngine?: string;
          latencyMs?: number;
          latency_ms?: number;
        };
        if (data.answer) answerText = data.answer;
        if (data.retrievalEngine) engine = data.retrievalEngine;
        const measured = data.latencyMs ?? data.latency_ms;
        if (typeof measured === "number" && measured > 0) {
          latency = measured;
        }
      }

      if (!answerText) {
        answerText = queryDeterministicAssistant(query, knowledge);
      }

      setRetrievalEngine(engine);
      setLatencyMs(latency);
      setMessages((prev) => [
        ...prev,
        {
          id: `assistant-${Date.now()}`,
          sender: "assistant",
          text: answerText,
        },
      ]);
    } catch {
      const fallbackAnswer = queryDeterministicAssistant(query, knowledge);
      setRetrievalEngine("Grounded KB");
      setLatencyMs(null);
      setMessages((prev) => [
        ...prev,
        {
          id: `assistant-${Date.now()}`,
          sender: "assistant",
          text: fallbackAnswer,
        },
      ]);
    } finally {
      setIsTyping(false);
    }
  };

  const handleResetChat = () => {
    setRetrievalEngine("Grounded KB");
    setLatencyMs(null);
    const welcome: ChatMessage = {
      id: "welcome",
      sender: "assistant",
      text: "Session cleared. Ask about SutraDB v5.6.1, TeleFlow v2.0.0, SAM CODES Command Center, or Sam-CodesAI capabilities.",
    };
    prevMsgCountRef.current = 1;
    setMessages([welcome]);
    scrollContainerRef.current?.scrollTo({ top: 0 });
  };

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Ask Sam Assistant"
      onClick={(e) => {
        if (e.target === e.currentTarget) closeAssistant();
      }}
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-[#07090F]/82 backdrop-blur-md animate-fade-in"
    >
      <div className="relative w-full max-w-xl h-[min(620px,85dvh)] max-h-[85dvh] glass-panel border border-[#6EE7B7]/35 shadow-[0_0_45px_rgba(110,231,183,0.12)] rounded-2xl flex flex-col overflow-hidden">
        {/* Pinned Header */}
        <div className="shrink-0 px-4 py-3 border-b border-slate-400/15 bg-[#07090F]/95 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 min-w-0">
            <Terminal size={15} className="text-[#6EE7B7] shrink-0" />
            <span className="font-mono text-xs font-bold text-[#F8FAFC] tracking-wider">
              ASK SAM · ASSISTANT
            </span>
            <kbd className="hidden sm:inline-block px-1.5 py-0.5 text-[10px] font-mono rounded bg-[#0E1320] border border-slate-400/20 text-[#94A3B8]">
              ⌘K
            </kbd>
          </div>

          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={handleResetChat}
              title="Reset conversation"
              aria-label="Reset conversation"
              className="h-8 w-8 rounded-lg text-[#94A3B8] hover:text-[#6EE7B7] hover:bg-slate-400/10 flex items-center justify-center transition-colors cursor-pointer"
            >
              <RotateCcw size={14} />
            </button>
            <button
              type="button"
              onClick={closeAssistant}
              aria-label="Close assistant"
              className="h-8 w-8 rounded-lg text-[#94A3B8] hover:text-[#F8FAFC] hover:bg-slate-400/10 flex items-center justify-center transition-colors cursor-pointer"
            >
              <X size={16} />
            </button>
          </div>
        </div>

        {/* Independently Scrollable Message Stream */}
        <div
          ref={scrollContainerRef}
          className="flex-1 min-h-0 overflow-y-auto overscroll-contain p-4 space-y-3 bg-[#0E1320]/60"
        >
          {messages.map((m) => (
            <div
              key={m.id}
              ref={(el) => {
                if (el) msgNodeRefs.current.set(m.id, el);
                else msgNodeRefs.current.delete(m.id);
              }}
              data-sender={m.sender}
              className={`flex ${m.sender === "user" ? "justify-end" : "justify-start"}`}
            >
              <div
                className={`max-w-[90%] px-3.5 py-2.5 rounded-xl text-xs sm:text-sm leading-relaxed whitespace-pre-line ${
                  m.sender === "user"
                    ? "bg-[#6EE7B7] text-[#07090F] font-semibold"
                    : "bg-[#07090F]/95 border border-slate-400/15 text-[#F8FAFC]"
                }`}
              >
                {m.text}
              </div>
            </div>
          ))}

          {isTyping && (
            <div className="text-xs font-mono text-[#6EE7B7] px-1 animate-pulse">
              Querying grounded index...
            </div>
          )}
        </div>

        {/* Pinned Quick Prompt Chips */}
        <div className="shrink-0 px-4 py-2 border-t border-slate-400/15 bg-[#07090F]/90 flex flex-wrap gap-1.5">
          {DEFAULT_CHIPS.map((chip) => (
            <button
              key={chip}
              type="button"
              onClick={() => handleSend(chip)}
              className="px-2.5 py-1 rounded-lg bg-[#0E1320] hover:border-[#6EE7B7]/50 border border-slate-400/20 text-[11px] font-mono text-[#94A3B8] hover:text-[#F8FAFC] transition-colors cursor-pointer"
            >
              {chip}
            </button>
          ))}
        </div>

        {/* Pinned Bottom Input Form */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSend();
          }}
          className="shrink-0 px-3 py-2.5 border-t border-slate-400/15 bg-[#0E1320]/95 flex items-center gap-2"
        >
          <input
            ref={inputRef}
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            placeholder="Ask about SutraDB v5.6.1, TeleFlow, Command Center..."
            className="flex-1 h-10 px-3 rounded-xl bg-[#07090F] border border-slate-400/20 text-xs sm:text-sm text-[#F8FAFC] placeholder:text-[#94A3B8] focus:outline-none focus:border-[#6EE7B7] transition-colors"
          />
          <button
            type="submit"
            disabled={!inputValue.trim() || isTyping}
            aria-label="Send question"
            className="h-10 px-4 rounded-xl bg-[#6EE7B7] hover:bg-[#5cd8a7] disabled:opacity-40 disabled:pointer-events-none text-[#07090F] text-xs font-mono font-bold flex items-center gap-1.5 transition-colors cursor-pointer"
          >
            <Send size={14} />
            <span className="hidden sm:inline">Ask</span>
          </button>
        </form>

        {/* Pinned Footer */}
        <div className="shrink-0 px-4 py-1.5 border-t border-slate-400/15 bg-[#07090F] flex items-center justify-between text-[10px] font-mono text-[#94A3B8]">
          <div className="flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-[#6EE7B7]" />
            <span>
              Engine: {retrievalEngine}
              {latencyMs !== null && latencyMs > 0 ? ` · ${latencyMs} ms` : ""}
            </span>
          </div>
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1">
              <CornerDownLeft size={10} /> Submit
            </span>
            <span>·</span>
            <span>ESC Close</span>
          </div>
        </div>
      </div>
    </div>
  );
}
