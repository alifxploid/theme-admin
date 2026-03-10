import type { APIRoute } from "astro";
import { z } from "zod";
import db from "../../../lib/db";
import type { AdminRow } from "../../../types/auth";
import { verifyPassword } from "../../../lib/auth/password";
import { signJWT } from "../../../lib/auth/jwt";
import { checkRateLimit } from "../../../lib/auth/rateLimit";
import { config } from "../../../lib/config";

const LoginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(1)
});

export const POST: APIRoute = async ({ request }) => {
  try {
    const ip = request.headers.get("x-forwarded-for") 
      || request.headers.get("x-real-ip") 
      || "unknown";

    const rateLimit = checkRateLimit(ip);
    if (!rateLimit.allowed) {
      return new Response(JSON.stringify({ 
        success: false, 
        error: "Too many attempts",
        retryAfter: rateLimit.retryAfter 
      }), { status: 429 });
    }

    const unparsedBody = await request.json();
    const parsed = LoginSchema.safeParse(unparsedBody);
    
    if (!parsed.success) {
      return new Response(JSON.stringify({ success: false, error: "Invalid input" }), { status: 400 });
    }

    const { email, password } = parsed.data;

    // Use lower() for safe email query 
    const admin = await db<AdminRow>("admins")
      .whereRaw("LOWER(email) = LOWER(?)", [email])
      .andWhere({ is_active: true })
      .first();

    if (!admin) {
      return new Response(JSON.stringify({ success: false, error: "Invalid credentials" }), { status: 401 });
    }

    const isValid = await verifyPassword(password, admin.password_hash);
    if (!isValid) {
      return new Response(JSON.stringify({ success: false, error: "Invalid credentials" }), { status: 401 });
    }

    // Fire & Forget Last Login update
    db("admins")
      .where({ id: admin.id })
      .update({ last_login_at: new Date() })
      .catch(console.error);

    const token = await signJWT({
      id: String(admin.id),
      email: admin.email,
      name: admin.name,
      role: "admin"
    });

    const headers = new Headers();
    headers.append("Set-Cookie", `admin_token=${token}; HttpOnly; Secure; SameSite=Strict; Path=/; Max-Age=${config.JWT_EXPIRES_IN}`);
    headers.append("Content-Type", "application/json");

    return new Response(JSON.stringify({ success: true }), { status: 200, headers });
    
  } catch (error) {
    return new Response(JSON.stringify({ success: false, error: "Internal server error" }), { status: 500 });
  }
};

export const ALL: APIRoute = () => {
  return new Response(null, { status: 405 }); // Method Not Allowed
};
