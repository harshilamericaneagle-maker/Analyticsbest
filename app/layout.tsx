import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { NewTabLinks } from "@/components/best/NewTabLinks";
import { ScrollProgress } from "@/components/best/ScrollProgress";
import { site } from "@/data/site";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} | Modern Payment Ecosystems`,
    template: `%s | ${site.name}`
  },
  description: site.description,
  keywords: [
    "embedded payments",
    "custom card programs",
    "digital wallets",
    "donation platforms",
    "POS reporting systems",
    "payment infrastructure",
    "CAMS compliance"
  ],
  openGraph: {
    title: `${site.name} | Modern Payment Ecosystems`,
    description: site.description,
    url: site.url,
    siteName: site.name,
    type: "website"
  }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="font-sans antialiased">
        <ScrollProgress />
        <NewTabLinks />
        <Navbar />
        <main className="pt-20">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
