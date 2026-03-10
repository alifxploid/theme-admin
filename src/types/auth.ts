export interface AdminSession {
  id: string;
  email: string;
  name: string;
  role: "admin";
  iat: number;
  exp: number;
}

export interface AdminRow {
  id: number;
  email: string;
  password_hash: string;
  name: string;
  is_active: boolean;
  last_login_at: Date | null;
  created_at: Date;
  updated_at: Date;
}

export interface LoginInput {
  email: string;
  password: string;
}

export interface AuthResult {
  success: boolean;
  error?: string;
}

export interface RateLimitResult {
  allowed: boolean;
  retryAfter?: number;
}
