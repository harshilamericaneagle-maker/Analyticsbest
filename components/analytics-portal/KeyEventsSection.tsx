"use client";

import { Award, Zap, CheckCircle } from "lucide-react";

type KeyEvent = {
  eventName: string;
  count: number;
  users: number;
};

type KeyEventsProps = {
  data: KeyEvent[];
  loading: boolean;
};

export function KeyEventsSection({ data, loading }: KeyEventsProps) {
  if (loading) {
    return (
      <div className="rounded-2xl border border-violet/10 bg-white/70 p-6 animate-pulse shadow-sm">
        <div className="h-4 w-44 bg-violet/10 rounded mb-4" />
        <div className="h-24 bg-violet/5 rounded-xl" />
      </div>
    );
  }

  const events = data || [];

  return (
    <div className="rounded-2xl border border-violet/14 bg-white/90 p-6 shadow-sm">
      <div className="border-b border-slate-100 pb-4 mb-4 flex items-center justify-between">
        <div>
          <h3 className="text-base font-bold text-[#190b35]">Key Events & Lead Conversions</h3>
          <p className="text-xs text-slate-500">Tracked conversion goals and user interaction events</p>
        </div>
        <Award className="h-5 w-5 text-violet" />
      </div>

      {events.length === 0 ? (
        <div className="rounded-xl border border-dashed border-violet/20 bg-violet/5 p-6 text-center">
          <Zap className="mx-auto h-8 w-8 text-violet/60 mb-2" />
          <h4 className="text-sm font-bold text-[#190b35]">No Key Events Configured Yet</h4>
          <p className="text-xs text-slate-600 max-w-md mx-auto mt-1">
            Key events (like lead form submissions or consultation clicks) will appear here once marked as key events in your GA4 property settings.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {events.map((event, idx) => (
            <div key={idx} className="flex items-center justify-between p-4 rounded-xl border border-violet/10 bg-violet/5 hover:border-violet/30 transition-all">
              <div className="flex items-center gap-3">
                <span className="p-2 rounded-lg bg-white text-violet shadow-sm">
                  <CheckCircle className="h-4 w-4" />
                </span>
                <div>
                  <div className="text-xs font-bold text-[#190b35] font-mono">{event.eventName}</div>
                  <div className="text-[11px] text-slate-500">{event.users.toLocaleString()} unique users</div>
                </div>
              </div>
              <div className="text-lg font-extrabold text-violet font-mono bg-white px-3 py-1 rounded-lg border border-violet/10">
                {event.count.toLocaleString()}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
