"use client";

import React, { useEffect, useState } from "react";
import {
  MessageSquare,
  Plus,
  Trash2,
  Search,
} from "lucide-react";
import AdminShell from "@/components/admin/AdminShell";
import SaveBar from "@/components/admin/SaveBar";
import ConfirmDialog from "@/components/admin/ConfirmDialog";
import StatusBadge from "@/components/admin/StatusBadge";
import { useToast } from "@/components/admin/ToastProvider";
import { KnowledgeQnA } from "@/data/assistantKnowledge";

const CATEGORY_OPTIONS: Array<NonNullable<KnowledgeQnA["category"]>> = [
  "PORTFOLIO",
  "SERVICES",
  "TIMELINE",
  "PRICING",
  "PAYMENT",
  "ABOUT",
  "CONTACT",
];

export default function AdminAssistantPage() {
  const { showToast } = useToast();
  const [knowledge, setKnowledge] = useState<KnowledgeQnA[]>([]);
  const [initialKnowledge, setInitialKnowledge] = useState<KnowledgeQnA[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [lastSavedAt, setLastSavedAt] = useState<string | null>(null);
  const [itemToDelete, setItemToDelete] = useState<KnowledgeQnA | null>(null);

  const fetchKnowledge = async () => {
    try {
      setIsLoading(true);
      const res = await fetch("/api/admin/assistant");
      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        showToast(err.error || "Failed to load assistant knowledge", "error");
        return;
      }
      const json = await res.json();
      setKnowledge(json.knowledge || []);
      setInitialKnowledge(json.knowledge || []);
    } catch {
      showToast("Failed to load assistant knowledge", "error");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchKnowledge();
  }, []);

  const isDirty =
    JSON.stringify(knowledge) !== JSON.stringify(initialKnowledge);

  const handleUpdateItemById = <K extends keyof KnowledgeQnA>(
    id: string,
    field: K,
    val: KnowledgeQnA[K]
  ) => {
    setKnowledge((prev) =>
      prev.map((item) => (item.id === id ? { ...item, [field]: val } : item))
    );
  };

  const handleAddKeywordById = (id: string, keyword: string) => {
    const clean = keyword.trim().toLowerCase();
    if (!clean) return;
    setKnowledge((prev) =>
      prev.map((item) =>
        item.id === id && !item.keywords.includes(clean)
          ? { ...item, keywords: [...item.keywords, clean] }
          : item
      )
    );
  };

  const handleRemoveKeywordById = (id: string, keyword: string) => {
    setKnowledge((prev) =>
      prev.map((item) =>
        item.id === id
          ? { ...item, keywords: item.keywords.filter((k) => k !== keyword) }
          : item
      )
    );
  };

  const handleAddItem = () => {
    const newItem: KnowledgeQnA = {
      id: `qna-${Date.now()}`,
      question: "New Assistant Question?",
      keywords: ["question", "custom"],
      category: "SERVICES",
      answer: "Verified answer grounded in Samarth's real capabilities and systems.",
    };
    setKnowledge((prev) => [newItem, ...prev]);
  };

  const handleDeleteConfirm = async () => {
    if (!itemToDelete) return;
    setIsDeleting(true);
    try {
      const res = await fetch(
        `/api/admin/assistant?id=${encodeURIComponent(itemToDelete.id)}`,
        { method: "DELETE" }
      );
      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        showToast(err.error || "Failed to delete entry", "error");
        return;
      }

      const deletedId = itemToDelete.id;
      setKnowledge((prev) => prev.filter((k) => k.id !== deletedId));
      setInitialKnowledge((prev) => prev.filter((k) => k.id !== deletedId));
      showToast("Knowledge entry deleted", "info");
      setItemToDelete(null);
    } catch {
      showToast("Failed to delete entry", "error");
    } finally {
      setIsDeleting(false);
    }
  };

  const handleSave = async () => {
    setIsSaving(true);
    try {
      const savedItems: KnowledgeQnA[] = [];
      for (const k of knowledge) {
        const res = await fetch("/api/admin/assistant", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(k),
        });
        if (!res.ok) {
          const err = await res.json().catch(() => ({}));
          showToast(err.error || `Failed to save "${k.question.slice(0, 32)}"`, "error");
          return;
        }
        const json = await res.json();
        savedItems.push(json.item || k);
      }
      setKnowledge(savedItems);
      setInitialKnowledge(savedItems);
      setLastSavedAt(new Date().toLocaleTimeString());
      showToast("Assistant knowledge base updated", "success");
    } catch {
      showToast("Failed to save knowledge", "error");
    } finally {
      setIsSaving(false);
    }
  };

  const handleDiscard = () => {
    setKnowledge(initialKnowledge);
    showToast("Changes reverted", "info");
  };

  const filteredKnowledge = knowledge.filter(
    (k) =>
      k.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
      k.answer.toLowerCase().includes(searchQuery.toLowerCase()) ||
      k.keywords.some((w) => w.toLowerCase().includes(searchQuery.toLowerCase())) ||
      (k.category && k.category.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  return (
    <AdminShell>
      <div className="space-y-6 pb-20">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-400/[0.14]">
          <div>
            <div className="flex items-center gap-2 mb-1.5 font-mono text-xs text-[#6EE7B7] uppercase tracking-wider">
              <MessageSquare size={14} />
              <span>Ask Sam &amp; Telegram Grounding</span>
            </div>
            <div className="flex items-center gap-3 flex-wrap">
              <h1 className="text-2xl sm:text-3xl font-bold text-[#F8FAFC] tracking-tight">
                Knowledge Base Q&amp;A
              </h1>
              <StatusBadge status={isDirty ? "Pending" : "Active"} />
            </div>
            <p className="text-xs sm:text-sm text-[#94A3B8] mt-1 font-mono tabular-nums">
              {knowledge.length} verified entries used by Ask Sam fallback retrieval and Telegram qualification.
            </p>
          </div>

          <button
            type="button"
            onClick={handleAddItem}
            className="px-4 py-2.5 rounded-xl bg-[#6EE7B7] hover:bg-[#34D399] text-[#07090F] font-semibold text-xs font-mono flex items-center gap-1.5 transition-all cursor-pointer min-h-[42px] self-start sm:self-auto"
          >
            <Plus size={15} />
            <span>Add Q&amp;A Pair</span>
          </button>
        </div>

        {/* Search */}
        <div className="relative">
          <Search
            size={15}
            className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#94A3B8]"
          />
          <input
            type="text"
            placeholder="Search questions, answers, keywords, or categories..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[#0E1320] border border-slate-400/[0.14] text-xs font-mono text-[#F8FAFC] placeholder:text-[#94A3B8] focus:outline-none focus:border-[#6EE7B7] focus:ring-2 focus:ring-[#6EE7B7]/20 min-h-[44px]"
          />
        </div>

        {/* Knowledge List */}
        {isLoading ? (
          <div className="p-16 text-center rounded-xl bg-[#0E1320] border border-slate-400/[0.14] text-xs font-mono text-[#94A3B8]">
            Loading knowledge base...
          </div>
        ) : (
          <div className="space-y-4">
            {filteredKnowledge.map((item) => (
              <div
                key={item.id}
                className="p-5 sm:p-6 rounded-xl bg-[#0E1320] border border-slate-400/[0.14] space-y-4"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5 flex-1 min-w-0">
                    <span className="w-6 h-6 rounded-lg bg-[#6EE7B7]/10 text-[#6EE7B7] border border-[#6EE7B7]/30 flex items-center justify-center font-mono text-xs font-bold shrink-0">
                      Q
                    </span>
                    <input
                      type="text"
                      value={item.question}
                      onChange={(e) =>
                        handleUpdateItemById(item.id, "question", e.target.value)
                      }
                      className="w-full text-sm sm:text-base font-semibold text-[#F8FAFC] bg-transparent border-b border-transparent hover:border-slate-400/25 focus:border-[#6EE7B7] focus:outline-none font-mono py-1"
                    />
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <select
                      aria-label="Category"
                      value={item.category || "SERVICES"}
                      onChange={(e) =>
                        handleUpdateItemById(
                          item.id,
                          "category",
                          e.target.value as KnowledgeQnA["category"]
                        )
                      }
                      className="px-2.5 py-1.5 rounded-lg bg-[#07090F] border border-slate-400/[0.14] text-[11px] font-mono text-[#38BDF8] focus:outline-none focus:border-[#6EE7B7]"
                    >
                      {CATEGORY_OPTIONS.map((cat) => (
                        <option key={cat} value={cat}>
                          {cat}
                        </option>
                      ))}
                    </select>

                    <button
                      type="button"
                      onClick={() => setItemToDelete(item)}
                      aria-label={`Delete ${item.question}`}
                      className="p-2 rounded-lg bg-[#07090F] border border-slate-400/[0.14] hover:border-[#F43F5E]/40 hover:bg-[#F43F5E]/10 text-[#94A3B8] hover:text-[#F43F5E] cursor-pointer transition-colors"
                    >
                      <Trash2 size={15} />
                    </button>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-[11px] font-mono text-[#94A3B8] uppercase tracking-wider block">
                    Verified Answer (Grounding Source)
                  </label>
                  <textarea
                    rows={3}
                    value={item.answer}
                    onChange={(e) =>
                      handleUpdateItemById(item.id, "answer", e.target.value)
                    }
                    className="w-full p-3.5 rounded-xl bg-[#07090F] border border-slate-400/[0.14] text-xs text-[#F8FAFC] leading-relaxed focus:outline-none focus:border-[#6EE7B7] focus:ring-2 focus:ring-[#6EE7B7]/20"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-[10px] font-mono text-[#94A3B8] uppercase tracking-wider block">
                    Matching Keywords
                  </label>
                  <div className="flex flex-wrap items-center gap-1.5">
                    {item.keywords.map((kw) => (
                      <span
                        key={kw}
                        className="px-2.5 py-1 rounded-lg bg-[#07090F] border border-slate-400/[0.14] text-[11px] font-mono text-[#38BDF8] flex items-center gap-1.5"
                      >
                        <span>{kw}</span>
                        <button
                          type="button"
                          onClick={() => handleRemoveKeywordById(item.id, kw)}
                          className="text-[#94A3B8] hover:text-[#F43F5E] cursor-pointer"
                        >
                          ×
                        </button>
                      </span>
                    ))}

                    <input
                      type="text"
                      placeholder="+ add keyword"
                      onKeyDown={(e) => {
                        if (e.key === "Enter") {
                          e.preventDefault();
                          handleAddKeywordById(
                            item.id,
                            (e.target as HTMLInputElement).value
                          );
                          (e.target as HTMLInputElement).value = "";
                        }
                      }}
                      className="px-2.5 py-1 rounded-lg bg-[#07090F] border border-dashed border-slate-400/25 text-[11px] font-mono text-[#F8FAFC] placeholder:text-[#94A3B8] focus:outline-none focus:border-[#6EE7B7] w-28"
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        <SaveBar
          isDirty={isDirty}
          isSaving={isSaving}
          lastSavedAt={lastSavedAt}
          onSaveDraft={handleSave}
          onPublish={handleSave}
          onDiscard={handleDiscard}
          publishLabel="Save Knowledge"
        />

        <ConfirmDialog
          isOpen={!!itemToDelete}
          title="Delete Knowledge Item"
          message={`Are you sure you want to delete "${itemToDelete?.question}"?`}
          confirmLabel="Delete"
          confirmVariant="danger"
          isLoading={isDeleting}
          onConfirm={handleDeleteConfirm}
          onCancel={() => setItemToDelete(null)}
        />
      </div>
    </AdminShell>
  );
}
