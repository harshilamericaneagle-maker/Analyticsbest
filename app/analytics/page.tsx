import { redirect } from "next/navigation";
import { getServerSession } from "@/lib/analytics-auth";
import { AnalyticsDashboardClient } from "./AnalyticsDashboardClient";

export default async function AnalyticsPage() {
  const session = await getServerSession();

  if (!session.authenticated) {
    redirect("/analytics/login");
  }

  return <AnalyticsDashboardClient initialUsername={session.username || "Client"} />;
}
