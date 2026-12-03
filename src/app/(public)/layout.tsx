import React from "react";
import AnalyticsTracker from "@/components/AnalyticsTracker";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import AskSamAssistant from "@/components/AskSamAssistant";
import BootSequence from "@/components/BootSequence";
import { AskSamProvider } from "@/components/AskSamContext";
import { assistantKnowledgeBase } from "@/data/assistantKnowledge";

export default function PublicLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <AskSamProvider>
      <AnalyticsTracker />
      <BootSequence />

      {/* Lightweight Pure-CSS Midnight Indigo Grid + Soft Ice Mint / Glacier Cyan Glow */}
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
        <div className="absolute inset-0 midnight-grid-bg opacity-70" />
        <div className="absolute -top-40 left-[10%] w-[520px] h-[520px] rounded-full aurora-mint blur-3xl" />
        <div className="absolute top-[42%] -right-28 w-[480px] h-[480px] rounded-full aurora-cyan blur-3xl" />
      </div>

      <div className="relative z-10 min-h-screen flex flex-col text-[#F8FAFC]">
        <Navbar />
        <main className="flex-1 flex flex-col">{children}</main>
        <Footer />
      </div>

      <AskSamAssistant knowledge={assistantKnowledgeBase} />
    </AskSamProvider>
  );
}
