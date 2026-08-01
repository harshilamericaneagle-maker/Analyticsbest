"use client";

import { BrandLogo } from "@/components/ui/BrandLogo";
import { LogOut, RefreshCw, Clock } from "lucide-react";

type AnalyticsHeaderProps = {
  selectedPeriodLabel: string;
  lastUpdated: string | null;
  onRefresh: () => void;
  isRefreshing: boolean;
  onLogout: () => void;
};

export function AnalyticsHeader({
  selectedPeriodLabel,
  lastUpdated,
  onRefresh,
  isRefreshing,
  onLogout
}: AnalyticsHeaderProps) {
  const formattedTime = lastUpdated
    ? new Date(lastUpdated).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", second: "2-digit" })
    : null;

  return (
    <header className="border-b border-[#190b35]/10 bg-white/80 backdrop-blur-md sticky top-0 z-50">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-3">
          <BrandLogo size={40} showLabel />
          <div className="h-6 w-px bg-[#190b35]/15 hidden sm:block" />
          <div>
            <h1 className="text-lg font-bold text-[#190b35] leading-tight">Website Analytics</h1>
            <p className="text-xs text-[#190b35]/60">Client Analytics Portal • {selectedPeriodLabel}</p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {formattedTime && (
            <div className="hidden md:flex items-center gap-1.5 text-xs text-[#190b35]/60 bg-violet/5 px-3 py-1.5 rounded-full border border-violet/10">
              <Clock className="h-3.5 w-3.5 text-violet" />
              <span>Updated {formattedTime}</span>
            </div>
          )}

          <button
            type="button"
            onClick={onRefresh}
            disabled={isRefreshing}
            aria-label="Refresh analytics data"
            className="inline-flex items-center gap-2 rounded-full border border-violet/20 bg-white px-4 py-2 text-xs font-semibold text-violet transition-all duration-200 hover:bg-violet/5 hover:border-violet/40 disabled:opacity-50 active:scale-95 shadow-sm"
          >
            <RefreshCw className={`h-3.5 w-3.5 ${isRefreshing ? "animate-spin" : ""}`} />
            <span>{isRefreshing ? "Refreshing..." : "Refresh"}</span>
          </button>

          <button
            type="button"
            onClick={onLogout}
            aria-label="Log out of analytics portal"
            className="inline-flex items-center gap-2 rounded-full border border-rose-200 bg-rose-50/50 px-4 py-2 text-xs font-semibold text-rose-700 transition-all duration-200 hover:bg-rose-100 hover:border-rose-300 active:scale-95 shadow-sm"
          >
            <LogOut className="h-3.5 w-3.5" />
            <span>Sign Out</span>
          </button>
        </div>
      </div>
    </header>
  );
}
