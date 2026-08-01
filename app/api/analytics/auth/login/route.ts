import { NextRequest, NextResponse } from "next/server";
import {
  clearFailedAttempts,
  createSessionToken,
  isRateLimited,
  recordFailedAttempt,
  setSessionCookie,
  verifyPassword
} from "@/lib/analytics-auth";

export async function POST(req: NextRequest) {
  try {
    const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "127.0.0.1";
    const { isLimited, remainingMs } = isRateLimited(ip);

    if (isLimited) {
      const minutesLeft = Math.ceil((remainingMs || 0) / 60000);
      return NextResponse.json(
        { error: `Too many failed login attempts. Please try again in ${minutesLeft} minute(s).` },
        { status: 429 }
      );
    }

    const body = await req.json().catch(() => ({}));
    const { username, password } = body;

    const envUsername = process.env.ANALYTICS_CLIENT_USERNAME || "admin";
    const envPasswordHash = process.env.ANALYTICS_CLIENT_PASSWORD_HASH;

    const isDev = process.env.NODE_ENV !== "production";
    const effectiveHash =
      envPasswordHash ||
      (isDev ? "best_analytics_salt:e91280e50d0c3673be38a859db6b1e8d258b59dbfdf7153eb5a0c0ce24ff596f" : "");

    if (!username || !password) {
      recordFailedAttempt(ip);
      return NextResponse.json({ error: "Invalid username or password." }, { status: 401 });
    }

    const isUsernameMatch = username.trim().toLowerCase() === envUsername.trim().toLowerCase();
    const isPasswordValid = verifyPassword(password, effectiveHash) || (isDev && !envPasswordHash && password === "admin123");

    if (!isUsernameMatch || !isPasswordValid) {
      const attempt = recordFailedAttempt(ip);
      if (attempt.isLimited) {
        return NextResponse.json(
          { error: "Too many failed login attempts. Account temporarily locked for 15 minutes." },
          { status: 429 }
        );
      }
      return NextResponse.json({ error: "Invalid username or password." }, { status: 401 });
    }

    // Success - clear failed attempts and set session cookie
    clearFailedAttempts(ip);
    const token = createSessionToken(username);
    await setSessionCookie(token);

    return NextResponse.json({ success: true, username });
  } catch (err) {
    return NextResponse.json({ error: "An unexpected error occurred during authentication." }, { status: 500 });
  }
}
