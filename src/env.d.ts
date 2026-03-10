/// <reference path="../.astro/types.d.ts" />

import type { AdminSession } from "./types/auth";

interface ImportMetaEnv {
  readonly DB_HOST: string;
  readonly DB_PORT: string;
  readonly DB_NAME: string;
  readonly DB_USER: string;
  readonly DB_PASSWORD: string;
  readonly JWT_SECRET: string;
  readonly JWT_EXPIRES_IN: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}

declare global {
  namespace App {
    interface Locals {
      admin: AdminSession | undefined;
    }
  }
}
