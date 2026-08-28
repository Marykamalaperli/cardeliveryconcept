// src/pages/api/leads/whatsapp.ts
// Public endpoint — hit via navigator.sendBeacon() when a wa.me CTA is clicked.
import type { APIRoute } from "astro";
import type { Env } from "../../../lib/leads-types";

export const POST: APIRoute = async ({ request, locals }) => {
//   const env = (locals as { runtime: { env: Env } }).runtime.env;
const { env } = await import('cloudflare:workers');
  const body = await request.json().catch(() => ({}) as Record<string, unknown>);
  const page = typeof body.page === "string" ? body.page.slice(0, 200) : "";

  await env.LEADS_DB.prepare(
    `INSERT INTO leads (source, page, status, created_at) VALUES ('whatsapp_click', ?, 'new', ?)`
  )
    .bind(page, Date.now())
    .run();

  return new Response(null, { status: 204 });
};
