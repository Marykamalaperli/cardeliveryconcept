// src/pages/api/leads.ts
// Public endpoint — hit by the contact form on submit.
import type { APIRoute } from "astro";
import type { Env } from "../../lib/leads-types";

export const POST: APIRoute = async ({ request, locals }) => {
//   const env = (locals as { runtime: { env: Env } }).runtime.env;
const { env } = await import('cloudflare:workers');
  const body = await request.json().catch(() => null);

  if (!body || typeof body.name !== "string" || typeof body.email !== "string") {
    return new Response(JSON.stringify({ ok: false, error: "invalid payload" }), {
      status: 400,
      headers: { "Content-Type": "application/json" },
    });
  }

  // Honeypot — hidden field on the form. Real users never fill it, bots often do.
  if (body.website) {
    return new Response(JSON.stringify({ ok: true }), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    });
  }

  const name = String(body.name).slice(0, 200);
  const email = String(body.email).slice(0, 200);
  const phone = typeof body.phone === "string" ? body.phone.slice(0, 50) : "";
  const message = typeof body.message === "string" ? body.message.slice(0, 2000) : "";
  const page = typeof body.page === "string" ? body.page.slice(0, 200) : "";

  await env.LEADS_DB.prepare(
    `INSERT INTO leads (source, name, email, phone, message, page, status, created_at)
     VALUES ('contact_form', ?, ?, ?, ?, ?, 'new', ?)`
  )
    .bind(name, email, phone, message, page, Date.now())
    .run();

  return new Response(JSON.stringify({ ok: true }), {
    status: 200,
    headers: { "Content-Type": "application/json" },
  });
};
