import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const envPath = path.join(__dirname, "..", ".env");

// Generate 32 bytes (256-bit) of randomized secure bytes in HEX representation (64 chars)
const secret = crypto.randomBytes(32).toString("hex");
console.log(`🔐 Generated High-Entropy JWT Secret:\n   ${secret}\n`);

if (fs.existsSync(envPath)) {
  let envContent = fs.readFileSync(envPath, "utf-8");

  if (envContent.includes("JWT_SECRET=")) {
    envContent = envContent.replace(/JWT_SECRET=.*/g, `JWT_SECRET=${secret}`);
  } else {
    envContent += `\nJWT_SECRET=${secret}\n`;
  }
  
  fs.writeFileSync(envPath, envContent);
  console.log("✅ File .env berhasil terupdate!");
} else {
  console.log("⚠️ File .env tidak ditemukan di root directory.");
}
