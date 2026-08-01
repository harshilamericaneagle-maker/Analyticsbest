import { cookies } from "next/headers";
import crypto from "crypto";

const SESSION_COOKIE_NAME = "best_analytics_session";
const SESSION_DURATION_MS = 24 * 60 * 60 * 1000; // 24 hours

// In-memory rate limiting store for failed login attempts
type AttemptRecord = { count: number; firstAttempt: number; lockedUntil: number };
const loginAttempts = new Map<string, AttemptRecord>();

const MAX_FAILED_ATTEMPTS = 5;
const RATE_LIMIT_WINDOW_MS = 15 * 60 * 1000; // 15 minutes
const LOCKOUT_DURATION_MS = 15 * 60 * 1000; // 15 minutes

/**
 * Clean expired rate-limit records periodically
 */
function cleanupRateLimitStore() {
  const now = Date.now();
  for (const [key, record] of loginAttempts.entries()) {
    if (now > record.lockedUntil && now - record.firstAttempt > RATE_LIMIT_WINDOW_MS) {
      loginAttempts.delete(key);
    }
  }
}

/**
 * Checks if an IP or identifier is currently rate-limited.
 */
export function isRateLimited(identifier: string): { isLimited: boolean; remainingMs?: number } {
  // In development, do not lock out localhost so developer testing is never blocked
  if (process.env.NODE_ENV !== "production") {
    return { isLimited: false };
  }

  cleanupRateLimitStore();
  const record = loginAttempts.get(identifier);
  const now = Date.now();

  if (!record) return { isLimited: false };

  if (record.lockedUntil > now) {
    return { isLimited: true, remainingMs: record.lockedUntil - now };
  }

  return { isLimited: false };
}

/**
 * Records a failed login attempt for an identifier.
 */
export function recordFailedAttempt(identifier: string): { isLimited: boolean; remainingAttempts: number } {
  cleanupRateLimitStore();
  const now = Date.now();
  let record = loginAttempts.get(identifier);

  if (!record || now - record.firstAttempt > RATE_LIMIT_WINDOW_MS) {
    record = { count: 1, firstAttempt: now, lockedUntil: 0 };
  } else {
    record.count += 1;
  }

  if (record.count >= MAX_FAILED_ATTEMPTS) {
    record.lockedUntil = now + LOCKOUT_DURATION_MS;
  }

  loginAttempts.set(identifier, record);

  return {
    isLimited: record.lockedUntil > now,
    remainingAttempts: Math.max(0, MAX_FAILED_ATTEMPTS - record.count)
  };
}

/**
 * Resets failed attempts after a successful login.
 */
export function clearFailedAttempts(identifier: string): void {
  loginAttempts.delete(identifier);
}

/**
 * Hashes a plaintext password using PBKDF2 with salt.
 */
export function hashPassword(password: string, salt: string = "best_analytics_salt"): string {
  const hash = crypto.pbkdf2Sync(password, salt, 100000, 32, "sha256").toString("hex");
  return `${salt}:${hash}`;
}

/**
 * Verifies a candidate password against the configured password hash in env.
 */
export function verifyPassword(candidate: string, storedHashOrConfigured: string): boolean {
  if (!candidate || !storedHashOrConfigured) return false;

  try {
    // If stored hash format is 'salt:hash'
    if (storedHashOrConfigured.includes(":")) {
      const [salt] = storedHashOrConfigured.split(":");
      const candidateHash = hashPassword(candidate, salt);
      return crypto.timingSafeEqual(
        Buffer.from(candidateHash, "utf-8"),
        Buffer.from(storedHashOrConfigured, "utf-8")
      );
    }

    // Direct SHA256 fallback comparison
    const candidateSha256 = crypto.createHash("sha256").update(candidate).digest("hex");
    if (candidateSha256.length === storedHashOrConfigured.length) {
      return crypto.timingSafeEqual(
        Buffer.from(candidateSha256, "utf-8"),
        Buffer.from(storedHashOrConfigured, "utf-8")
      );
    }
  } catch {
    return false;
  }

  return false;
}

/**
 * Returns the authentication secret key.
 */
function getAuthSecret(): string {
  return process.env.ANALYTICS_AUTH_SECRET || "best_analytics_default_secret_key_change_in_prod_32bytes";
}

/**
 * Creates a signed JWT-like session token.
 */
export function createSessionToken(username: string): string {
  const header = Buffer.from(JSON.stringify({ alg: "HS256", typ: "JWT" })).toString("base64url");
  const payload = Buffer.from(
    JSON.stringify({
      sub: username,
      iat: Math.floor(Date.now() / 1000),
      exp: Math.floor((Date.now() + SESSION_DURATION_MS) / 1000)
    })
  ).toString("base64url");

  const signature = crypto
    .createHmac("sha256", getAuthSecret())
    .update(`${header}.${payload}`)
    .digest("base64url");

  return `${header}.${payload}.${signature}`;
}

/**
 * Verifies and decodes a signed session token.
 */
export function verifySessionToken(token: string): { valid: boolean; username?: string } {
  if (!token || typeof token !== "string") return { valid: false };

  const parts = token.split(".");
  if (parts.length !== 3) return { valid: false };

  const [header, payload, signature] = parts;

  const expectedSignature = crypto
    .createHmac("sha256", getAuthSecret())
    .update(`${header}.${payload}`)
    .digest("base64url");

  if (!crypto.timingSafeEqual(Buffer.from(signature), Buffer.from(expectedSignature))) {
    return { valid: false };
  }

  try {
    const decodedPayload = JSON.parse(Buffer.from(payload, "base64url").toString("utf-8"));
    const now = Math.floor(Date.now() / 1000);

    if (decodedPayload.exp && decodedPayload.exp < now) {
      return { valid: false };
    }

    return { valid: true, username: decodedPayload.sub };
  } catch {
    return { valid: false };
  }
}

/**
 * Reads and verifies the session token from cookies on the server.
 */
export async function getServerSession(): Promise<{ authenticated: boolean; username?: string }> {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get(SESSION_COOKIE_NAME)?.value;

    if (!token) return { authenticated: false };

    const verification = verifySessionToken(token);
    if (!verification.valid) return { authenticated: false };

    return { authenticated: true, username: verification.username };
  } catch {
    return { authenticated: false };
  }
}

/**
 * Sets the HttpOnly session cookie on the server.
 */
export async function setSessionCookie(token: string): Promise<void> {
  const cookieStore = await cookies();
  const isProduction = process.env.NODE_ENV === "production";

  cookieStore.set(SESSION_COOKIE_NAME, token, {
    httpOnly: true,
    secure: isProduction,
    sameSite: "lax",
    path: "/",
    maxAge: SESSION_DURATION_MS / 1000
  });
}

/**
 * Clears the session cookie on logout.
 */
export async function clearSessionCookie(): Promise<void> {
  const cookieStore = await cookies();
  cookieStore.delete(SESSION_COOKIE_NAME);
}
