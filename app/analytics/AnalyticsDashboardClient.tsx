"use client";

import { useState, useEffect, useCallback } from "react";
import { useRouter } from "next/navigation";
import { AnalyticsHeader } from "@/components/analytics-portal/AnalyticsHeader";
import { RealtimeSection } from "@/components/analytics-portal/RealtimeSection";
import { OverviewCards } from "@/components/analytics-portal/OverviewCards";
import { TrafficTrendChart } from "@/components/analytics-portal/TrafficTrendChart";
import { AcquisitionSection } from "@/components/analytics-portal/AcquisitionSection";
import { TopPagesTable } from "@/components/analytics-portal/TopPagesTable";
import { DeviceAndGeoSection } from "@/components/analytics-portal/DeviceAndGeoSection";
import { KeyEventsSection } from "@/components/analytics-portal/KeyEventsSection";
import { Calendar, AlertTriangle, Key, RefreshCw } from "lucide-react";

type DateRangeOption = "7daysAgo" | "30daysAgo" | "90daysAgo" | "custom";

export function AnalyticsDashboardClient({ initialUsername }: { initialUsername: string }) {
  const router = useRouter();
  const [dateRange, setDateRange] = useState<DateRangeOption>("30daysAgo");
  const [customStartDate, setCustomStartDate] = useState("");
  const [customEndDate, setCustomEndDate] = useState("");

  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [error, setError] = useState<{ code: string; message: string; missingVars?: string[] } | null>(null);

  const fetchDashboardData = useCallback(async () => {
    setIsRefreshing(true);
    setError(null);

    let startDateParam: string = dateRange;
    let endDateParam = "today";

    if (dateRange === "custom" && customStartDate && customEndDate) {
      startDateParam = customStartDate;
      endDateParam = customEndDate;
    }

    try {
      const res = await fetch(`/api/analytics/data?startDate=${startDateParam}&endDate=${endDateParam}`);

      if (res.status === 401) {
        router.push("/analytics/login");
        return;
      }

      const json = await res.json();

      if (json.error) {
        setError({
          code: json.error,
          message: json.message || "Failed to load Google Analytics metrics.",
          missingVars: json.missingVars
        });
      } else {
        setData(json);
      }
    } catch {
      setError({
        code: "NETWORK_ERROR",
        message: "Failed to connect to the server. Please check your internet connection."
      });
    } finally {
      setLoading(false);
      setIsRefreshing(false);
    }
  }, [dateRange, customStartDate, customEndDate, router]);

  useEffect(() => {
    let isMounted = true;

    const loadData = async () => {
      let startDateParam: string = dateRange;
      let endDateParam = "today";

      if (dateRange === "custom" && customStartDate && customEndDate) {
        startDateParam = customStartDate;
        endDateParam = customEndDate;
      }

      try {
        const res = await fetch(`/api/analytics/data?startDate=${startDateParam}&endDate=${endDateParam}`);
        if (res.status === 401) {
          router.push("/analytics/login");
          return;
        }

        const json = await res.json();
        if (!isMounted) return;

        if (json.error) {
          setError({
            code: json.error,
            message: json.message || "Failed to load Google Analytics metrics.",
            missingVars: json.missingVars
          });
        } else {
          setData(json);
        }
      } catch {
        if (isMounted) {
          setError({
            code: "NETWORK_ERROR",
            message: "Failed to connect to the server. Please check your internet connection."
          });
        }
      } finally {
        if (isMounted) {
          setLoading(false);
          setIsRefreshing(false);
        }
      }
    };

    loadData();

    return () => {
      isMounted = false;
    };
  }, [dateRange, customStartDate, customEndDate, router]);

  const handleLogout = async () => {
    try {
      await fetch("/api/analytics/auth/logout", { method: "POST" });
    } finally {
      router.push("/analytics/login");
      router.refresh();
    }
  };

  const getPeriodLabel = () => {
    if (dateRange === "7daysAgo") return "Last 7 Days";
    if (dateRange === "30daysAgo") return "Last 30 Days";
    if (dateRange === "90daysAgo") return "Last 90 Days";
    if (dateRange === "custom" && customStartDate && customEndDate) {
      return `${customStartDate} to ${customEndDate}`;
    }
    return "Last 30 Days";
  };

  return (
    <div className="min-h-screen pb-16 bg-surface">
      <AnalyticsHeader
        selectedPeriodLabel={getPeriodLabel()}
        lastUpdated={data?.updatedAt || null}
        onRefresh={fetchDashboardData}
        isRefreshing={isRefreshing}
        onLogout={handleLogout}
      />

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 space-y-8">
        {/* Date Filters Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-violet/14 bg-white/90 p-4 shadow-sm backdrop-blur-sm">
          <div className="flex items-center gap-2 text-sm font-bold text-[#190b35]">
            <Calendar className="h-4 w-4 text-violet" />
            <span>Reporting Period:</span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {(["7daysAgo", "30daysAgo", "90daysAgo"] as const).map((preset) => (
              <button
                key={preset}
                type="button"
                onClick={() => setDateRange(preset)}
                className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-all duration-200 ${
                  dateRange === preset
                    ? "bg-violet text-white shadow-md shadow-violet/20"
                    : "bg-violet/5 text-[#190b35]/80 hover:bg-violet/10 hover:text-violet"
                }`}
              >
                {preset === "7daysAgo" && "Last 7 Days"}
                {preset === "30daysAgo" && "Last 30 Days"}
                {preset === "90daysAgo" && "Last 90 Days"}
              </button>
            ))}

            <button
              type="button"
              onClick={() => setDateRange("custom")}
              className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-all duration-200 ${
                dateRange === "custom"
                  ? "bg-violet text-white shadow-md shadow-violet/20"
                  : "bg-violet/5 text-[#190b35]/80 hover:bg-violet/10 hover:text-violet"
              }`}
            >
              Custom Range
            </button>
          </div>

          {dateRange === "custom" && (
            <div className="flex items-center gap-2 text-xs w-full sm:w-auto pt-2 sm:pt-0 border-t sm:border-t-0 border-slate-100">
              <input
                type="date"
                value={customStartDate}
                onChange={(e) => setCustomStartDate(e.target.value)}
                className="rounded-lg border border-violet/20 px-3 py-1.5 text-xs text-[#190b35] focus:outline-none focus:ring-2 focus:ring-violet/20"
              />
              <span className="text-slate-400">to</span>
              <input
                type="date"
                value={customEndDate}
                onChange={(e) => setCustomEndDate(e.target.value)}
                className="rounded-lg border border-violet/20 px-3 py-1.5 text-xs text-[#190b35] focus:outline-none focus:ring-2 focus:ring-violet/20"
              />
              <button
                type="button"
                onClick={fetchDashboardData}
                className="rounded-lg bg-violet text-white px-3 py-1.5 text-xs font-bold hover:bg-violet/90"
              >
                Apply
              </button>
            </div>
          )}
        </div>

        {/* Configuration or API Error Alert */}
        {error && (
          <div className="rounded-2xl border border-amber-300 bg-amber-50/90 p-6 shadow-sm">
            <div className="flex items-start gap-4">
              <div className="p-2 rounded-xl bg-amber-100 text-amber-800 shrink-0">
                <AlertTriangle className="h-6 w-6" />
              </div>
              <div className="space-y-2 flex-1">
                <h3 className="text-base font-bold text-amber-900">
                  Google Analytics Configuration Status
                </h3>
                <p className="text-xs text-amber-800 font-medium">
                  {error.message}
                </p>

                {error.missingVars && error.missingVars.length > 0 && (
                  <div className="mt-3 p-3 rounded-xl bg-white/80 border border-amber-200 font-mono text-xs text-amber-900 space-y-1">
                    <div className="font-bold font-sans text-amber-950 flex items-center gap-1.5 mb-1">
                      <Key className="h-3.5 w-3.5 text-amber-700" />
                      Missing Vercel Environment Variables:
                    </div>
                    {error.missingVars.map((v) => (
                      <div key={v} className="flex items-center gap-2">
                        <span className="h-1.5 w-1.5 rounded-full bg-amber-500" />
                        <span>{v}</span>
                      </div>
                    ))}
                  </div>
                )}

                <div className="pt-2 text-xs text-amber-800">
                  To complete setup, ensure your GA4 Service Account email is added to GA4 Property Access Management as a <strong>Viewer</strong>, and set the environment variables in your deployment settings. See <code>README.md</code> for exact steps.
                </div>

                <div className="pt-2">
                  <button
                    type="button"
                    onClick={fetchDashboardData}
                    className="inline-flex items-center gap-2 rounded-full bg-amber-800 text-white px-4 py-1.5 text-xs font-bold hover:bg-amber-900 transition-colors"
                  >
                    <RefreshCw className="h-3 w-3" />
                    <span>Retry Connection</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Realtime Section */}
        <RealtimeSection />

        {/* Overview KPI Cards */}
        <OverviewCards data={data?.overview || null} loading={loading} />

        {/* Traffic Trend Chart */}
        <TrafficTrendChart data={data?.trafficTrend || []} loading={loading} />

        {/* Channel Acquisition Section */}
        <AcquisitionSection data={data?.trafficAcquisition || []} loading={loading} />

        {/* Top Pages Table */}
        <TopPagesTable data={data?.topPages || []} loading={loading} />

        {/* Devices and Geographic Section */}
        <DeviceAndGeoSection
          devices={data?.deviceBreakdown || []}
          locations={data?.locations || []}
          loading={loading}
        />

        {/* Key Events / Conversions Section */}
        <KeyEventsSection data={data?.keyEvents || []} loading={loading} />
      </main>
    </div>
  );
}
