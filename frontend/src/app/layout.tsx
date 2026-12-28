import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "CapVigil — Multi-Agent Financial Due Diligence",
  description:
    "Live SEC EDGAR & NSE market ingestion, peer ratio comparisons, 3-agent LangGraph filing analysis, and verified benchmark metrics.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full bg-[#FFFFFF] text-[#474647] flex flex-col">
        {children}
      </body>
    </html>
  );
}
