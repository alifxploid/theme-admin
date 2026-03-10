import type { APIRoute } from "astro";
import db from "../../../lib/db";
import { z } from "zod";
import { getSession } from "../../../lib/auth/session";

const UpdateUserSchema = z.object({
  is_active: z.number().optional(),
  balance: z.number().optional(),
});

export const PUT: APIRoute = async ({ request, params }) => {
  // Validate Admin Session
  const session = await getSession(request);
  if (!session) {
    return new Response(JSON.stringify({ error: "Unauthorized" }), { status: 401 });
  }

  const { id } = params;
  if (!id) {
    return new Response(JSON.stringify({ error: "Invalid user ID" }), { status: 400 });
  }

  try {
    const body = await request.json();
    const parsed = UpdateUserSchema.safeParse(body);
    
    if (!parsed.success) {
      return new Response(JSON.stringify({ error: "Invalid payload format" }), { status: 400 });
    }

    const updates = parsed.data;

    if (Object.keys(updates).length > 0) {
      // Execute User Database update
      await db("users")
        .where({ id: Number(id) })
        .update({
          ...updates,
          updated_at: new Date()
        });
    }
    
    return new Response(JSON.stringify({ success: true, message: "User updated" }), { status: 200 });
  } catch (error) {
    console.error("PUT /api/users/[id] error:", error);
    return new Response(JSON.stringify({ error: "Internal Server Error" }), { status: 500 });
  }
};
