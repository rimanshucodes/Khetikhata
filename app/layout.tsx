import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "KhetKhata - Your Farm's Financial Co-Pilot",
  description: "Hackathon-Optimized Farm Financial Intelligence Platform. Know your costs. Predict your next season. Farm smarter.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-[#f8f6f0] text-gray-900 antialiased selection:bg-farm-200 selection:text-farm-900 pb-16 md:pb-0">
        {children}
      </body>
    </html>
  );
}
