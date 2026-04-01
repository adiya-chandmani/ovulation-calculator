import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://www.ovulationcalculator.tools";
const siteName = "Ovulation Calculator";
const description =
  "Free ovulation calculator to estimate fertile days, next period date, and likely ovulation based on your last period and cycle length.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${siteName} | Free Fertile Window & Period Estimator`,
    template: `%s | ${siteName}`,
  },
  description,
  keywords: [
    "ovulation calculator",
    "fertile window calculator",
    "period calculator",
    "when do i ovulate",
    "next period calculator",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: `${siteName} | Free Fertile Window & Period Estimator`,
    description,
    url: siteUrl,
    siteName,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteName} | Free Fertile Window & Period Estimator`,
    description,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable}`}>
      <body>{children}</body>
    </html>
  );
}
