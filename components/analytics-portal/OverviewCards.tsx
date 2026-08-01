"use client";

import { Users, UserPlus, Layers, Eye, Percent, Clock, CheckCircle2, Award, TrendingUp, TrendingDown, Minus } from "lucide-react";

type OverviewData = {
  users: { current: number; change: number };
  newUsers: { current: number; change: number };
  sessions: { current: number; change: number };
  pageViews: { current: number; change: number };
  engagementRate: { current: number; change: number };
  avgEngagementTime: { current: number; change: number };
  engagedSessions: { current: number; change: number };
  keyEvents: { current: number; change: number };
};

type OverviewCardsProps = {
  data: OverviewData | null;
  loading: boolean;
};

export function OverviewCards({ data, loading }: OverviewCardsProps) {
  if (loading || !data) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {Array.from({ length: 8 }).map((_, i) => (
          <div key={i} className="h-32 rounded-xl border border-violet/10 bg-white/60 p-5 animate-pulse shadow-sm">
            <div className="h-3.5 w-24 bg-violet/10 rounded mb-3" />
            <div className="h-7 w-20 bg-violet/10 rounded mb-2" />
            <div className="h-3 w-16 bg-violet/5 rounded" />
          </div>
        ))}
      </div>
    );
  }

  const formatSeconds = (sec: number) => {
    if (sec < 60) return `${sec}s`;
    const mins = Math.floor(sec / 60);
    const remainder = sec % 60;
    return `${mins}m ${remainder}s`;
  };

  const cards = [
    {
      title: "Total Users",
      value: data.users.current.toLocaleString(),
      change: data.users.change,
      icon: Users,
      tooltip: "Unique visitors who initiated at least one session"
    },
    {
      title: "New Users",
      value: data.newUsers.current.toLocaleString(),
      change: data.newUsers.change,
      icon: UserPlus,
      tooltip: "First-time visitors during the selected date range"
    },
    {
      title: "Sessions",
      value: data.sessions.current.toLocaleString(),
      change: data.sessions.change,
      icon: Layers,
      tooltip: "Total number of browsing sessions initiated"
    },
    {
      title: "Page Views",
      value: data.pageViews.current.toLocaleString(),
      change: data.pageViews.change,
      icon: Eye,
      tooltip: "Total number of pages viewed across all visits"
    },
    {
      title: "Engagement Rate",
      value: `${data.engagementRate.current}%`,
      change: data.engagementRate.change,
      icon: Percent,
      tooltip: "Percentage of sessions that lasted >10s, had 2+ pageviews, or a conversion"
    },
    {
      title: "Avg Engagement Time",
      value: formatSeconds(data.avgEngagementTime.current),
      change: data.avgEngagementTime.change,
      icon: Clock,
      tooltip: "Average active time per user spent on site"
    },
    {
      title: "Engaged Sessions",
      value: data.engagedSessions.current.toLocaleString(),
      change: data.engagedSessions.change,
      icon: CheckCircle2,
      tooltip: "Number of sessions meeting engagement criteria"
    },
    {
      title: "Key Events / Conversions",
      value: data.keyEvents.current.toLocaleString(),
      change: data.keyEvents.change,
      icon: Award,
      tooltip: "Total lead inquiries and key business actions triggered"
    }
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {cards.map((card, idx) => {
        const IconComponent = card.icon;
        const isPositive = card.change > 0;
        const isNegative = card.change < 0;

        return (
          <div
            key={idx}
            className="group relative rounded-xl border border-violet/10 bg-white/90 p-5 shadow-sm transition-all duration-300 hover:border-violet/30 hover:shadow-md hover:-translate-y-0.5"
          >
            <div className="flex items-center justify-between text-xs font-semibold text-slate-500 mb-2">
              <span title={card.tooltip} className="truncate cursor-help">{card.title}</span>
              <span className="p-2 rounded-lg bg-violet/5 text-violet group-hover:bg-violet/15 transition-colors">
                <IconComponent className="h-4 w-4" />
              </span>
            </div>

            <div className="text-2xl font-extrabold text-[#190b35] mb-2 tracking-tight">
              {card.value}
            </div>

            <div className="flex items-center gap-1 text-xs">
              {isPositive && (
                <span className="inline-flex items-center font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">
                  <TrendingUp className="h-3 w-3 mr-0.5" />
                  +{card.change}%
                </span>
              )}
              {isNegative && (
                <span className="inline-flex items-center font-bold text-rose-600 bg-rose-50 px-2 py-0.5 rounded-full border border-rose-200">
                  <TrendingDown className="h-3 w-3 mr-0.5" />
                  {card.change}%
                </span>
              )}
              {!isPositive && !isNegative && (
                <span className="inline-flex items-center font-semibold text-slate-500 bg-slate-100 px-2 py-0.5 rounded-full">
                  <Minus className="h-3 w-3 mr-0.5" />
                  0%
                </span>
              )}
              <span className="text-slate-400 text-[11px]">vs prior period</span>
            </div>
          </div>
        );
      })}
    </div>
  );
}
