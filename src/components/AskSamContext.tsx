"use client";

import React, { createContext, useContext, useState, useCallback } from "react";

interface AskSamContextValue {
  isOpen: boolean;
  openAssistant: () => void;
  closeAssistant: () => void;
  toggleAssistant: () => void;
}

const AskSamContext = createContext<AskSamContextValue | null>(null);

export function AskSamProvider({ children }: { children: React.ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);

  const openAssistant = useCallback(() => setIsOpen(true), []);
  const closeAssistant = useCallback(() => setIsOpen(false), []);
  const toggleAssistant = useCallback(() => setIsOpen((prev) => !prev), []);

  return (
    <AskSamContext.Provider
      value={{ isOpen, openAssistant, closeAssistant, toggleAssistant }}
    >
      {children}
    </AskSamContext.Provider>
  );
}

export function useAskSam(): AskSamContextValue {
  const ctx = useContext(AskSamContext);
  if (!ctx) {
    throw new Error("useAskSam must be used within an AskSamProvider");
  }
  return ctx;
}
