import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Samarth Nimangre (SAM CODES) — Systems & AI Engineer | Sam-CodesAI",
    template: "%s | SAM CODES",
  },
  description:
    "Samarth Nimangre (SAM CODES) — Systems & AI Engineer building sub-millisecond search infrastructure (SutraDB v5.5.0) and autonomous intake pipelines (TeleFlow) under Sam-CodesAI.",
  keywords: [
    "SAM CODES",
    "Sam-CodesAI",
    "Samarth Nimangre",
    "SutraDB",
    "TeleFlow",
    "Systems Engineer",
    "AI Engineer",
    "Vector Search",
    "Rust PyO3",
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
      "Building sub-millisecond search infrastructure and autonomous intake pipelines under SAM CODES & Sam-CodesAI.",
    siteName: "SAM CODES",
  },
  twitter: {
    card: "summary_large_image",
    title: "Samarth Nimangre (SAM CODES) — Systems & AI Engineer",
    description:
      "Building sub-millisecond search infrastructure and autonomous intake pipelines under SAM CODES & Sam-CodesAI.",
    creator: "@Sam_CodeAI",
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
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#F7F7F5" },
    { media: "(prefers-color-scheme: dark)", color: "#0B0C0E" },
  ],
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
      "name": "Samarth Nimangre",
      "alternateName": "SAM CODES",
      "url": "https://sam-codes.vercel.app",
      "jobTitle": "Systems & AI Engineer",
      "worksFor": {
        "@type": "Organization",
        "name": "Sam-CodesAI",
        "url": "https://github.com/Sam-CodesAI",
      },
      "sameAs": [
        "https://github.com/Sam-CodesAI",
        "https://www.freelancer.com/u/samcodesai",
        "https://t.me/Samarth1306",
        "https://www.linkedin.com/in/sam-codesai",
        "https://x.com/Sam_CodeAI",
      ],
    },
    {
      "@type": "ProfessionalService",
      "@id": "https://sam-codes.vercel.app/#service",
      "name": "Sam-CodesAI",
      "url": "https://sam-codes.vercel.app",
      "description":
        "Sub-millisecond hybrid search infrastructure, autonomous intake pipelines, and production web systems.",
      "provider": {
        "@id": "https://sam-codes.vercel.app/#samarth",
      },
      "areaServed": "Global",
      "availableChannel": {
        "@type": "ServiceChannel",
        "serviceUrl": "https://sam-codes.vercel.app/contact",
      },
    },
  ],
};

// Blocking inline script prevents any light/dark hydration flicker on first paint.
const THEME_INIT_SCRIPT = `(function(){try{var t=localStorage.getItem('sam-codes-theme');if(t==='dark'){document.documentElement.classList.add('dark');}else{document.documentElement.classList.remove('dark');}}catch(e){}})();`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-screen antialiased overflow-x-clip">
        {children}
      </body>
    </html>
  );
}
