import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Shopify Product Photo SEO Optimizer",
  description: "Optimize product photos for search and conversion. Analyze Shopify product images for alt-text, file naming, and compression SEO opportunities."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="d41c3d25-aab2-4ca9-81cc-ef0dcf8ae10f"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  );
}
