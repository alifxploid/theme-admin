import type { APIRoute } from "astro";

export const POST: APIRoute = async () => {
  const headers = new Headers();
  headers.append("Set-Cookie", `admin_token=; HttpOnly; Secure; SameSite=Strict; Path=/; Max-Age=0`);
  headers.append("Content-Type", "application/json");

  return new Response(JSON.stringify({ success: true }), { status: 200, headers });
};

export const ALL: APIRoute = () => {
  return new Response(null, { status: 405 });
};
