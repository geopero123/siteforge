import type { Metadata, Viewport } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import "./globals.css";
const title = "SiteForge — Find what breaks in your website and code";
const description =
  "Real-browser website audits and full GitHub repository scans. Every finding comes with evidence, a location and a fix.";
export const metadata: Metadata = {
  // Social cards need absolute image URLs.
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_APP_URL || "https://siteforge.madebygio.dev",
  ),
  title: { default: title, template: "%s · SiteForge" },
  description,
  openGraph: { type: "website", siteName: "SiteForge", title, description },
  twitter: { card: "summary_large_image", title, description },
};
export const viewport: Viewport = {
  themeColor: "#0a1f4f",
  colorScheme: "dark",
};
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${GeistSans.variable} ${GeistMono.variable}`}>
      <body>{children}</body>
    </html>
  );
}
