import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "@/lib/analytics-auth";
import { fetchHistoricalMetrics, fetchRealtimeMetrics } from "@/lib/ga4-client";

export async function GET(req: NextRequest) {
  // 1. Authenticate request
  const session = await getServerSession();
  if (!session.authenticated) {
    return NextResponse.json({ error: "Unauthorized access. Session invalid or expired." }, { status: 401 });
  }

  const { searchParams } = new URL(req.url);
  const type = searchParams.get("type") || "historical";
  const startDate = sanitizeDateParam(searchParams.get("startDate"), "30daysAgo");
  const endDate = sanitizeDateParam(searchParams.get("endDate"), "today");

  try {
    if (type === "realtime") {
      const realtimeData = await fetchRealtimeMetrics();
      return NextResponse.json(realtimeData);
    }

    const historicalData = await fetchHistoricalMetrics(startDate, endDate);
    return NextResponse.json(historicalData);
  } catch (err: any) {
    return NextResponse.json(
      { error: "SERVER_ERROR", message: "Failed to load analytics data." },
      { status: 500 }
    );
  }
}

/**
 * Sanitizes input date parameters to prevent injection or invalid queries.
 */
function sanitizeDateParam(param: string | null, fallback: string): string {
  if (!param) return fallback;
  const cleaned = param.trim();

  // Preset check
  if (["7daysAgo", "30daysAgo", "90daysAgo", "today", "yesterday"].includes(cleaned)) {
    return cleaned;
  }

  // YYYY-MM-DD format check
  if (/^\d{4}-\d{2}-\d{2}$/.test(cleaned)) {
    return cleaned;
  }

  return fallback;
}
