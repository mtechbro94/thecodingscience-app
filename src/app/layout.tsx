import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, JetBrains_Mono, Nunito } from "next/font/google";
import "./globals.css";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { ServiceWorker } from "@/components/ServiceWorker";

export const viewport: Viewport = { themeColor: "#1946df" };

// Self-hosted at build time by next/font (no requests to Google at runtime).
const heading = Bricolage_Grotesque({ subsets: ["latin"], weight: ["600", "700", "800"], variable: "--font-heading", display: "swap" });
const body = Nunito({ subsets: ["latin"], weight: ["400", "600", "700", "800", "900"], variable: "--font-body", display: "swap" });
const mono = JetBrains_Mono({ subsets: ["latin"], weight: ["400", "600"], variable: "--font-code", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"),
  title: { default: "The Coding Science: Coding & AI for Grades 5–12", template: "%s · The Coding Science" },
  description:
    "Animated, hands-on courses in coding, problem solving, Python, machine learning, deep learning and agentic AI for students in grades 5 to 12, with verifiable certificates.",
  openGraph: { siteName: "The Coding Science", type: "website", locale: "en_IN" },
  applicationName: "The Coding Science",
  appleWebApp: { capable: true, title: "Coding Science", statusBarStyle: "default" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${heading.variable} ${body.variable} ${mono.variable}`}>
      <body className="flex min-h-screen flex-col">
        <SiteHeader />
        <main className="flex-1">{children}</main>
        <SiteFooter />
        <ServiceWorker />
      </body>
    </html>
  );
}
