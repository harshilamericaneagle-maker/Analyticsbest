"use client";

import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  Legend
} from "recharts";

type TrafficTrendProps = {
  data: { date: string; users: number; sessions: number }[];
  loading: boolean;
};

export function TrafficTrendChart({ data, loading }: TrafficTrendProps) {
  if (loading) {
    return (
      <div className="h-80 rounded-2xl border border-violet/10 bg-white/70 p-6 animate-pulse shadow-sm">
        <div className="h-4 w-40 bg-violet/10 rounded mb-6" />
        <div className="h-56 bg-violet/5 rounded-xl" />
      </div>
    );
  }

  if (!data || data.length === 0) {
    return (
      <div className="flex h-80 flex-col items-center justify-center rounded-2xl border border-violet/10 bg-white/70 p-6 shadow-sm">
        <p className="text-sm text-slate-500 font-medium">No traffic trend data available for this range.</p>
      </div>
    );
  }

  return (
    <div className="rounded-2xl border border-violet/14 bg-white/90 p-6 shadow-sm">
      <div className="flex items-center justify-between border-b border-slate-100 pb-4 mb-6">
        <div>
          <h3 className="text-base font-bold text-[#190b35]">Traffic Overview & Trend</h3>
          <p className="text-xs text-slate-500">Daily active users and total sessions over time</p>
        </div>
      </div>

      <div className="h-72 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(155, 92, 255, 0.1)" />
            <XAxis dataKey="date" stroke="#94a3b8" fontSize={11} tickLine={false} />
            <YAxis stroke="#94a3b8" fontSize={11} tickLine={false} />
            <Tooltip
              contentStyle={{
                backgroundColor: "rgba(255, 255, 255, 0.95)",
                borderRadius: "12px",
                border: "1px solid rgba(155, 92, 255, 0.2)",
                boxShadow: "0 10px 25px rgba(0,0,0,0.1)",
                fontSize: "12px"
              }}
            />
            <Legend wrapperStyle={{ fontSize: "12px", paddingTop: "10px" }} />
            <Line
              type="monotone"
              dataKey="users"
              name="Active Users"
              stroke="#9b5cff"
              strokeWidth={3}
              dot={{ r: 3, fill: "#9b5cff" }}
              activeDot={{ r: 6 }}
            />
            <Line
              type="monotone"
              dataKey="sessions"
              name="Sessions"
              stroke="#22f2ff"
              strokeWidth={2}
              strokeDasharray="4 4"
              dot={{ r: 2, fill: "#22f2ff" }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
