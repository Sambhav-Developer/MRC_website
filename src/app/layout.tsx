import type { Metadata } from "next";
import { Inter, Newsreader } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const newsreader = Newsreader({
  subsets: ["latin"],
  variable: "--font-newsreader",
  style: ["normal", "italic"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "M/s Mahesh Rathi & Co. | Chartered Accountants — Nagpur",
  description:
    "Four decades of independent audit, assurance, banking, PSU, tax and management consultancy from Nagpur. ICAI Firm Reg. No. 105824W · RBI UCN 210708 · C&AG Empanelled 50532.",
  keywords: [
    "Mahesh Rathi & Co",
    "MRC Chartered Accountants",
    "Chartered Accountants Nagpur",
    "Statutory Audit",
    "Concurrent Audit",
    "Internal Audit",
    "PSU Audit",
    "Bank Audit",
    "ICAI 105824W",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${newsreader.variable}`}>
      <body className="min-h-screen bg-cream text-ink font-sans antialiased">
        {children}
      </body>
    </html>
  );
}
