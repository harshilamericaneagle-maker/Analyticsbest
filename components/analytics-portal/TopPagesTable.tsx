"use client";

import { useState } from "react";
import { ArrowUpDown, ExternalLink } from "lucide-react";

type PageItem = {
  title: string;
  path: string;
  views: number;
  users: number;
  avgTime: number;
};

type TopPagesProps = {
  data: PageItem[];
  loading: boolean;
};

export function TopPagesTable({ data, loading }: TopPagesProps) {
  const [sortKey, setSortKey] = useState<"views" | "users" | "avgTime">("views");
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("desc");

  if (loading) {
    return (
      <div className="rounded-2xl border border-violet/10 bg-white/70 p-6 animate-pulse shadow-sm">
        <div className="h-4 w-36 bg-violet/10 rounded mb-4" />
        <div className="space-y-3">
          {Array.from({ length: 5 }).map((_, i) => (
            <div key={i} className="h-10 bg-violet/5 rounded-lg" />
          ))}
        </div>
      </div>
    );
  }

  const handleSort = (key: "views" | "users" | "avgTime") => {
    if (sortKey === key) {
      setSortOrder(sortOrder === "asc" ? "desc" : "asc");
    } else {
      setSortKey(key);
      setSortOrder("desc");
    }
  };

  const sortedData = [...(data || [])].sort((a, b) => {
    const valA = a[sortKey];
    const valB = b[sortKey];
    return sortOrder === "asc" ? valA - valB : valB - valA;
  });

  const formatSeconds = (sec: number) => {
    if (sec < 60) return `${sec}s`;
    const mins = Math.floor(sec / 60);
    const rem = sec % 60;
    return `${mins}m ${rem}s`;
  };

  return (
    <div className="rounded-2xl border border-violet/14 bg-white/90 p-6 shadow-sm overflow-hidden">
      <div className="border-b border-slate-100 pb-4 mb-4">
        <h3 className="text-base font-bold text-[#190b35]">Top Performing Pages</h3>
        <p className="text-xs text-slate-500">Most visited content with page views and user engagement duration</p>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs text-slate-700">
          <thead className="bg-violet/5 font-semibold text-[#190b35] border-b border-violet/10">
            <tr>
              <th scope="col" className="p-3 rounded-l-xl">Page Title & Path</th>
              <th scope="col" className="p-3">
                <button
                  type="button"
                  onClick={() => handleSort("views")}
                  className="inline-flex items-center gap-1 hover:text-violet transition-colors"
                >
                  Views
                  <ArrowUpDown className="h-3 w-3" />
                </button>
              </th>
              <th scope="col" className="p-3">
                <button
                  type="button"
                  onClick={() => handleSort("users")}
                  className="inline-flex items-center gap-1 hover:text-violet transition-colors"
                >
                  Active Users
                  <ArrowUpDown className="h-3 w-3" />
                </button>
              </th>
              <th scope="col" className="p-3 rounded-r-xl">
                <button
                  type="button"
                  onClick={() => handleSort("avgTime")}
                  className="inline-flex items-center gap-1 hover:text-violet transition-colors"
                >
                  Avg Time
                  <ArrowUpDown className="h-3 w-3" />
                </button>
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {sortedData.length === 0 ? (
              <tr>
                <td colSpan={4} className="p-4 text-center text-slate-500 italic">
                  No page performance data available.
                </td>
              </tr>
            ) : (
              sortedData.map((item, idx) => (
                <tr key={idx} className="hover:bg-violet/5 transition-colors">
                  <td className="p-3 max-w-xs sm:max-w-md">
                    <div className="font-semibold text-[#190b35] truncate">{item.title}</div>
                    <div className="flex items-center gap-1 font-mono text-[11px] text-slate-500 truncate mt-0.5">
                      <span>{item.path}</span>
                      <a
                        href={item.path}
                        target="_blank"
                        rel="noreferrer"
                        className="text-violet hover:underline inline-flex"
                        aria-label={`Open page ${item.path} in new tab`}
                      >
                        <ExternalLink className="h-2.5 w-2.5 ml-1" />
                      </a>
                    </div>
                  </td>
                  <td className="p-3 font-semibold text-[#190b35]">
                    {item.views.toLocaleString()}
                  </td>
                  <td className="p-3 font-medium text-slate-700">
                    {item.users.toLocaleString()}
                  </td>
                  <td className="p-3 font-mono text-violet font-semibold">
                    {formatSeconds(item.avgTime)}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
