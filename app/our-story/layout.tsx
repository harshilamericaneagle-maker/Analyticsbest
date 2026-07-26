import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Our Story & Leadership | Pioneers in Payment Ecosystems",
  description: "Discover the journey, mission, executive leadership, and timeline of BEST Financial Technologies.",
  alternates: {
    canonical: "https://bestfinancialtechnologies.com/our-story"
  },
  openGraph: {
    title: "Our Story & Leadership | BEST Financial Technologies",
    description: "Discover the journey, mission, executive leadership, and timeline of BEST Financial Technologies.",
    url: "https://bestfinancialtechnologies.com/our-story"
  }
};

export default function OurStoryLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
