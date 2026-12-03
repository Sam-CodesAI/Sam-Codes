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
  "SutraDB v5.5.0 benchmarks",
  "How does TeleFlow work?",
  "SAM CODES vs. Sam-CodesAI",
  "Services & turnarounds",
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
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "welcome",
      sender: "assistant",
      text: "Ask Sam anything about SutraDB v5.5.0 benchmarks, TeleFlow architecture, SAM CODES / Sam-CodesAI services, or starting a brief.",
    },
  ]);
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement | null>(null);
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

  useEffect(() => {
    if (!isOpen) return;
    inputRef.current?.focus();
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isOpen]);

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

      if (res.ok) {
        const data = (await res.json()) as {
          answer?: string;
          retrievalEngine?: string;
        };
        if (data.answer) answerText = data.answer;
        if (data.retrievalEngine) engine = data.retrievalEngine;
      }

      if (!answerText) {
        answerText = queryDeterministicAssistant(query, knowledge);
      }

      setRetrievalEngine(engine);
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
    setMessages([
      {
        id: "welcome",
        sender: "assistant",
        text: "Session cleared. Ask about SutraDB v5.5.0, TeleFlow, or Sam-CodesAI capabilities.",
      },
    ]);
  };

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Ask Sam Command Palette"
      onClick={(e) => {
        if (e.target === e.currentTarget) closeAssistant();
      }}
      className="fixed inset-0 z-50 flex items-start sm:items-center justify-center p-3 sm:p-4 pt-12 sm:pt-4 bg-[#05070B]/80 backdrop-blur-md animate-fade-in"
    >
      <div className="relative w-full max-w-xl h-[80vh] sm:h-[600px] hud-panel border border-[#00E5FF]/35 shadow-[0_0_45px_rgba(0,229,255,0.14)] rounded-lg flex flex-col overflow-hidden">
        {/* Precision HUD Corner Brackets */}
        <span aria-hidden="true" className="pointer-events-none absolute top-0 left-0 w-3 h-3 border-t-2 border-l-2 border-[#00E5FF] z-20" />
        <span aria-hidden="true" className="pointer-events-none absolute top-0 right-0 w-3 h-3 border-t-2 border-r-2 border-[#00E5FF] z-20" />
        <span aria-hidden="true" className="pointer-events-none absolute bottom-0 left-0 w-3 h-3 border-b-2 border-l-2 border-[#00E5FF] z-20" />
        <span aria-hidden="true" className="pointer-events-none absolute bottom-0 right-0 w-3 h-3 border-b-2 border-r-2 border-[#00E5FF] z-20" />

        {/* Header */}
        <div className="px-4 py-3 border-b border-[#38BDF8]/20 bg-[#05070B]/90 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 min-w-0">
            <Terminal size={15} className="text-[#00E5FF] shrink-0" />
            <span className="font-mono text-xs font-bold text-[#F8FAFC] tracking-wider">
              ASK SAM // COMMAND TERMINAL
            </span>
            <kbd className="hidden sm:inline-block px-1.5 py-0.5 text-[10px] font-mono rounded bg-[#0B101B] border border-[#38BDF8]/25 text-[#94A3B8]">
              ⌘K
            </kbd>
          </div>

          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={handleResetChat}
              title="Reset conversation"
              aria-label="Reset conversation"
              className="h-8 w-8 rounded text-[#94A3B8] hover:text-[#00E5FF] hover:bg-[#38BDF8]/10 flex items-center justify-center transition-colors cursor-pointer"
            >
              <RotateCcw size={14} />
            </button>
            <button
              type="button"
              onClick={closeAssistant}
              aria-label="Close assistant"
              className="h-8 w-8 rounded text-[#94A3B8] hover:text-[#F8FAFC] hover:bg-[#38BDF8]/10 flex items-center justify-center transition-colors cursor-pointer"
            >
              <X size={16} />
            </button>
          </div>
        </div>

        {/* Message Stream */}
        <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-[#0B101B]/60">
          {messages.map((m) => (
            <div
              key={m.id}
              className={`flex ${m.sender === "user" ? "justify-end" : "justify-start"}`}
            >
              <div
                className={`max-w-[88%] px-3.5 py-2.5 rounded-md text-xs sm:text-sm leading-relaxed whitespace-pre-line ${
                  m.sender === "user"
                    ? "bg-[#00E5FF] text-[#05070B] font-semibold"
                    : "bg-[#05070B]/90 border border-[#38BDF8]/20 text-[#F8FAFC]"
                }`}
              >
                {m.text}
              </div>
            </div>
          ))}

          {isTyping && (
            <div className="text-xs font-mono text-[#00E5FF] px-1 animate-pulse">
              Querying grounded index...
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Wrapped Quick Prompt Chips (zero clipping) */}
        <div className="px-4 py-2.5 border-t border-[#38BDF8]/20 bg-[#05070B]/85 flex flex-wrap gap-1.5">
          {DEFAULT_CHIPS.map((chip) => (
            <button
              key={chip}
              type="button"
              onClick={() => handleSend(chip)}
              className="px-2.5 py-1 rounded bg-[#0B101B] hover:border-[#00E5FF] border border-[#38BDF8]/20 text-[11px] font-mono text-[#94A3B8] hover:text-[#F8FAFC] transition-colors cursor-pointer"
            >
              {chip}
            </button>
          ))}
        </div>

        {/* Input Form */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSend();
          }}
          className="px-3 py-2.5 border-t border-[#38BDF8]/20 bg-[#0B101B]/95 flex items-center gap-2"
        >
          <input
            ref={inputRef}
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            placeholder="Ask about SutraDB v5.5.0, TeleFlow, or hiring Sam-CodesAI..."
            className="flex-1 h-10 px-3 rounded bg-[#05070B] border border-[#38BDF8]/20 text-xs sm:text-sm text-[#F8FAFC] placeholder:text-[#94A3B8] focus:outline-none focus:border-[#00E5FF] transition-colors"
          />
          <button
            type="submit"
            disabled={!inputValue.trim() || isTyping}
            aria-label="Send question"
            className="h-10 px-4 clip-chamfer bg-[#00E5FF] hover:bg-[#38BDF8] disabled:opacity-40 disabled:pointer-events-none text-[#05070B] text-xs font-mono font-bold flex items-center gap-1.5 transition-colors cursor-pointer"
          >
            <Send size={14} />
            <span className="hidden sm:inline">Ask</span>
          </button>
        </form>

        {/* Telemetry Footer */}
        <div className="px-4 py-1.5 border-t border-[#38BDF8]/20 bg-[#05070B] flex items-center justify-between text-[10px] font-mono text-[#94A3B8]">
          <div className="flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-[#10B981]" />
            <span>Engine: {retrievalEngine}</span>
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
