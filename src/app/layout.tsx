import type { Metadata, Viewport } from "next";
import { Geist, JetBrains_Mono } from "next/font/google";
import { CONTACT_CONFIG } from "@/data/socials";
import "./globals.css";

const geist = Geist({
  subsets: ["latin"],
  variable: "--font-geist",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Samarth Nimangre (SAM CODES) — Systems & AI Engineer | Sam-CodesAI",
    template: "%s | SAM CODES",
  },
  description:
    "Samarth Nimangre (SAM CODES) — Systems & AI Engineer building SutraDB v5.6.1 (262× faster filtered hybrid search), TeleFlow v2.0.0 autonomous intake agents, and full-stack platforms under Sam-CodesAI.",
  keywords: [
    "SAM CODES",
    "Sam-CodesAI",
    "Samarth Nimangre",
    "SutraDB",
    "SutraDB v5.6.1",
    "TeleFlow",
    "Systems Engineer",
    "AI Engineer",
    "Vector Search",
    "Rust PyO3 napi-rs",
    "Next.js",
  ],
  authors: [{ name: "Samarth Nimangre", url: "https://sam-codes.vercel.app" }],
  creator: "Samarth Nimangre",
  metadataBase: new URL("https://sam-codes.vercel.app"),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://sam-codes.vercel.app",
    title: "Samarth Nimangre (SAM CODES) — Systems & AI Engineer",
    description:
      "Ideas In. Intelligence Out. Building SutraDB v5.6.1, TeleFlow v2.0.0, and production AI platforms under SAM CODES & Sam-CodesAI.",
    siteName: "SAM CODES",
  },
  twitter: {
    card: "summary_large_image",
    title: "Samarth Nimangre (SAM CODES) — Systems & AI Engineer",
    description:
      "Ideas In. Intelligence Out. Building SutraDB v5.6.1, TeleFlow v2.0.0, and production AI platforms under SAM CODES & Sam-CodesAI.",
    creator: CONTACT_CONFIG.X_HANDLE,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export const viewport: Viewport = {
  themeColor: "#07090F",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": "https://sam-codes.vercel.app/#samarth",
      name: "Samarth Nimangre",
      alternateName: "SAM CODES",
      url: "https://sam-codes.vercel.app",
      jobTitle: "Systems & AI Engineer",
      worksFor: {
        "@type": "Organization",
        name: "Sam-CodesAI",
        url: CONTACT_CONFIG.GITHUB_URL,
      },
      sameAs: [
        CONTACT_CONFIG.GITHUB_URL,
        CONTACT_CONFIG.FREELANCER_URL,
        CONTACT_CONFIG.TELEGRAM_PERSONAL_URL,
        CONTACT_CONFIG.LINKEDIN_URL,
        CONTACT_CONFIG.X_URL,
        CONTACT_CONFIG.INSTAGRAM_URL,
      ],
    },
    {
      "@type": "ProfessionalService",
      "@id": "https://sam-codes.vercel.app/#service",
      name: "Sam-CodesAI",
      url: "https://sam-codes.vercel.app",
      description:
        "Hybrid vector search infrastructure, autonomous intake pipelines, and full-stack Next.js engineering.",
      provider: {
        "@id": "https://sam-codes.vercel.app/#samarth",
      },
      areaServed: "Global",
      availableChannel: {
        "@type": "ServiceChannel",
        serviceUrl: "https://sam-codes.vercel.app/contact",
      },
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`dark ${geist.variable} ${jetbrainsMono.variable}`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-screen bg-[#07090F] text-[#F8FAFC] font-sans antialiased overflow-x-clip">
        {children}
      </body>
    </html>
  );
}
