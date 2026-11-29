import type { Metadata } from "next";
import React from "react";

export const metadata: Metadata = {
  title: "Dokumentko AI Checkout Optimization Demo",
  robots: {
    index: false,
    follow: false,
  },
};

export default function DokumentkoDemoLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
