import { z } from "zod";
import * as dotenv from "dotenv";

// Re-add dotenv to populate process.env in Node.js explicitly (handles Astro Vite edge cases)
dotenv.config();

const envSchema = z.object({
  DB_HOST: z.string().default("127.0.0.1"),
  DB_PORT: z.coerce.number().default(3306),
  DB_USER: z.string().default("root"),
  DB_PASSWORD: z.string().default(""),
  DB_NAME: z.string().min(1, "DB_NAME wajib diisi"),
  ADMIN_IDS: z.string().transform((s) =>
    s.split(",").map((id) => Number(id.trim()))
  ).optional(),
  JWT_SECRET: z.string().min(32, "JWT_SECRET harus minimal 32 karakter"),
  JWT_EXPIRES_IN: z.coerce.number().default(28800) // 8 Jam default
});

// Use process.env directly, letting dotenv fill in missing vars from .env
export const config = envSchema.parse({
  DB_HOST: process.env.DB_HOST,
  DB_PORT: process.env.DB_PORT,
  DB_USER: process.env.DB_USER,
  DB_PASSWORD: process.env.DB_PASSWORD,
  DB_NAME: process.env.DB_NAME,
  ADMIN_IDS: process.env.ADMIN_IDS,
  JWT_SECRET: process.env.JWT_SECRET,
  JWT_EXPIRES_IN: process.env.JWT_EXPIRES_IN,
});
