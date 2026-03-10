import type { RateLimitResult } from "../../types/auth";

const rateLimits = new Map<string, { count: number; resetAt: number }>();

export function checkRateLimit(ip: string): RateLimitResult {
  const now = Date.now();
  const windowMs = 15 * 60 * 1000; // 15 menit
  const maxAttempts = 5;

  let record = rateLimits.get(ip);

  // Jika belum ada atau sudah melewati waktu reset, buat baru
  if (!record || now > record.resetAt) {
    record = { count: 1, resetAt: now + windowMs };
    rateLimits.set(ip, record);
    cleanupRateLimits();
    return { allowed: true };
  }

  // Jika masih dalam window tapi count sudah max
  if (record.count >= maxAttempts) {
    return { 
      allowed: false, 
      retryAfter: Math.ceil((record.resetAt - now) / 1000) 
    };
  }

  // Increment count
  record.count += 1;
  return { allowed: true };
}

function cleanupRateLimits() {
  const now = Date.now();
  for (const [ip, record] of rateLimits.entries()) {
    if (now > record.resetAt) {
      rateLimits.delete(ip);
    }
  }
}
