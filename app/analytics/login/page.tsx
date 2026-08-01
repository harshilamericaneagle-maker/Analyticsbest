"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { Lock, User, AlertCircle, ArrowRight, Loader2 } from "lucide-react";

export default function AnalyticsLoginPage() {
  const router = useRouter();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      const res = await fetch("/api/analytics/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password })
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error || "Authentication failed. Please check your credentials.");
        setLoading(false);
        return;
      }

      router.push("/analytics");
      router.refresh();
    } catch {
      setError("An unexpected network error occurred. Please try again.");
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-band-pink px-4 py-12">
      <div className="w-full max-w-md space-y-8 bg-white/90 backdrop-blur-xl p-8 rounded-3xl border border-violet/14 shadow-2xl">
        <div className="text-center space-y-3">
          <div className="inline-flex justify-center">
            <BrandLogo size={56} showLabel />
          </div>
          <h1 className="text-2xl font-extrabold tracking-tight text-[#190b35]">
            Client Analytics Portal
          </h1>
          <p className="text-xs text-[#190b35]/70 max-w-xs mx-auto">
            Secure client reporting dashboard for website performance and Google Analytics insights.
          </p>
        </div>

        {error && (
          <div
            role="alert"
            className="flex items-start gap-3 rounded-2xl border border-rose-200 bg-rose-50/80 p-4 text-xs text-rose-800 animate-in fade-in slide-in-from-top-2 duration-200"
          >
            <AlertCircle className="h-4 w-4 text-rose-600 shrink-0 mt-0.5" />
            <div className="flex-1 font-medium">{error}</div>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label htmlFor="username" className="block text-xs font-bold text-[#190b35] mb-1.5">
              Username
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-violet">
                <User className="h-4 w-4" />
              </div>
              <input
                id="username"
                name="username"
                type="text"
                required
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="Enter client username"
                className="block w-full rounded-full border border-violet/20 bg-white/80 pl-10 pr-4 py-3 text-sm text-[#190b35] placeholder:text-slate-400 focus:border-violet focus:outline-none focus:ring-2 focus:ring-violet/20 transition-all duration-200"
              />
            </div>
          </div>

          <div>
            <label htmlFor="password" className="block text-xs font-bold text-[#190b35] mb-1.5">
              Password
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-violet">
                <Lock className="h-4 w-4" />
              </div>
              <input
                id="password"
                name="password"
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter account password"
                className="block w-full rounded-full border border-violet/20 bg-white/80 pl-10 pr-4 py-3 text-sm text-[#190b35] placeholder:text-slate-400 focus:border-violet focus:outline-none focus:ring-2 focus:ring-violet/20 transition-all duration-200"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-violet via-[#ab7bfd] to-plasma py-3.5 px-6 text-sm font-bold text-white shadow-lg transition-all duration-300 hover:opacity-95 hover:shadow-violet/30 active:scale-[0.98] disabled:opacity-60"
          >
            {loading ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                <span>Authenticating...</span>
              </>
            ) : (
              <>
                <span>Sign In to Dashboard</span>
                <ArrowRight className="h-4 w-4" />
              </>
            )}
          </button>
        </form>

        <div className="text-center pt-2 border-t border-slate-100">
          <p className="text-[11px] text-slate-500">
            Protected by 256-bit encrypted authentication &amp; server-side rate limits.
          </p>
        </div>
      </div>
    </div>
  );
}
