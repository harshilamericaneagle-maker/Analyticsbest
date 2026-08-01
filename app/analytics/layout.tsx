import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Client Analytics Portal | Best Financial Technologies",
  description: "Executive website analytics portal for Best Financial Technologies",
  robots: {
    index: false,
    follow: false
  }
};

export default function AnalyticsLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-surface font-sans text-ink antialiased">
      {children}
    </div>
  );
}
