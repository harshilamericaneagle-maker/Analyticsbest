"use client";

import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid } from "recharts";

type ChannelItem = {
  channel: string;
  users: number;
  sessions: number;
};

type AcquisitionProps = {
  data: ChannelItem[];
  loading: boolean;
};

export function AcquisitionSection({ data, loading }: AcquisitionProps) {
  if (loading) {
    return (
      <div className="h-80 rounded-2xl border border-violet/10 bg-white/70 p-6 animate-pulse shadow-sm">
        <div className="h-4 w-44 bg-violet/10 rounded mb-6" />
        <div className="h-56 bg-violet/5 rounded-xl" />
      </div>
    );
  }

  if (!data || data.length === 0) {
    return (
      <div className="flex h-80 flex-col items-center justify-center rounded-2xl border border-violet/10 bg-white/70 p-6 shadow-sm">
        <p className="text-sm text-slate-500 font-medium">No channel acquisition data available.</p>
      </div>
    );
  }

  return (
    <div className="rounded-2xl border border-violet/14 bg-white/90 p-6 shadow-sm">
      <div className="border-b border-slate-100 pb-4 mb-6">
        <h3 className="text-base font-bold text-[#190b35]">Traffic Acquisition Channels</h3>
        <p className="text-xs text-slate-500">Distribution of visits by acquisition channel group</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-center">
        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data} layout="vertical" margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(155, 92, 255, 0.1)" />
              <XAxis type="number" stroke="#94a3b8" fontSize={11} />
              <YAxis dataKey="channel" type="category" stroke="#94a3b8" fontSize={11} width={110} />
              <Tooltip
                contentStyle={{
                  backgroundColor: "rgba(255, 255, 255, 0.95)",
                  borderRadius: "12px",
                  border: "1px solid rgba(155, 92, 255, 0.2)",
                  boxShadow: "0 10px 25px rgba(0,0,0,0.1)",
                  fontSize: "12px"
                }}
              />
              <Bar dataKey="sessions" name="Sessions" fill="#9b5cff" radius={[0, 6, 6, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="space-y-2">
          {data.map((item, i) => (
            <div key={i} className="flex items-center justify-between p-2.5 rounded-xl border border-violet/5 bg-violet/5 text-xs">
              <span className="font-semibold text-[#190b35]">{item.channel}</span>
              <div className="flex items-center gap-4 text-slate-600">
                <span><strong>{item.users.toLocaleString()}</strong> users</span>
                <span className="font-mono bg-white px-2 py-0.5 rounded-full border border-violet/10 font-semibold text-violet">
                  {item.sessions.toLocaleString()} sessions
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
