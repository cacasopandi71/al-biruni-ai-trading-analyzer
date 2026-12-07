import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Al-Biruni AI Trading Analyzer",
  description: "Intelligent Gold Market Analysis — XAUUSD market intelligence dashboard.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="id"><body>{children}</body></html>;
}