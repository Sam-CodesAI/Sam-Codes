"use client";

import React, { useEffect } from "react";
import { AlertTriangle, CheckCircle2, X } from "lucide-react";

export interface ConfirmDialogProps {
  isOpen: boolean;
  title: string;
  message: string;
  confirmLabel?: string;
  cancelLabel?: string;
  isDestructive?: boolean;
  confirmVariant?: "danger" | "primary";
  isLoading?: boolean;
  onConfirm: () => void;
  onCancel: () => void;
}

export default function ConfirmDialog({
  isOpen,
  title,
  message,
  confirmLabel = "Confirm",
  cancelLabel = "Cancel",
  isDestructive = false,
  confirmVariant,
  isLoading = false,
  onConfirm,
  onCancel,
}: ConfirmDialogProps) {
  useEffect(() => {
    if (!isOpen || isLoading) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onCancel();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, isLoading, onCancel]);

  if (!isOpen) return null;

  const isDanger = isDestructive || confirmVariant === "danger";
  const loadingText = isDanger ? "Deleting..." : "Processing...";

  return (
    <div
      role="dialog"
      aria-modal="true"
      onClick={() => {
        if (!isLoading) onCancel();
      }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#07090F]/85 backdrop-blur-sm"
    >
      <div
        className="relative w-full max-w-md rounded-xl bg-[#0E1320] border border-slate-400/[0.18] p-6 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onCancel}
          disabled={isLoading}
          aria-label="Close dialog"
          className="absolute top-4 right-4 p-2 rounded-lg hover:bg-white/10 text-[#94A3B8] hover:text-[#F8FAFC] transition-colors cursor-pointer disabled:opacity-50"
        >
          <X size={16} />
        </button>

        <div className="flex items-center gap-3 mb-3 pr-8">
          <div
            className={`p-2.5 rounded-xl border ${
              isDanger
                ? "bg-[#F43F5E]/10 border-[#F43F5E]/30 text-[#F43F5E]"
                : "bg-[#6EE7B7]/10 border-[#6EE7B7]/30 text-[#6EE7B7]"
            }`}
          >
            {isDanger ? <AlertTriangle size={18} /> : <CheckCircle2 size={18} />}
          </div>
          <h3 className="text-base font-bold text-[#F8FAFC]">{title}</h3>
        </div>

        <p className="text-xs text-[#94A3B8] leading-relaxed mb-6 font-mono">
          {message}
        </p>

        <div className="flex items-center justify-end gap-2.5">
          <button
            type="button"
            onClick={onCancel}
            disabled={isLoading}
            className="px-4 py-2 rounded-xl bg-[#07090F] hover:bg-white/[0.06] border border-slate-400/[0.14] text-[#94A3B8] hover:text-[#F8FAFC] text-xs font-mono transition-colors cursor-pointer min-h-[44px] disabled:opacity-50"
          >
            {cancelLabel}
          </button>
          <button
            type="button"
            onClick={onConfirm}
            disabled={isLoading}
            className={`px-5 py-2 rounded-xl text-xs font-mono font-bold transition-all cursor-pointer min-h-[44px] disabled:opacity-50 ${
              isDanger
                ? "bg-[#F43F5E] hover:bg-[#E11D48] text-white"
                : "bg-[#6EE7B7] hover:bg-[#34D399] text-[#07090F]"
            }`}
          >
            {isLoading ? loadingText : confirmLabel}
          </button>
        </div>
      </div>
    </div>
  );
}
