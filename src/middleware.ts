// src/middleware.ts
import { defineMiddleware } from "astro:middleware";

export const onRequest = defineMiddleware((context, next) => {
  const { pathname } = context.url;

  if (pathname === "/cdv-admin" || pathname.startsWith("/cdv-admin/")) {
    const rewritten = pathname.replace(/^\/cdv-admin/, "/keystatic");
    console.log("[middleware] rewriting", pathname, "→", rewritten); // temporary debug line
    return context.rewrite(rewritten);
  }

  return next();
});