import type { Metadata } from "next";
import { JetBrains_Mono, Inter } from "next/font/google";
import "./globals.css";
import { TerminalProvider } from "@/context/TerminalContext";

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-mono",
});
const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-sans",
});

export const metadata: Metadata = {
  title: "BIT — Bond Intelligence Terminal",
  description:
    "Analytical terminal for Indian retail corporate bonds. Credit-spread-adjusted fair value, FD equivalence, and risk-adjusted return analysis across 40+ bonds.",
  openGraph: {
    title: "BIT — Bond Intelligence Terminal",
    description:
      "Bloomberg-style terminal for Indian retail corporate bonds. Fair-value, FD equivalence, risk-adjusted yield.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${jetbrainsMono.variable} ${inter.variable}`}>
        <TerminalProvider>{children}</TerminalProvider>
      </body>
    </html>
  );
}
