import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Atlassian Connect-to-Forge Readiness Audit ($750) | UDA Apps",
  description:
    "100% async Atlassian Connect-to-Forge migration audit delivered in 72 business hours. White-label PDF report, blocker audit, and fixed-price rewrite roadmap.",
  openGraph: {
    title: "Atlassian Connect-to-Forge Readiness Audit ($750) | UDA Apps",
    description:
      "Send your atlassian-connect.json via email and get a complete Forge mapping PDF, blocker report, and fixed-price rewrite quote in 72 business hours.",
    url: "https://forge.aabready.com",
    siteName: "UDA Apps — Forge Audits",
    type: "website",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}