import { verifyJWT } from "./jwt";
import type { AdminSession } from "../../types/auth";

export async function getSession(request: Request): Promise<AdminSession | null> {
  const cookieHeader = request.headers.get("cookie");
  if (!cookieHeader) return null;

  // Manual parsing cookie (Astro Astro.cookies tidak tersedia bebas di luar komponen/endpoint)
  const cookies = Object.fromEntries(
    cookieHeader.split("; ").map((c) => {
      const [key, ...v] = c.split("=");
      return [key, v.join("=")];
    })
  );

  const token = cookies["admin_token"];
  if (!token) return null;

  return await verifyJWT(token);
}

export async function isAuthenticated(request: Request): Promise<boolean> {
  const session = await getSession(request);
  return session !== null;
}
