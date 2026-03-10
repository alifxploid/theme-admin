import type { Knex } from "knex";
import bcrypt from "bcryptjs";

export async function seed(knex: Knex): Promise<void> {
  const adminEmail = "admin@admin.com";

  // Cek jika admin sudah ada
  const existingAdmin = await knex("admins").where({ email: adminEmail }).first();
  
  if (!existingAdmin) {
    const defaultPassword = "admin"; // GANTI SETELAH PERTAMA LOGIN
    const passwordHash = await bcrypt.hash(defaultPassword, 12);

    await knex("admins").insert({
      email: adminEmail,
      password_hash: passwordHash,
      name: "Administrator",
      is_active: true
    });

    console.log("✅ Initial Admin Seeded!");
  } else {
    console.log("ℹ️ Admin already exists, bypassing seed.");
  }
}
