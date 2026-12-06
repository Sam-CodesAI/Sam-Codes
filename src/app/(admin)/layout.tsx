import React from "react";
import type { Metadata } from "next";
import AdminClientLayout from "@/components/admin/AdminClientLayout";

export const metadata: Metadata = {
  title: "SAM CODES · COMMAND CENTER",
  description: "Ops & CRM console for Samarth Nimangre",
  robots: {
    index: false,
    follow: false,
  },
};

export default function AdminRootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-[#07090F] text-[#F8FAFC] font-sans antialiased selection:bg-[#6EE7B7]/20 selection:text-[#F8FAFC]">
      <AdminClientLayout>{children}</AdminClientLayout>
    </div>
  );
}
