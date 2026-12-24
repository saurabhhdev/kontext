import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Kontext — Your Conversations. Your Context. Any AI.",
  description:
    "Import public AI conversations from ChatGPT or Claude and export clean, structured, continuation-ready context for any AI.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-[#f6f6f4] text-[#0b1120] antialiased">
        {children}
      </body>
    </html>
  );
}
