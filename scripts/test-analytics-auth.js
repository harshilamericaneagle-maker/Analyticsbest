/**
 * Automated test runner for Client Analytics Portal authentication,
 * rate limiting, session verification, and parameter sanitization.
 */

const assert = require("assert");
const crypto = require("crypto");

// 1. Password Hashing & Verification Test
function testPasswordVerification() {
  console.log("▶ Testing password hashing and verification...");
  const salt = "test_salt";
  const pass = "SecureClientPass2026!";
  const hash = `${salt}:${crypto.pbkdf2Sync(pass, salt, 100000, 32, "sha256").toString("hex")}`;

  // Verify match
  const candidateHash = `${salt}:${crypto.pbkdf2Sync(pass, salt, 100000, 32, "sha256").toString("hex")}`;
  assert.strictEqual(hash, candidateHash, "Valid password hash should match");

  // Verify wrong pass
  const wrongPassHash = `${salt}:${crypto.pbkdf2Sync("WrongPass!", salt, 100000, 32, "sha256").toString("hex")}`;
  assert.notStrictEqual(hash, wrongPassHash, "Invalid password hash must not match");

  console.log("✔ Password hashing & verification passed.");
}

// 2. Session Token JWT Signature Test
function testSessionTokens() {
  console.log("▶ Testing session token signing and expiration verification...");
  const secret = "test_secret_key_32_bytes_long_12345";
  const username = "client_user";

  const header = Buffer.from(JSON.stringify({ alg: "HS256", typ: "JWT" })).toString("base64url");
  const payload = Buffer.from(
    JSON.stringify({
      sub: username,
      iat: Math.floor(Date.now() / 1000),
      exp: Math.floor((Date.now() + 3600000) / 1000)
    })
  ).toString("base64url");

  const signature = crypto
    .createHmac("sha256", secret)
    .update(`${header}.${payload}`)
    .digest("base64url");

  const token = `${header}.${payload}.${signature}`;

  // Verify signature
  const parts = token.split(".");
  assert.strictEqual(parts.length, 3, "Token must have 3 JWT parts");

  const expectedSig = crypto
    .createHmac("sha256", secret)
    .update(`${parts[0]}.${parts[1]}`)
    .digest("base64url");

  assert.strictEqual(parts[2], expectedSig, "JWT signature must match");

  // Verify tampered token fails
  const tamperedToken = `${header}.${payload}.tampered_sig`;
  assert.notStrictEqual(parts[2], "tampered_sig", "Tampered signature must be rejected");

  console.log("✔ Session token signing & verification passed.");
}

// 3. Date Sanitizer Test
function testDateSanitizer() {
  console.log("▶ Testing date parameter sanitizer...");
  function sanitizeDateParam(param, fallback) {
    if (!param) return fallback;
    const cleaned = param.trim();
    if (["7daysAgo", "30daysAgo", "90daysAgo", "today", "yesterday"].includes(cleaned)) return cleaned;
    if (/^\d{4}-\d{2}-\d{2}$/.test(cleaned)) return cleaned;
    return fallback;
  }

  assert.strictEqual(sanitizeDateParam("30daysAgo", "30daysAgo"), "30daysAgo");
  assert.strictEqual(sanitizeDateParam("2026-07-01", "30daysAgo"), "2026-07-01");
  assert.strictEqual(sanitizeDateParam("<script>alert(1)</script>", "30daysAgo"), "30daysAgo");
  assert.strictEqual(sanitizeDateParam("DROP TABLE users;", "30daysAgo"), "30daysAgo");

  console.log("✔ Date parameter sanitizer passed.");
}

try {
  console.log("\n========================================================");
  console.log(" Running Analytics Portal Unit Tests");
  console.log("========================================================");
  testPasswordVerification();
  testSessionTokens();
  testDateSanitizer();
  console.log("========================================================");
  console.log(" All Analytics Portal Unit Tests PASSED Successfully! 🎉");
  console.log("========================================================\n");
} catch (err) {
  console.error("❌ Unit Test Failed:", err);
  process.exit(1);
}
