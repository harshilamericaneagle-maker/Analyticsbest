"use client";

import { useEffect, useState, useCallback } from "react";
import { Activity, Globe, Laptop, Smartphone, Monitor } from "lucide-react";

type RealtimeData = {
  activeUsers: number;
  topPages: { page: string; users: number }[];
  countries: { country: string; users: number }[];
  devices: { device: string; users: number }[];
  error?: string;
  message?: string;
};

export function RealtimeSection() {
  const [data, setData] = useState<RealtimeData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;

    const loadRealtime = async () => {
      try {
        const res = await fetch("/api/analytics/data?type=realtime");
        if (res.ok && isMounted) {
          const json = await res.json();
          setData(json);
        }
      } catch {
        // Fail safely
      } finally {
        if (isMounted) setLoading(false);
      }
    };

    loadRealtime();

    const interval = setInterval(() => {
      if (typeof document !== "undefined" && document.visibilityState === "visible") {
        loadRealtime();
      }
    }, 60000);

    return () => {
      isMounted = false;
      clearInterval(interval);
    };
  }, []);

  if (loading) {
    return (
      <div className="rounded-2xl border border-violet/14 bg-white/70 p-6 backdrop-blur-sm animate-pulse shadow-sm">
        <div className="h-4 w-64 bg-violet/10 rounded mb-4" />
        <div className="h-10 w-24 bg-violet/10 rounded mb-6" />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="h-24 bg-violet/5 rounded-xl" />
          <div className="h-24 bg-violet/5 rounded-xl" />
          <div className="h-24 bg-violet/5 rounded-xl" />
        </div>
      </div>
    );
  }

  const activeUsers = data?.activeUsers ?? 0;
  const topPages = data?.topPages ?? [];
  const countries = data?.countries ?? [];
  const devices = data?.devices ?? [];

  return (
    <section aria-labelledby="realtime-heading" className="rounded-2xl border border-violet/14 bg-gradient-to-br from-white/90 via-violet/5 to-white/90 p-6 shadow-sm backdrop-blur-sm">
      <div className="flex items-center justify-between border-b border-violet/10 pb-4 mb-5">
        <div className="flex items-center gap-2.5">
          <span className="relative flex h-3 w-3">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span>
          </span>
          <h2 id="realtime-heading" className="text-sm font-bold tracking-wide uppercase text-[#190b35]">
            Realtime activity — previous 30 minutes
          </h2>
        </div>
        <span className="text-xs font-semibold text-violet bg-violet/10 px-2.5 py-1 rounded-full">Live 60s Sync</span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Active users highlight */}
        <div className="lg:col-span-1 flex flex-col justify-center rounded-xl bg-gradient-to-br from-[#190b35] to-[#2d115e] p-6 text-white shadow-md">
          <div className="flex items-center gap-2 text-violet-300 mb-1 text-xs font-semibold">
            <Activity className="h-4 w-4" />
            <span>Right Now</span>
          </div>
          <div className="text-4xl font-extrabold tracking-tight text-white mb-1">
            {activeUsers}
          </div>
          <div className="text-xs text-violet-200">Active visitors on site</div>
        </div>

        {/* Current Active Pages */}
        <div className="lg:col-span-1 rounded-xl border border-violet/10 bg-white/80 p-4">
          <div className="text-xs font-bold text-[#190b35] mb-3 flex items-center gap-1.5">
            <span>Pages Being Viewed</span>
          </div>
          {topPages.length === 0 ? (
            <p className="text-xs text-slate-500 italic">No active page views right now.</p>
          ) : (
            <ul className="space-y-2">
              {topPages.map((item, idx) => (
                <li key={idx} className="flex items-center justify-between text-xs border-b border-slate-100 last:border-0 pb-1.5 last:pb-0">
                  <span className="truncate max-w-[180px] font-mono text-slate-700">{item.page}</span>
                  <span className="font-semibold text-violet bg-violet/10 px-2 py-0.5 rounded-full">{item.users}</span>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Active Countries */}
        <div className="lg:col-span-1 rounded-xl border border-violet/10 bg-white/80 p-4">
          <div className="text-xs font-bold text-[#190b35] mb-3 flex items-center gap-1.5">
            <Globe className="h-3.5 w-3.5 text-violet" />
            <span>Active Countries</span>
          </div>
          {countries.length === 0 ? (
            <p className="text-xs text-slate-500 italic">No location data.</p>
          ) : (
            <ul className="space-y-2">
              {countries.map((item, idx) => (
                <li key={idx} className="flex items-center justify-between text-xs border-b border-slate-100 last:border-0 pb-1.5 last:pb-0">
                  <span className="text-slate-700 font-medium truncate">{item.country}</span>
                  <span className="font-semibold text-[#190b35]">{item.users}</span>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Active Devices */}
        <div className="lg:col-span-1 rounded-xl border border-violet/10 bg-white/80 p-4">
          <div className="text-xs font-bold text-[#190b35] mb-3 flex items-center gap-1.5">
            <Laptop className="h-3.5 w-3.5 text-violet" />
            <span>Active Devices</span>
          </div>
          {devices.length === 0 ? (
            <p className="text-xs text-slate-500 italic">No device data.</p>
          ) : (
            <ul className="space-y-2">
              {devices.map((item, idx) => (
                <li key={idx} className="flex items-center justify-between text-xs border-b border-slate-100 last:border-0 pb-1.5 last:pb-0 capitalize">
                  <span className="flex items-center gap-1.5 text-slate-700">
                    {item.device === "mobile" ? <Smartphone className="h-3 w-3 text-slate-500" /> : <Monitor className="h-3 w-3 text-slate-500" />}
                    {item.device}
                  </span>
                  <span className="font-semibold text-[#190b35]">{item.users}</span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </section>
  );
}
