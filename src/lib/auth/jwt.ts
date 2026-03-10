import { SignJWT, jwtVerify } from "jose";
import { config } from "../config";
import type { AdminSession } from "../../types/auth";

const secretKey = new TextEncoder().encode(config.JWT_SECRET);

export async function signJWT(payload: Omit<AdminSession, "iat" | "exp">): Promise<string> {
  return await new SignJWT(payload as any)
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime(`${config.JWT_EXPIRES_IN}s`)
    .sign(secretKey);
}

export async function verifyJWT(token: string): Promise<AdminSession | null> {
  try {
    const { payload } = await jwtVerify(token, secretKey);
    return payload as unknown as AdminSession;
  } catch (error) {
    return null;
  }
}
