"use client";

import { Monitor, Smartphone, Tablet, MapPin, Globe } from "lucide-react";

type DeviceItem = {
  category: string;
  users: number;
  percentage: number;
};

type LocationItem = {
  country: string;
  city: string;
  users: number;
  sessions: number;
};

type DeviceAndGeoProps = {
  devices: DeviceItem[];
  locations: LocationItem[];
  loading: boolean;
};

export function DeviceAndGeoSection({ devices, locations, loading }: DeviceAndGeoProps) {
  if (loading) {
    return (
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="h-64 rounded-2xl border border-violet/10 bg-white/70 p-6 animate-pulse shadow-sm" />
        <div className="h-64 rounded-2xl border border-violet/10 bg-white/70 p-6 animate-pulse shadow-sm" />
      </div>
    );
  }

  const getDeviceIcon = (category: string) => {
    const lower = category.toLowerCase();
    if (lower.includes("mobile")) return <Smartphone className="h-4 w-4 text-violet" />;
    if (lower.includes("tablet")) return <Tablet className="h-4 w-4 text-plasma" />;
    return <Monitor className="h-4 w-4 text-brand-700" />;
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      {/* Device Breakdown */}
      <div className="rounded-2xl border border-violet/14 bg-white/90 p-6 shadow-sm">
        <div className="border-b border-slate-100 pb-4 mb-4">
          <h3 className="text-base font-bold text-[#190b35]">Device Category Breakdown</h3>
          <p className="text-xs text-slate-500">Distribution of users across Desktop, Mobile, and Tablet</p>
        </div>

        <div className="space-y-4">
          {devices.length === 0 ? (
            <p className="text-xs text-slate-500 italic">No device category data available.</p>
          ) : (
            devices.map((device, idx) => (
              <div key={idx} className="space-y-1.5">
                <div className="flex items-center justify-between text-xs font-semibold">
                  <span className="flex items-center gap-2 capitalize text-[#190b35]">
                    {getDeviceIcon(device.category)}
                    {device.category}
                  </span>
                  <div className="flex items-center gap-2">
                    <span className="text-slate-600">{device.users.toLocaleString()} users</span>
                    <span className="font-mono bg-violet/10 text-violet px-2 py-0.5 rounded-full font-bold">
                      {device.percentage}%
                    </span>
                  </div>
                </div>
                <div className="h-2 w-full rounded-full bg-slate-100 overflow-hidden">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-violet via-plasma to-aqua transition-all duration-500"
                    style={{ width: `${Math.max(device.percentage, 4)}%` }}
                  />
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      {/* Geographic Breakdown */}
      <div className="rounded-2xl border border-violet/14 bg-white/90 p-6 shadow-sm">
        <div className="border-b border-slate-100 pb-4 mb-4">
          <h3 className="text-base font-bold text-[#190b35]">Geographic Distribution</h3>
          <p className="text-xs text-slate-500">Top user locations by Country & City (PII-free aggregate)</p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-slate-700">
            <thead className="bg-violet/5 font-semibold text-[#190b35] border-b border-violet/10">
              <tr>
                <th scope="col" className="p-2.5 rounded-l-lg">Location (Country / City)</th>
                <th scope="col" className="p-2.5">Users</th>
                <th scope="col" className="p-2.5 rounded-r-lg">Sessions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {locations.length === 0 ? (
                <tr>
                  <td colSpan={3} className="p-4 text-center text-slate-500 italic">
                    No geographic data available.
                  </td>
                </tr>
              ) : (
                locations.map((loc, idx) => (
                  <tr key={idx} className="hover:bg-violet/5 transition-colors">
                    <td className="p-2.5">
                      <div className="flex items-center gap-1.5 font-semibold text-[#190b35]">
                        <Globe className="h-3 w-3 text-violet shrink-0" />
                        <span>{loc.country}</span>
                      </div>
                      {loc.city && loc.city !== "(not set)" && (
                        <div className="flex items-center gap-1 text-[11px] text-slate-500 ml-4 mt-0.5">
                          <MapPin className="h-2.5 w-2.5 text-slate-400" />
                          <span>{loc.city}</span>
                        </div>
                      )}
                    </td>
                    <td className="p-2.5 font-medium">{loc.users.toLocaleString()}</td>
                    <td className="p-2.5 font-semibold text-violet">{loc.sessions.toLocaleString()}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
