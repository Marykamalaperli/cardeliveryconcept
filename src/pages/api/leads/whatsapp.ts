// src/pages/api/leads/whatsapp.ts
// Public endpoint — hit via navigator.sendBeacon() when a wa.me CTA is clicked.
import type { APIRoute } from "astro";

export const POST: APIRoute = async ({ request, locals }) => {
  const { env } = await import("cloudflare:workers");
  const body = await request.json().catch(() => ({}) as Record<string, unknown>);
  const page = typeof body.page === "string" ? body.page.slice(0, 200) : "";
  const name = typeof body.name === "string" ? body.name.slice(0, 200) : "";
  const phone = typeof body.phone === "string" ? body.phone.slice(0, 50) : "";

  await env.LEADS_DB.prepare(
    `INSERT INTO leads (source, name, phone, page, status, created_at) VALUES ('whatsapp_click', ?, ?, ?, 'new', ?)`
  )
    .bind(name, phone, page, Date.now())
    .run();

  return new Response(null, { status: 204 });
};
