import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact Us | Connect with Payment Specialists",
  description: "Get in touch with BEST Financial Technologies for custom card programs, digital wallets, donation platforms, and POS reporting infrastructure.",
  alternates: {
    canonical: "https://bestfinancialtechnologies.com/contact"
  },
  openGraph: {
    title: "Contact Us | BEST Financial Technologies",
    description: "Get in touch with BEST Financial Technologies to discuss your payment infrastructure goals.",
    url: "https://bestfinancialtechnologies.com/contact"
  }
};

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
