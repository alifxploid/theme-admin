import { defineMiddleware } from "astro:middleware";
import { getSession } from "./lib/auth/session";

export const onRequest = defineMiddleware(async (context, next) => {
  const isSetupRoute = context.url.pathname.startsWith("/api/");
  const isAdminRoute = context.url.pathname.startsWith("/admin/");
  const isLoginRoute = context.url.pathname.match(new RegExp(`/${import.meta.env.ADMIN_LOGIN_PATH || "auth/admin/login"}`));
  
  if (isAdminRoute && !isLoginRoute && !isSetupRoute) {
    const session = await getSession(context.request);
    
    if (!session) {
      return context.redirect(`/${import.meta.env.ADMIN_LOGIN_PATH || "auth/admin/login"}`);
    }

    // Set local context that can be accessed by Astro pages downstream
    context.locals.admin = session;
  }

  return next();
});
