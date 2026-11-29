import React from "react";
import AnalyticsTracker from "@/components/AnalyticsTracker";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import AskSamAssistant from "@/components/AskSamAssistant";
import { AskSamProvider } from "@/components/AskSamContext";
import { ThemeProvider } from "@/components/ThemeProvider";
import { assistantKnowledgeBase } from "@/data/assistantKnowledge";

export default function PublicLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <ThemeProvider>
      <AskSamProvider>
        <AnalyticsTracker />
        <div className="min-h-screen flex flex-col bg-[var(--canvas)] text-[var(--text-primary)]">
          <Navbar />
          <main className="flex-1 flex flex-col">{children}</main>
          <Footer />
        </div>
        <AskSamAssistant knowledge={assistantKnowledgeBase} />
      </AskSamProvider>
    </ThemeProvider>
  );
}
