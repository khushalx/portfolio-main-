import type { Metadata, Viewport } from "next";
import "@fontsource-variable/bodoni-moda";
import "@fontsource/barlow-condensed/800-italic.css";
import "@fontsource/barlow-condensed/600.css";
import "@fontsource-variable/space-grotesk";
import "./globals.css";
import { ScrollProgress } from "@/components/motion";
import { Analytics } from "@vercel/analytics/next";

const origin = process.env.NEXT_PUBLIC_SITE_URL || "https://khushaldangar.vercel.app";
export const metadata: Metadata = {
  metadataBase: new URL(origin),
  title: { default: "Khushal Dangar — Software / AI / Open Source", template: "%s — Khushal Dangar" },
  description: "Software developer, CS & AI student, and open-source contributor. Explore projects, developer tools, and merged contributions by Khushal Dangar.",
  applicationName: "Khushal Dangar Portfolio",
  authors: [{ name: "Khushal Dangar" }],
  ...(origin ? { alternates: { canonical: "/" } } : {}),
  openGraph: { title: "Khushal Dangar — Software / AI / Open Source", description: "Useful software. Thoughtful interfaces. Built in the open.", type: "website", locale: "en_US", siteName: "Khushal Dangar" },
  twitter: { card: "summary_large_image" },
};
export const viewport: Viewport = { themeColor: "#050505", colorScheme: "dark" };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en" data-scroll-behavior="smooth"><body><a className="skip-link" href="#main">Skip to content</a><ScrollProgress />{children}<Analytics /></body></html>;
}
