#!/usr/bin/env node

/**
 * Utility script to generate a secure password hash for the Client Analytics Portal.
 * Usage:
 *   node scripts/generate-password-hash.js "YourStrongPasswordHere"
 */

const crypto = require("crypto");

function generatePasswordHash(password, salt = "best_analytics_salt") {
  const hash = crypto.pbkdf2Sync(password, salt, 100000, 32, "sha256").toString("hex");
  return `${salt}:${hash}`;
}

const inputPassword = process.argv[2] || "admin123";
const hash = generatePasswordHash(inputPassword);

console.log("\n========================================================");
console.log(" BEST Financial Technologies - Analytics Password Hash");
console.log("========================================================");
console.log(`Input Password: "${inputPassword}"`);
console.log(`Generated Hash: "${hash}"`);
console.log("\nAdd this to your Vercel Environment Variables or .env.local:");
console.log(`ANALYTICS_CLIENT_PASSWORD_HASH=${hash}`);
console.log("========================================================\n");
