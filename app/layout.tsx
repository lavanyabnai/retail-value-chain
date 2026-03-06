import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Retail AI Value Chain | BlueNorth AI",
  description:
    "Interactive map of AI & technology use cases across the modern retail enterprise value chain — 35 use cases, 6 domains, 2025 edition.",
  openGraph: {
    title: "Retail AI Value Chain | BlueNorth AI",
    description: "35 AI use cases across the retail enterprise — Merchandising, Pricing, Customer Engagement, Store Ops, Supply Chain & Unified Commerce.",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
