import type { Metadata } from "next";
import { Inter, Manrope } from "next/font/google";
import { BestChatbot } from "@/components/chat/BestChatbot";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { NewTabLinks } from "@/components/best/NewTabLinks";
import { ScrollProgress } from "@/components/best/ScrollProgress";
import { site } from "@/data/site";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
  weight: ["400", "500", "600", "700", "800"]
});

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
  weight: ["600", "700", "800"]
});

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
    <html lang="en" className={`${inter.variable} ${manrope.variable}`}>
      <body className="bg-band-pink font-sans antialiased">
        <ScrollProgress />
        <NewTabLinks />
        <Navbar />
        <main className="relative isolate">{children}</main>
        <Footer />
        <BestChatbot />
      </body>
    </html>
  );
}
