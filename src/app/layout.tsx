import type { Metadata, Viewport } from "next";
import "@fontsource/archivo-black";
import "@fontsource-variable/space-grotesk";
import "./globals.css";
import { ScrollProgress } from "@/components/motion";
import { Analytics } from "@vercel/analytics/next";

const origin = process.env.NEXT_PUBLIC_SITE_URL || "https://khushaldangar.vercel.app";
export const metadata: Metadata = {
  metadataBase: new URL(origin || "http://localhost:3000"),
  title: { default: "Khushal Dangar — Software / AI / Open Source", template: "%s — Khushal Dangar" },
  description: "Khushal Dangar builds software, explores artificial intelligence, and contributes to open-source software.",
  applicationName: "Khushal Dangar Portfolio",
  authors: [{ name: "Khushal Dangar" }],
  ...(origin ? { alternates: { canonical: "/" } } : {}),
  openGraph: { title: "Khushal Dangar — Software / AI / Open Source", description: "Software / AI / Open Source. I build software, explore ideas, and turn projects into products.", type: "website", locale: "en_US", siteName: "Khushal Dangar" },
  twitter: { card: "summary_large_image" },
};
export const viewport: Viewport = { themeColor: "#050505", colorScheme: "dark" };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en" data-scroll-behavior="smooth"><body><a className="skip-link" href="#main">Skip to content</a><ScrollProgress />{children}<Analytics /></body></html>;
}
