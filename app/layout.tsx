import type { Metadata, Viewport } from "next";
import { jetbrainsMono } from "@/lib/fonts";
import "./globals.css";
import SmoothScroll from "@/components/providers/SmoothScroll";
import Cursor from "@/components/ui/Cursor";
import ScrollProgress from "@/components/ui/ScrollProgress";
import Nav from "@/components/ui/Nav";
import Background from "@/components/three/Background";

const SITE_URL = "https://roshanraj.dev";
const NAME = "Roshan Raj M";
const TITLE = "Roshan Raj M — Full-Stack & AI/ML Engineer";
const DESCRIPTION =
  "Full-stack & AI/ML engineer who ships production systems — React, FastAPI, Supabase, Docker and computer vision. Creator of Udaya LMS and the NJ Quotation System.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: TITLE,
    template: "%s — Roshan Raj M",
  },
  description: DESCRIPTION,
  keywords: [
    "Roshan Raj M",
    "Full-Stack Engineer",
    "AI/ML Engineer",
    "React",
    "Next.js",
    "FastAPI",
    "Supabase",
    "Computer Vision",
    "Portfolio",
  ],
  authors: [{ name: NAME }],
  creator: NAME,
  openGraph: {
    type: "website",
    url: SITE_URL,
    title: TITLE,
    description: DESCRIPTION,
    siteName: NAME,
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
  },
  icons: {
    icon: [{ url: "/icon.svg", type: "image/svg+xml" }],
  },
};

export const viewport: Viewport = {
  themeColor: "#06070a",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://api.fontshare.com" />
        <link
          href="https://api.fontshare.com/v2/css?f[]=clash-display@400,500,600,700&f[]=satoshi@400,500,700,900&display=swap"
          rel="stylesheet"
        />
      </head>
      <body
        id="top"
        className={`${jetbrainsMono.variable} grain min-h-screen bg-obsidian font-sans text-fg antialiased`}
      >
        <div className="aurora-field" aria-hidden />
        <Background />
        <ScrollProgress />
        <Cursor />
        <Nav />
        <SmoothScroll>
          <main className="relative z-10">{children}</main>
        </SmoothScroll>
      </body>
    </html>
  );
}
