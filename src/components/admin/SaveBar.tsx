"use client";

import React from "react";
import { Save, Eye, Send, RotateCcw, Loader2 } from "lucide-react";

export interface SaveBarProps {
  isDirty: boolean;
  isSaving?: boolean;
  lastSavedAt?: string | null;
  onSaveDraft: () => void;
  onPreview?: () => void;
  onPublish?: () => void;
  onDiscard?: () => void;
  publishLabel?: string;
}

export default function SaveBar({
  isDirty,
  isSaving = false,
  lastSavedAt,
  onSaveDraft,
  onPreview,
  onPublish,
  onDiscard,
  publishLabel = "Save Changes",
}: SaveBarProps) {
  return (
    <div className="fixed bottom-16 lg:bottom-4 left-0 right-0 z-40 px-4 pointer-events-none">
      <div className="max-w-4xl mx-auto pointer-events-auto">
        <div className="p-3 sm:p-4 rounded-xl bg-[#0E1320]/95 border border-slate-400/[0.18] backdrop-blur-xl shadow-2xl flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 text-xs font-mono">
            <span
              className={`w-2 h-2 rounded-full ${
                isDirty ? "bg-[#F59E0B] animate-pulse" : "bg-[#6EE7B7]"
              }`}
            />
            <span className="text-[#F8FAFC]">
              {isDirty ? "Unsaved changes" : "All changes saved"}
            </span>
            {lastSavedAt && (
              <span className="hidden sm:inline text-[#94A3B8] text-[11px] tabular-nums">
                · {lastSavedAt}
              </span>
            )}
          </div>

          <div className="flex items-center gap-2 ml-auto">
            {isDirty && onDiscard && (
              <button
                type="button"
                onClick={onDiscard}
                disabled={isSaving}
                className="px-3.5 py-2 rounded-xl bg-[#07090F] hover:bg-white/[0.06] border border-slate-400/[0.14] text-[#94A3B8] hover:text-[#F8FAFC] text-xs font-mono transition-colors flex items-center gap-1.5 cursor-pointer min-h-[42px]"
              >
                <RotateCcw size={13} />
                <span className="hidden sm:inline">Discard</span>
              </button>
            )}

            {onPreview && (
              <button
                type="button"
                onClick={onPreview}
                disabled={isSaving}
                className="px-3.5 py-2 rounded-xl bg-[#07090F] hover:bg-white/[0.06] border border-slate-400/[0.14] text-[#94A3B8] hover:text-[#F8FAFC] text-xs font-mono transition-colors flex items-center gap-1.5 cursor-pointer min-h-[42px]"
              >
                <Eye size={13} className="text-[#38BDF8]" />
                <span>Preview</span>
              </button>
            )}

            <button
              type="button"
              onClick={onSaveDraft}
              disabled={isSaving}
              className="px-4 py-2 rounded-xl bg-white/[0.06] hover:bg-white/[0.12] border border-slate-400/[0.14] text-[#F8FAFC] text-xs font-mono transition-colors flex items-center gap-1.5 cursor-pointer min-h-[42px]"
            >
              {isSaving ? (
                <Loader2 size={13} className="animate-spin text-[#6EE7B7]" />
              ) : (
                <Save size={13} className="text-[#6EE7B7]" />
              )}
              <span>Save Draft</span>
            </button>

            {onPublish && (
              <button
                type="button"
                onClick={onPublish}
                disabled={isSaving}
                className="px-5 py-2 rounded-xl bg-[#6EE7B7] hover:bg-[#34D399] text-[#07090F] font-semibold text-xs font-mono transition-all flex items-center gap-1.5 cursor-pointer min-h-[42px]"
              >
                <Send size={13} />
                <span>{publishLabel}</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
