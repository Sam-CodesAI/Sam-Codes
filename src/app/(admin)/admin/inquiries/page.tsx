"use client";

import React, { useEffect, useState, useMemo } from "react";
import { useSearchParams } from "next/navigation";
import {
  Inbox,
  Search,
  Clock,
  CheckCircle2,
  Trash2,
  ChevronRight,
  Send,
  FileEdit,
  Save,
  Loader2,
  X,
} from "lucide-react";
import AdminShell from "@/components/admin/AdminShell";
import StatusBadge from "@/components/admin/StatusBadge";
import ConfirmDialog from "@/components/admin/ConfirmDialog";
import { useToast } from "@/components/admin/ToastProvider";
import { Inquiry } from "@/lib/data-service";

const STATUS_OPTIONS: Inquiry["status"][] = [
  "NEW",
  "CONTACTED",
  "DISCUSSING",
  "PROPOSAL",
  "WON",
  "LOST",
  "ARCHIVED",
];

function InquiriesContent() {
  const searchParams = useSearchParams();
  const highlightedId = searchParams.get("id");
  const { showToast } = useToast();

  const [inquiries, setInquiries] = useState<Inquiry[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState<string>("ALL");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedInquiry, setSelectedInquiry] = useState<Inquiry | null>(null);
  const [editingNotes, setEditingNotes] = useState("");
  const [isSavingNotes, setIsSavingNotes] = useState(false);
  const [inquiryToDelete, setInquiryToDelete] = useState<Inquiry | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);
  const [pendingSwitchInquiry, setPendingSwitchInquiry] = useState<Inquiry | null>(null);

  const hasUnsavedNotes =
    selectedInquiry !== null &&
    editingNotes !== (selectedInquiry.privateNotes || "");

  const fetchInquiries = async () => {
    try {
      setIsLoading(true);
      const res = await fetch("/api/admin/inquiries");
      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        showToast(err.error || "Failed to load inquiries", "error");
        return;
      }

      const data = await res.json();
      const inqs: Inquiry[] = data.inquiries || [];
      setInquiries(inqs);

      if (highlightedId) {
        const match = inqs.find((i) => i.id === highlightedId);
        if (match) {
          setSelectedInquiry(match);
          setEditingNotes(match.privateNotes || "");
        }
      } else if (inqs.length > 0 && !selectedInquiry && window.innerWidth >= 1024) {
        setSelectedInquiry(inqs[0]);
        setEditingNotes(inqs[0].privateNotes || "");
      }
    } catch {
      showToast("Failed to load inquiries", "error");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchInquiries();
  }, [highlightedId]);

  const applySelectedInquiry = (inq: Inquiry) => {
    setSelectedInquiry(inq);
    setEditingNotes(inq.privateNotes || "");
  };

  const handleSelectInquiry = (inq: Inquiry) => {
    if (selectedInquiry?.id === inq.id) return;
    if (hasUnsavedNotes) {
      setPendingSwitchInquiry(inq);
      return;
    }
    applySelectedInquiry(inq);
  };

  const handleUpdateStatus = async (status: Inquiry["status"]) => {
    if (!selectedInquiry) return;
    try {
      const res = await fetch("/api/admin/inquiries", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          id: selectedInquiry.id,
          status,
        }),
      });

      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        showToast(err.error || "Failed to update status", "error");
        return;
      }

      setInquiries((prev) =>
        prev.map((i) => (i.id === selectedInquiry.id ? { ...i, status } : i))
      );
      setSelectedInquiry((prev) => (prev ? { ...prev, status } : null));
      showToast(`Status updated to ${status}`, "success");
    } catch {
      showToast("Failed to update status", "error");
    }
  };

  const handleSaveNotes = async () => {
    if (!selectedInquiry) return;
    setIsSavingNotes(true);
    try {
      const res = await fetch("/api/admin/inquiries", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          id: selectedInquiry.id,
          status: selectedInquiry.status,
          notes: editingNotes,
        }),
      });

      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        showToast(err.error || "Failed to save note", "error");
        return;
      }

      setInquiries((prev) =>
        prev.map((i) =>
          i.id === selectedInquiry.id ? { ...i, privateNotes: editingNotes } : i
        )
      );
      setSelectedInquiry((prev) =>
        prev ? { ...prev, privateNotes: editingNotes } : null
      );
      showToast("Private note saved", "success");
    } catch {
      showToast("Failed to save note", "error");
    } finally {
      setIsSavingNotes(false);
    }
  };

  const handleDeleteConfirm = async () => {
    if (!inquiryToDelete) return;
    setIsDeleting(true);
    try {
      const res = await fetch(
        `/api/admin/inquiries?id=${encodeURIComponent(inquiryToDelete.id)}`,
        { method: "DELETE" }
      );

      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        showToast(err.error || "Failed to delete inquiry", "error");
        return;
      }

      setInquiries((prev) => prev.filter((i) => i.id !== inquiryToDelete.id));
      if (selectedInquiry?.id === inquiryToDelete.id) {
        setSelectedInquiry(null);
        setEditingNotes("");
      }
      showToast("Inquiry deleted", "info");
      setInquiryToDelete(null);
    } catch {
      showToast("Failed to delete inquiry", "error");
    } finally {
      setIsDeleting(false);
    }
  };

  const filteredInquiries = useMemo(() => {
    return inquiries.filter((inq) => {
      const matchesSearch =
        inq.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (inq.email && inq.email.toLowerCase().includes(searchQuery.toLowerCase())) ||
        inq.message.toLowerCase().includes(searchQuery.toLowerCase()) ||
        inq.serviceRequested.toLowerCase().includes(searchQuery.toLowerCase());

      const matchesStatus =
        statusFilter === "ALL" ? true : inq.status === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [inquiries, searchQuery, statusFilter]);

  return (
    <AdminShell>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-400/[0.14]">
          <div>
            <div className="flex items-center gap-2 mb-1.5 font-mono text-xs text-[#6EE7B7] uppercase tracking-wider">
              <Inbox size={14} />
              <span>Inbound Leads Pipeline</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold text-[#F8FAFC] tracking-tight">
              Client Inquiries
            </h1>
            <p className="text-xs sm:text-sm text-[#94A3B8] mt-1 font-mono">
              Triage inquiries, manage pipeline stages, and record private deal notes.
            </p>
          </div>

          <div className="text-xs font-mono px-3 py-1.5 rounded-xl bg-[#0E1320] border border-slate-400/[0.14] text-[#F8FAFC] self-start sm:self-auto tabular-nums">
            {inquiries.length} Total · {inquiries.filter((i) => i.status === "NEW").length} New
          </div>
        </div>

        {/* Filter Controls */}
        <div className="flex flex-col gap-3">
          <div className="relative">
            <Search
              size={15}
              className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#94A3B8]"
            />
            <input
              type="text"
              placeholder="Search by client name, email, or brief..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[#0E1320] border border-slate-400/[0.14] text-xs font-mono text-[#F8FAFC] placeholder:text-[#94A3B8] focus:outline-none focus:border-[#6EE7B7] focus:ring-2 focus:ring-[#6EE7B7]/20 min-h-[44px]"
            />
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            {["ALL", ...STATUS_OPTIONS].map((status) => (
              <button
                key={status}
                type="button"
                onClick={() => setStatusFilter(status)}
                className={`px-3 py-1.5 rounded-xl text-[11px] font-mono transition-all cursor-pointer min-h-[36px] border ${
                  statusFilter === status
                    ? "bg-[#6EE7B7]/12 text-[#6EE7B7] border-[#6EE7B7]/40 font-semibold"
                    : "bg-[#0E1320] text-[#94A3B8] hover:text-[#F8FAFC] border-slate-400/[0.14]"
                }`}
              >
                {status}
              </button>
            ))}
          </div>
        </div>

        {/* Split-Pane Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* List Column */}
          <div
            className={`space-y-3 lg:col-span-5 ${
              selectedInquiry ? "hidden lg:block" : "block"
            }`}
          >
            {isLoading ? (
              <div className="p-8 text-center rounded-xl bg-[#0E1320] border border-slate-400/[0.14] text-xs font-mono text-[#94A3B8]">
                Loading inquiries...
              </div>
            ) : filteredInquiries.length > 0 ? (
              filteredInquiries.map((inq) => {
                const isSelected = selectedInquiry?.id === inq.id;
                return (
                  <button
                    key={inq.id}
                    type="button"
                    onClick={() => handleSelectInquiry(inq)}
                    className={`w-full text-left p-4 rounded-xl border transition-all cursor-pointer ${
                      isSelected
                        ? "bg-[#0E1320] border-[#6EE7B7]/50 ring-1 ring-[#6EE7B7]/20"
                        : "bg-[#0E1320] hover:bg-[#131A2B] border-slate-400/[0.14]"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <div className="flex items-center gap-2 min-w-0">
                        <StatusBadge status={inq.status} />
                        <span className="font-semibold text-sm text-[#F8FAFC] truncate">
                          {inq.name}
                        </span>
                      </div>
                      <span className="text-[10px] font-mono text-[#94A3B8] tabular-nums shrink-0">
                        {new Date(inq.createdAt).toLocaleDateString()}
                      </span>
                    </div>

                    <div className="text-xs font-mono text-[#38BDF8] mb-1 truncate">
                      {inq.serviceRequested}
                    </div>

                    <p className="text-xs text-[#94A3B8] line-clamp-2 leading-relaxed">
                      {inq.message}
                    </p>

                    {inq.privateNotes && (
                      <div className="mt-2 text-[10px] font-mono text-[#F59E0B] truncate">
                        Note: {inq.privateNotes}
                      </div>
                    )}
                  </button>
                );
              })
            ) : (
              <div className="p-10 text-center rounded-xl bg-[#0E1320] border border-slate-400/[0.14]">
                <CheckCircle2 size={24} className="text-[#6EE7B7] mx-auto mb-2" />
                <p className="text-xs font-mono text-[#94A3B8]">
                  No inquiries found matching criteria.
                </p>
              </div>
            )}
          </div>

          {/* Detail Inspector */}
          <div
            className={`lg:col-span-7 ${
              selectedInquiry ? "block" : "hidden lg:block"
            }`}
          >
            {selectedInquiry ? (
              <div className="p-5 sm:p-6 rounded-xl bg-[#0E1320] border border-slate-400/[0.14] space-y-6">
                <div className="lg:hidden flex items-center justify-between pb-3 border-b border-slate-400/[0.14]">
                  <button
                    type="button"
                    onClick={() => setSelectedInquiry(null)}
                    className="text-xs font-mono text-[#6EE7B7] flex items-center gap-1 cursor-pointer min-h-[40px]"
                  >
                    <ChevronRight size={14} className="rotate-180" />
                    <span>Back to list</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setSelectedInquiry(null)}
                    aria-label="Close details"
                    className="p-1.5 text-[#94A3B8] hover:text-[#F8FAFC] cursor-pointer"
                  >
                    <X size={16} />
                  </button>
                </div>

                {/* Header */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-400/[0.14]">
                  <div className="min-w-0">
                    <div className="flex items-center gap-2.5 flex-wrap mb-1">
                      <h2 className="text-lg sm:text-xl font-bold text-[#F8FAFC]">
                        {selectedInquiry.name}
                      </h2>
                      <StatusBadge status={selectedInquiry.status} />
                    </div>
                    <div className="text-xs font-mono text-[#94A3B8] flex items-center gap-2 tabular-nums">
                      <Clock size={12} />
                      <span>{new Date(selectedInquiry.createdAt).toLocaleString()}</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    {selectedInquiry.email && (
                      <a
                        href={`mailto:${selectedInquiry.email}?subject=Regarding your project inquiry — SAM CODES&body=Hi ${selectedInquiry.name},%0D%0A%0D%0AThank you for reaching out regarding ${selectedInquiry.serviceRequested}.`}
                        className="px-3.5 py-2 rounded-xl bg-[#6EE7B7] hover:bg-[#34D399] text-[#07090F] font-semibold text-xs font-mono flex items-center gap-1.5 transition-colors cursor-pointer min-h-[42px]"
                      >
                        <Send size={13} />
                        <span>Reply Email</span>
                      </a>
                    )}

                    <button
                      type="button"
                      onClick={() => setInquiryToDelete(selectedInquiry)}
                      aria-label="Delete inquiry"
                      className="p-2.5 rounded-xl bg-[#07090F] hover:bg-[#F43F5E]/15 border border-slate-400/[0.14] hover:border-[#F43F5E]/35 text-[#94A3B8] hover:text-[#F43F5E] transition-colors cursor-pointer min-h-[42px] min-w-[42px] flex items-center justify-center"
                    >
                      <Trash2 size={15} />
                    </button>
                  </div>
                </div>

                {/* Contact & Track */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 font-mono text-xs">
                  <div className="p-3.5 rounded-xl bg-[#07090F] border border-slate-400/[0.14]">
                    <span className="text-[10px] text-[#94A3B8] uppercase tracking-wider block mb-1">
                      Service Requested
                    </span>
                    <span className="text-[#38BDF8] font-semibold">
                      {selectedInquiry.serviceRequested}
                    </span>
                  </div>

                  <div className="p-3.5 rounded-xl bg-[#07090F] border border-slate-400/[0.14]">
                    <span className="text-[10px] text-[#94A3B8] uppercase tracking-wider block mb-1">
                      Client Contact
                    </span>
                    <span className="text-[#F8FAFC] break-all">
                      {selectedInquiry.contactMethod || selectedInquiry.email || "Not specified"}
                    </span>
                  </div>
                </div>

                {/* Brief */}
                <div className="space-y-2">
                  <div className="text-xs font-mono text-[#94A3B8] uppercase tracking-wider">
                    Project Brief
                  </div>
                  <div className="p-4 rounded-xl bg-[#07090F] border border-slate-400/[0.14] text-xs sm:text-sm text-[#F8FAFC] leading-relaxed whitespace-pre-wrap break-words">
                    {selectedInquiry.message}
                  </div>
                </div>

                {/* Pipeline Stage */}
                <div className="space-y-2 pt-2 border-t border-slate-400/[0.14]">
                  <div className="text-xs font-mono text-[#94A3B8] uppercase tracking-wider">
                    Pipeline Stage
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {STATUS_OPTIONS.map((st) => (
                      <button
                        key={st}
                        type="button"
                        onClick={() => handleUpdateStatus(st)}
                        className={`px-3 py-1.5 rounded-xl text-xs font-mono transition-all cursor-pointer min-h-[38px] border ${
                          selectedInquiry.status === st
                            ? "bg-[#6EE7B7]/12 text-[#6EE7B7] border-[#6EE7B7]/40 font-semibold"
                            : "bg-[#07090F] text-[#94A3B8] hover:text-[#F8FAFC] border-slate-400/[0.14]"
                        }`}
                      >
                        {st}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Private Notes */}
                <div className="space-y-2 pt-2 border-t border-slate-400/[0.14]">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-mono text-[#94A3B8] uppercase tracking-wider flex items-center gap-1.5">
                      <FileEdit size={13} className="text-[#F59E0B]" />
                      <span>
                        Private Notes{hasUnsavedNotes ? " · Unsaved" : ""}
                      </span>
                    </span>
                    <button
                      type="button"
                      onClick={handleSaveNotes}
                      disabled={isSavingNotes}
                      className="px-3.5 py-1.5 rounded-xl bg-[#6EE7B7] hover:bg-[#34D399] text-[#07090F] font-semibold text-xs font-mono flex items-center gap-1.5 cursor-pointer min-h-[38px] disabled:opacity-60"
                    >
                      {isSavingNotes ? (
                        <Loader2 size={12} className="animate-spin" />
                      ) : (
                        <Save size={12} />
                      )}
                      <span>Save Note</span>
                    </button>
                  </div>

                  <textarea
                    rows={4}
                    value={editingNotes}
                    onChange={(e) => setEditingNotes(e.target.value)}
                    placeholder="Add deal notes, quoted scope, or follow-up links..."
                    className="w-full p-3.5 rounded-xl bg-[#07090F] border border-slate-400/[0.14] text-xs font-mono text-[#F8FAFC] placeholder:text-slate-600 focus:outline-none focus:border-[#6EE7B7] focus:ring-2 focus:ring-[#6EE7B7]/20"
                  />
                </div>
              </div>
            ) : (
              <div className="p-16 text-center rounded-xl bg-[#0E1320] border border-slate-400/[0.14] text-xs font-mono text-[#94A3B8] space-y-2">
                <Inbox size={28} className="mx-auto text-[#94A3B8] mb-2 opacity-60" />
                <p>Select an inquiry from the list to inspect details and update status.</p>
              </div>
            )}
          </div>
        </div>

        <ConfirmDialog
          isOpen={!!inquiryToDelete}
          title="Delete Inquiry"
          message={`Are you sure you want to delete the inquiry from ${inquiryToDelete?.name}? This cannot be undone.`}
          confirmLabel="Delete"
          confirmVariant="danger"
          isLoading={isDeleting}
          onConfirm={handleDeleteConfirm}
          onCancel={() => setInquiryToDelete(null)}
        />

        <ConfirmDialog
          isOpen={!!pendingSwitchInquiry}
          title="Discard Unsaved Notes?"
          message={`You have unsaved notes on ${selectedInquiry?.name}. Switch to ${pendingSwitchInquiry?.name} anyway?`}
          confirmLabel="Discard & Switch"
          confirmVariant="danger"
          onConfirm={() => {
            if (pendingSwitchInquiry) {
              applySelectedInquiry(pendingSwitchInquiry);
            }
            setPendingSwitchInquiry(null);
          }}
          onCancel={() => setPendingSwitchInquiry(null)}
        />
      </div>
    </AdminShell>
  );
}

export default function AdminInquiriesPage() {
  return (
    <React.Suspense
      fallback={
        <div className="p-16 text-center text-xs font-mono text-[#94A3B8]">
          Loading inquiries pipeline...
        </div>
      }
    >
      <InquiriesContent />
    </React.Suspense>
  );
}
